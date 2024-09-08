import { useGetAllOrdersQuery } from "@/app/services/orederSlice";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const OrderHistory = () => {
  const { data, isLoading, isError } = useGetAllOrdersQuery({
    limit: 10,
    page: 1,
  });

  console.log(data);

  if (isLoading) {
    return <div>Loading order history...</div>;
  }

  if (isError) {
    return <div>Error fetching order history.</div>;
  }

  const orders = data?.data || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order History</CardTitle>
      </CardHeader>
      <CardContent>
        <div>
          {orders.length > 0 ? (
            orders.map((order) => (
              <div key={order._id} className="border-b py-4">
                <div className="font-medium">Order ID: {order._id}</div>
                <div className="text-muted-foreground">
                  Date: {new Date(order.createdAt).toLocaleDateString()}
                </div>
                <div className="text-muted-foreground">
                  Total: ${order.totalOrderPrice}
                </div>
                <div className="text-muted-foreground">
                  Status: {order.isDelivered ? "Delivered" : "Not Delivered"}
                </div>
              </div>
            ))
          ) : (
            <div>No order history available.</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default OrderHistory;
