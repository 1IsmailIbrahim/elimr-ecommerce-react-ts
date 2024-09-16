import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  CreditCard,
  Package,
  PackageCheck,
  PackageX,
  Truck,
  User,
} from "lucide-react";
import { CustomPagination } from "@/components/utils/CustomPagination";
import {
  useGetAllOrdersQuery,
  useOrderDeliverMutation,
  useOrderNotDeliveredMutation,
} from "@/app/services/orederSlice";
import { Button } from "@/components/ui/button";

const DashboardOrders = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, error } = useGetAllOrdersQuery({
    limit: 10,
    page: currentPage,
  });

  const [orderDeliver] = useOrderDeliverMutation();
  const [orderNotDeliver] = useOrderNotDeliveredMutation();

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const handleDeliver = async (orderId: string) => {
    try {
      await orderDeliver(orderId);
    } catch (error) {
      console.error("Failed to update order status:", error);
    }
  };

  const handleNotDeliver = async (orderId: string) => {
    try {
      await orderNotDeliver(orderId);
    } catch (error) {
      console.error("Failed to update order status:", error);
    }
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Failed to load orders</div>;

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {data?.data.map((order) => (
          <Card key={order._id} className="shadow-md w-full">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                Order #{order._id}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Order ID:</span>
                <span className="text-sm text-muted-foreground">
                  {order._id}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">User:</span>
                <span className="text-sm text-muted-foreground">
                  {order.user.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Date:</span>
                <span className="text-sm text-muted-foreground">
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Total:</span>
                <span className="text-sm text-muted-foreground">
                  ${order.totalOrderPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Payment Method:</span>
                <span className="text-sm text-muted-foreground">
                  {order.paymentMethodType}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Status:</span>
                <Badge variant={order.isDelivered ? "success" : "destructive"}>
                  {order.isDelivered ? "Delivered" : "Not Delivered"}
                </Badge>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button
                size={"icon"}
                variant={"success"}
                onClick={() => handleDeliver(order._id)}
              >
                <PackageCheck />
              </Button>
              <Button
                size={"icon"}
                variant={"destructive"}
                onClick={() => handleNotDeliver(order._id)}
              >
                <PackageX />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <CustomPagination
        currentPage={currentPage}
        totalPages={data?.paginationResult.numberOfPages || 0}
        onPageChange={handlePageChange}
      />
    </main>
  );
};

export default DashboardOrders;
