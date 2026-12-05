import { useState } from "react";
import {
  useGetAllOrdersQuery,
  useOrderDeliverMutation,
  useOrderNotDeliveredMutation,
  useOrderNotPaidMutation,
  useOrderPaidMutation,
} from "@/app/services/orederSlice";
import { AdminHeader, Panel, Table } from "@/components/admin/ui";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import { CustomPagination } from "@/components/utils/CustomPagination";
import { Order } from "@/interfaces";
import { formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All" },
  { id: "open", label: "Processing" },
  { id: "delivered", label: "Delivered" },
  { id: "unpaid", label: "Unpaid" },
] as const;

const Toggle = ({ on, onLabel, offLabel, onClick, busy }: { on: boolean; onLabel: string; offLabel: string; onClick: () => void; busy?: boolean }) => (
  <button
    onClick={onClick}
    disabled={busy}
    className={cn(
      "rounded-sm px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide transition-opacity hover:opacity-80 disabled:opacity-50",
      on ? "bg-success/15 text-success" : "bg-secondary text-muted-foreground"
    )}
    title="Click to change"
  >
    {on ? onLabel : offLabel}
  </button>
);

const DashboardOrders = () => {
  const { toast } = useToast();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const { data, isLoading } = useGetAllOrdersQuery({ limit: 500, page: 1 });
  const [paid, { isLoading: p1 }] = useOrderPaidMutation();
  const [notPaid, { isLoading: p2 }] = useOrderNotPaidMutation();
  const [deliver, { isLoading: p3 }] = useOrderDeliverMutation();
  const [notDelivered, { isLoading: p4 }] = useOrderNotDeliveredMutation();
  const busy = p1 || p2 || p3 || p4;

  const all = data?.data ?? [];
  const filtered = all.filter((o) =>
    filter === "open" ? !o.isDelivered : filter === "delivered" ? o.isDelivered : filter === "unpaid" ? !o.isPaid : true
  );
  const perPage = 12;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const rows = filtered.slice((page - 1) * perPage, page * perPage);

  const run = async (fn: () => Promise<unknown>, msg: string) => {
    try {
      await fn();
      toast({ title: msg, variant: "success" });
    } catch {
      toast({ title: "Couldn't update the order", variant: "destructive" });
    }
  };

  const togglePaid = (o: Order) => run(() => (o.isPaid ? notPaid(o._id) : paid(o._id)).unwrap(), o.isPaid ? "Marked as unpaid" : "Marked as paid");
  const toggleDelivered = (o: Order) =>
    run(() => (o.isDelivered ? notDelivered(o._id) : deliver(o._id)).unwrap(), o.isDelivered ? "Marked as processing" : "Marked as delivered");

  return (
    <>
      <AdminHeader title="Orders" description="Click a status to update it." />

      <div className="mb-4 flex flex-wrap gap-1">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => {
              setFilter(f.id);
              setPage(1);
            }}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              filter === f.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <Panel>
        {isLoading ? (
          <div className="space-y-3 p-5">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <p className="px-5 py-12 text-center text-sm text-muted-foreground">No orders in this view.</p>
        ) : (
          <Table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Payment</th>
                <th>Delivery</th>
                <th className="!text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o._id}>
                  <td className="font-mono text-xs font-semibold">#{o._id.slice(-6).toUpperCase()}</td>
                  <td>
                    <p className="font-medium">{o.user?.name}</p>
                    <p className="text-xs text-muted-foreground">{o.user?.email}</p>
                  </td>
                  <td className="whitespace-nowrap text-muted-foreground">{formatDate(o.createdAt)}</td>
                  <td>
                    <div className="flex -space-x-2">
                      {o.cartItems.slice(0, 3).map((i) => (
                        <img key={i._id} src={i.product?.imageCover} alt="" className="h-8 w-8 rounded-full border-2 border-card bg-secondary object-contain p-0.5" />
                      ))}
                    </div>
                  </td>
                  <td>
                    <Toggle on={o.isPaid} onLabel="Paid" offLabel="Unpaid" onClick={() => togglePaid(o)} busy={busy} />
                    <p className="mt-1 text-xs capitalize text-muted-foreground">{String(o.paymentMethodType).toLowerCase()}</p>
                  </td>
                  <td>
                    <Toggle on={o.isDelivered} onLabel="Delivered" offLabel="Processing" onClick={() => toggleDelivered(o)} busy={busy} />
                  </td>
                  <td className="price text-right font-medium">{formatPrice(o.totalOrderPrice)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Panel>
      <div className="mt-6">
        <CustomPagination currentPage={page} totalPages={pages} onPageChange={setPage} />
      </div>
    </>
  );
};

export default DashboardOrders;
