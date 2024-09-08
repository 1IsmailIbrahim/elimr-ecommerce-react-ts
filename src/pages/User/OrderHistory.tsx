import { useGetAllOrdersQuery } from "@/app/services/orederSlice";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Function to determine the color based on the delivery status
const getStatusColor = (isDelivered: boolean) => {
  return isDelivered
    ? "text-green-500 dark:text-green-400"
    : "text-red-500 dark:text-red-400";
};

const OrderHistory = () => {
  const { data, isLoading, isError } = useGetAllOrdersQuery({
    limit: 10,
    page: 1,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-lg font-semibold dark:text-white">
          Loading order history...
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-lg font-semibold text-red-500 dark:text-red-400">
          Error fetching order history.
        </div>
      </div>
    );
  }

  const orders = data?.data || [];

  return (
    <div className="mx-auto ">
      <Card className="shadow-md">
        <CardHeader className="py-4">
          <CardTitle className="text-2xl font-bold">Order History</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-6">
            {orders.length > 0 ? (
              orders.map((order) => (
                <div
                  key={order._id}
                  className="border-b pb-4 border-gray-200 dark:border-gray-700"
                >
                  <div className="font-semibold text-lg dark:text-white">
                    Order ID:{" "}
                    <span className="text-gray-700 dark:text-gray-300">
                      {order._id}
                    </span>
                  </div>
                  <div className="text-gray-500 dark:text-gray-400">
                    Date:{" "}
                    <span className="font-medium dark:text-gray-300">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="text-gray-500 dark:text-gray-400">
                    Total:{" "}
                    <span className="font-medium dark:text-gray-300">
                      ${order.totalOrderPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-gray-500 dark:text-gray-400 capitalize">
                    Payment Method:{" "}
                    <span className="font-medium dark:text-gray-300">
                      {order.paymentMethodType}
                    </span>
                  </div>
                  <div className="text-gray-500 dark:text-gray-400 capitalize">
                    Status:{" "}
                    <span
                      className={`font-medium ${getStatusColor(
                        order.isDelivered
                      )}`}
                    >
                      {order.isDelivered ? "Delivered" : "Not Delivered"}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 dark:text-gray-400">
                No order history available.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrderHistory;
