import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const OrderHistory = () => {
  const orders = [
    {
      orderId: "12345",
      date: "2023-08-01",
      total: "$120.00",
      status: "Delivered",
    },
    {
      orderId: "67890",
      date: "2023-08-15",
      total: "$60.00",
      status: "In Transit",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order History</CardTitle>
      </CardHeader>
      <CardContent>
        <div>
          {orders.length > 0 ? (
            orders.map((order, index) => (
              <div key={index} className="border-b py-4">
                <div className="font-medium">Order ID: {order.orderId}</div>
                <div className="text-muted-foreground">Date: {order.date}</div>
                <div className="text-muted-foreground">
                  Total: {order.total}
                </div>
                <div className="text-muted-foreground">
                  Status: {order.status}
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
