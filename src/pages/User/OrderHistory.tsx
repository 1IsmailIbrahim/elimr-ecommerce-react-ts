import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Package } from "lucide-react";
import { useGetAllOrdersQuery } from "@/app/services/orederSlice";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import OrderCard from "@/components/User/OrderCard";
import { CustomPagination } from "@/components/utils/CustomPagination";
import EmptyState from "@/components/utils/EmptyState";

const OrderHistory = () => {
  const [page, setPage] = useState(1);
  const [params] = useSearchParams();
  const placed = params.get("placed");
  const { data, isLoading, isError } = useGetAllOrdersQuery({ limit: 8, page });
  const orders = data?.data ?? [];

  return (
    <div className="space-y-6">
      {placed && (
        <div className="flex items-start gap-3 rounded-lg border border-success/30 bg-success/10 p-4">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
          <div>
            <p className="text-sm font-semibold">Thank you, your order is confirmed.</p>
            <p className="mt-0.5 text-sm text-muted-foreground">We'll let you know as soon as it ships.</p>
          </div>
        </div>
      )}

      <div>
        <h2 className="text-base font-semibold">Orders</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">Track and review everything you've bought.</p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : isError ? (
        <p className="text-sm text-muted-foreground">We couldn't load your orders. Please refresh.</p>
      ) : orders.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No orders yet"
          text="When you place an order, it will appear here."
          action={
            <Button asChild>
              <Link to="/products">Start shopping</Link>
            </Button>
          }
        />
      ) : (
        <>
          <ul className="space-y-3">
            {orders.map((o) => (
              <OrderCard key={o._id} order={o} highlight={o._id === placed} />
            ))}
          </ul>
          <CustomPagination currentPage={page} totalPages={data?.paginationResult.numberOfPages ?? 1} onPageChange={setPage} />
        </>
      )}
    </div>
  );
};

export default OrderHistory;
