import { useGetUsersListQuery } from "@/app/features/userSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useState, useEffect } from "react";
import AnalyticsCard from "@/components/admin/AnalyticsCard";
import { useGetAllOrdersQuery } from "@/app/services/orederSlice";
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
const DashboardAnalytics = () => {
  const [totalQuantity, setTotalQuantity] = useState(0);
  const [totalSold, setTotalSold] = useState(0);
  const [brandCounts, setBrandCounts] = useState<{ [key: string]: number }>({});
  const [categoryCounts, setCategoryCounts] = useState<{
    [key: string]: number;
  }>({});

  const { data: productData, isLoading: isLoadingProducts } =
    useGetProductListQuery({ limit: 100, page: 1 });
  const { data: categoryData, isLoading: isLoadingCategories } =
    useGetCategoryListQuery({ limit: 100, page: 1 });
  const { data: userData, isLoading: isLoadingUsers } = useGetUsersListQuery();
  const { data: brandData, isLoading: isLoadingBrands } = useGetBrandListQuery({
    limit: 100,
    page: 1,
  });
  const { data: orderData, isLoading: isLoadingOrders } = useGetAllOrdersQuery({
    limit: 100,
    page: 1,
  });

  const products = productData?.data || [];
  const categories = categoryData?.data || [];
  const users = userData?.data || [];
  const brands = brandData?.data || [];
  const orders = orderData?.data || [];

  const brandNameMap = brands.reduce((acc, brand) => {
    acc[brand._id] = brand.name;
    return acc;
  }, {} as { [key: string]: string });

  const categoryNameMap = categories.reduce((acc, category) => {
    acc[category._id] = category.name;
    return acc;
  }, {} as { [key: string]: string });

  const totalProducts = products.length;
  const totalCategories = categories.length;
  const totalUsers = users.length;
  const totalBrands = brands.length;
  const totalOrders = orders.length;

  useEffect(() => {
    const calculateAnalytics = () => {
      const quantity = products.reduce(
        (sum, product) => sum + product.quantity,
        0
      );
      const sold = products.reduce((sum, product) => sum + product.sold, 0);

      setTotalSold((prevTotalSold) =>
        prevTotalSold !== sold ? sold : prevTotalSold
      );
      setTotalQuantity((prevTotalQuantity) =>
        prevTotalQuantity !== quantity ? quantity : prevTotalQuantity
      );

      const brandCounts: { [key: string]: number } = {};
      products.forEach((product) => {
        const brandId = product.brand;
        const brandName = brandNameMap[brandId] || "Unknown";
        brandCounts[brandName] = (brandCounts[brandName] || 0) + 1;
      });
      setBrandCounts((prevBrandCounts) =>
        JSON.stringify(prevBrandCounts) !== JSON.stringify(brandCounts)
          ? brandCounts
          : prevBrandCounts
      );

      const categoryCounts: { [key: string]: number } = {};
      products.forEach((product) => {
        const categoryId = product.category;
        const categoryName = categoryNameMap[categoryId] || "Unknown";
        categoryCounts[categoryName] = (categoryCounts[categoryName] || 0) + 1;
      });
      setCategoryCounts((prevCategoryCounts) =>
        JSON.stringify(prevCategoryCounts) !== JSON.stringify(categoryCounts)
          ? categoryCounts
          : prevCategoryCounts
      );
    };

    if (products.length > 0) {
      calculateAnalytics();
    }
  }, [products]);

  if (
    isLoadingProducts ||
    isLoadingCategories ||
    isLoadingUsers ||
    isLoadingBrands ||
    isLoadingOrders
  ) {
    return <div>Loading...</div>;
  }

  return (
    <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:grid-cols-3 xl:grid-cols-3">
      <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-3 mt-8">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
          <AnalyticsCard
            title={totalUsers.toString()}
            description="Total Users"
            content={users.map((user, index) => (
              <div
                className="flex items-center justify-between hover:bg-muted p-2 rounded"
                key={index}
              >
                <div className="font-semibold capitalize">{user.name}</div>
                <div className="text-muted-foreground">{user.role}</div>
              </div>
            ))}
          />

          <AnalyticsCard
            title={totalProducts.toString()}
            description="Products"
            content={
              <>
                <div className="flex items-center justify-between hover:bg-muted p-2 rounded">
                  <div className="font-semibold">Total in Stock</div>
                  <div>{totalQuantity - totalSold}</div>
                </div>
                <div className="flex items-center justify-between hover:bg-muted p-2 rounded">
                  <div className="font-semibold">Total Quantity</div>
                  <div>{totalQuantity}</div>
                </div>
                <div className="flex items-center justify-between hover:bg-muted p-2 rounded">
                  <div className="font-semibold">Total Sold</div>
                  <div>{totalSold}</div>
                </div>
              </>
            }
          />

          <AnalyticsCard
            title={totalOrders.toString()}
            description="Total Orders"
            content={
              <Table>
                <TableCaption>
                  Order details for the last {totalOrders} orders
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Payment Method</TableHead>
                    <TableHead>Total Amount ($)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order, index) => (
                    <TableRow key={index}>
                      <TableCell>{order._id}</TableCell>
                      <TableCell>{order.paymentMethodType}</TableCell>
                      <TableCell>{order.totalOrderPrice}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={3}>
                      Showing {orders.length} orders out of {totalOrders}.
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            }
          />

          <AnalyticsCard
            title={totalCategories.toString()}
            description="Categories"
            content={Object.entries(categoryCounts).map(([category, count]) => (
              <div
                className="flex items-center justify-between hover:bg-muted p-2 rounded"
                key={category}
              >
                <div className="font-semibold">{category}</div>
                <div>{count}</div>
              </div>
            ))}
          />

          <AnalyticsCard
            title={totalBrands.toString()}
            description="Brands"
            content={Object.entries(brandCounts).map(([brand, count]) => (
              <div
                className="flex items-center justify-between hover:bg-muted p-2 rounded"
                key={brand}
              >
                <div className="font-semibold">{brand}</div>
                <div>{count}</div>
              </div>
            ))}
          />
        </div>
      </div>
    </main>
  );
};

export default DashboardAnalytics;
