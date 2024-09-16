import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, CreditCard, Package, Truck } from "lucide-react";
import { Order } from "@/interfaces";

interface OrderCardProps {
  order: Order;
}

const OrderCard = ({ order }: OrderCardProps) => {
  return (
    <Card key={order._id} className="w-full h-auto">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Order Details</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Order ID:</span>
          <span className="text-sm text-muted-foreground">{order._id}</span>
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
    </Card>
  );
};

export default OrderCard;
