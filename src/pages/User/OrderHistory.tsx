import { useGetAllOrdersQuery } from "@/app/services/orederSlice";
import OrderCard from "@/components/User/OrderCard";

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
  console.log(orders);
  return (
    <div>
      <div className="mx-auto">
        {orders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 dark:text-gray-400">
            No order history available.
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
