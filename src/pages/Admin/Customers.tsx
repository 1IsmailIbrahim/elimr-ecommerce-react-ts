import { useState } from "react";
import { Search } from "lucide-react";
import { useGetUsersListQuery } from "@/app/features/userSlice";
import { useGetAllOrdersQuery } from "@/app/services/orederSlice";
import { AdminHeader, Panel, Table } from "@/components/admin/ui";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice } from "@/lib/format";
import { initials } from "@/lib/session";

const DashboardCustomers = () => {
  const [q, setQ] = useState("");
  const { data, isLoading } = useGetUsersListQuery();
  const { data: orders } = useGetAllOrdersQuery({ limit: 500, page: 1 });

  const spend = new Map<string, { count: number; total: number }>();
  for (const o of orders?.data ?? []) {
    const cur = spend.get(o.user?._id) ?? { count: 0, total: 0 };
    spend.set(o.user?._id, { count: cur.count + 1, total: cur.total + o.totalOrderPrice });
  }

  const term = q.trim().toLowerCase();
  const customers = (data?.data ?? [])
    .filter((u) => u.role !== "admin")
    .filter((u) => !term || u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term))
    .sort((a, b) => (spend.get(b._id)?.total ?? 0) - (spend.get(a._id)?.total ?? 0));

  return (
    <>
      <AdminHeader title="Customers" description={`${customers.length} people have an account.`}>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email" className="pl-9" />
        </div>
      </AdminHeader>

      <Panel>
        {isLoading ? (
          <div className="space-y-3 p-5">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          <Table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Orders</th>
                <th className="!text-right">Total spent</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((u) => (
                <tr key={u._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold">{initials(u.name)}</span>
                      <div>
                        <p className="font-medium">{u.name}</p>
                        <p className="text-xs text-muted-foreground">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-muted-foreground">{u.phone || "—"}</td>
                  <td>{spend.get(u._id)?.count ?? 0}</td>
                  <td className="price text-right font-medium">{formatPrice(spend.get(u._id)?.total ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Panel>
    </>
  );
};

export default DashboardCustomers;
