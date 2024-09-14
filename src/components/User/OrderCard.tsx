import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, CreditCard, Package, Truck } from "lucide-react";

interface OrderCardProps {
  order: {
    _id: string;
    createdAt: string;
    totalOrderPrice: number;
    paymentMethodType: string;
    isDelivered: boolean;
    cartItems: {
      _id: string;
      product: {
        title: string;
      };
    }[];
  };
}

const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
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
      <CardFooter className="flex flex-col items-start">
        <h3 className="text-sm font-semibold mb-2">Products:</h3>
        <ul className="list-disc list-inside text-sm text-muted-foreground">
          {order.cartItems.map((product) => (
            <li key={product._id}>{product.product.title}</li>
          ))}
        </ul>
      </CardFooter>
    </Card>
  );
};

export default OrderCard;
