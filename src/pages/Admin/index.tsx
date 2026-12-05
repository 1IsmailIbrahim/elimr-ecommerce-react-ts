import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useGetAllOrdersQuery } from "@/app/services/orederSlice";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import { useGetUsersListQuery } from "@/app/features/userSlice";
import { AdminHeader, Panel, Pill, Table } from "@/components/admin/ui";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, formatPrice } from "@/lib/format";
import { useSession } from "@/lib/session";

const DAYS = 30;

const AdminDashboard = () => {
  const { user } = useSession();
  const { data: orders, isLoading: loadingOrders } = useGetAllOrdersQuery({ limit: 500, page: 1 });
  const { data: products } = useGetProductListQuery({ limit: 500, page: 1, sort: "-sold" });
  const { data: users } = useGetUsersListQuery();

  const list = orders?.data ?? [];
  const revenue = list.reduce((s, o) => s + o.totalOrderPrice, 0);
  const customers = users?.data.filter((u) => u.role !== "admin").length ?? 0;
  const pending = list.filter((o) => !o.isDelivered).length;
  const lowStock = products?.data.filter((p) => p.quantity <= 10).length ?? 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (DAYS - 1 - i));
    return { date: d, total: 0 };
  });
  for (const o of list) {
    const d = new Date(o.createdAt);
    d.setHours(0, 0, 0, 0);
    const slot = days.find((x) => x.date.getTime() === d.getTime());
    if (slot) slot.total += o.totalOrderPrice;
  }
  const max = Math.max(...days.map((d) => d.total), 1);
  const periodRevenue = days.reduce((s, d) => s + d.total, 0);

  const stats = [
    { label: "Revenue", value: formatPrice(revenue), hint: `${list.length} orders all time` },
    { label: "Open orders", value: String(pending), hint: "Waiting to be delivered" },
    { label: "Customers", value: String(customers), hint: "Registered accounts" },
    { label: "Low stock", value: String(lowStock), hint: "Products with 10 or fewer left" },
  ];

  return (
    <>
      <AdminHeader title={`Good to see you, ${user?.name?.split(" ")[0] ?? "admin"}`} description="Here's how the store is doing." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border bg-card p-5">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            {loadingOrders ? <Skeleton className="mt-3 h-8 w-24" /> : <p className="price mt-2 text-[28px] font-semibold tracking-tight">{s.value}</p>}
            <p className="mt-1 text-xs text-muted-foreground">{s.hint}</p>
          </div>
        ))}
      </div>

      <Panel className="mt-6" title="Revenue, last 30 days" action={<span className="price text-sm font-semibold">{formatPrice(periodRevenue)}</span>}>
        <div className="px-5 pb-4 pt-6">
          <div className="flex h-48 items-end gap-[3px]">
            {days.map((d) => (
              <div key={d.date.toISOString()} className="group relative flex h-full flex-1 items-end">
                <div
                  className="w-full rounded-t-[2px] bg-foreground/80 transition-colors group-hover:bg-brand"
                  style={{ height: d.total ? `${Math.max(4, (d.total / max) * 100)}%` : "2px", opacity: d.total ? 1 : 0.15 }}
                />
                <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground group-hover:block">
                  {d.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {formatPrice(d.total)}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
            <span>{days[0].date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
            <span>Today</span>
          </div>
        </div>
      </Panel>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel
          title="Recent orders"
          action={
            <Link to="/dashboard/orders" className="inline-flex items-center gap-1 text-xs font-semibold hover:underline">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <Table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Status</th>
                <th className="!text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {list.slice(0, 6).map((o) => (
                <tr key={o._id}>
                  <td className="font-mono text-xs font-semibold">#{o._id.slice(-6).toUpperCase()}</td>
                  <td>{o.user?.name}</td>
                  <td className="text-muted-foreground">{formatDate(o.createdAt)}</td>
                  <td>
                    <Pill tone={o.isDelivered ? "success" : "neutral"}>{o.isDelivered ? "Delivered" : "Processing"}</Pill>
                  </td>
                  <td className="price text-right font-medium">{formatPrice(o.totalOrderPrice)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Panel>

        <Panel title="Top sellers">
          <ul className="divide-y">
            {(products?.data ?? []).slice(0, 6).map((p, i) => (
              <li key={p._id} className="flex items-center gap-3 px-5 py-3">
                <span className="w-4 text-xs text-muted-foreground">{i + 1}</span>
                <img src={p.imageCover} alt="" className="h-10 w-10 rounded bg-secondary object-contain p-1" />
                <Link to={`/product/${p._id}`} className="line-clamp-1 flex-1 text-sm font-medium hover:underline">
                  {p.title}
                </Link>
                <span className="text-xs text-muted-foreground">{p.sold} sold</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
};

export default AdminDashboard;
