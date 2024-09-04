import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetUsersListQuery } from "@/app/features/userSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useState, useEffect } from "react";

const DashboardAnalytics = () => {
  const [totalQuantity, setTotalQuantity] = useState(0);
  const [totalSold, setTotalSold] = useState(0);
  const [brandCounts, setBrandCounts] = useState<{ [key: string]: number }>({});
  const [categoryCounts, setCategoryCounts] = useState<{
    [key: string]: number;
  }>({});

  const { data: customersData, isLoading: customersLoding } =
    useGetUsersListQuery();
  const { data: productData, isLoading: isLoadingProducts } =
    useGetProductListQuery({ limit: 100, page: 1 });
  const { data: categoryData, isLoading: isLoadingCategories } =
    useGetCategoryListQuery({ limit: 100, page: 1 });
  const { data: userData, isLoading: isLoadingUsers } = useGetUsersListQuery();
  const { data: brandData, isLoading: isLoadingBrands } = useGetBrandListQuery({
    limit: 100,
    page: 1,
  });

  const products = productData?.data || [];
  const categories = categoryData?.data || [];
  const users = userData?.data || [];
  const brands = brandData?.data || [];
  const customers = customersData?.data || [];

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

  useEffect(() => {
    const quantity = products.reduce(
      (sum, product) => sum + product.quantity,
      0
    );
    const sold = products.reduce((sum, product) => sum + product.sold, 0);
    setTotalSold(sold);
    setTotalQuantity(quantity);

    const brandCounts: { [key: string]: number } = {};
    products.forEach((product) => {
      const brandId = product.brand;
      const brandName = brandNameMap[brandId] || "Unknown";
      brandCounts[brandName] = (brandCounts[brandName] || 0) + 1;
    });
    setBrandCounts(brandCounts);

    const categoryCounts: { [key: string]: number } = {};
    products.forEach((product) => {
      const categoryId = product.category;
      const categoryName = categoryNameMap[categoryId] || "Unknown";
      categoryCounts[categoryName] = (categoryCounts[categoryName] || 0) + 1;
    });
    setCategoryCounts(categoryCounts);

    // const filteredNames = customers
    //   .filter((e) => e.role === "user")
    //   .map((e) => e.name);
  }, [products, customers]);

  if (
    isLoadingProducts ||
    isLoadingCategories ||
    isLoadingUsers ||
    customersLoding ||
    isLoadingBrands
  ) {
    return <div>Loading...</div>;
  }

  return (
    <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:grid-cols-3 xl:grid-cols-3">
      <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
          <Card className="transition-transform transform duration-300">
            <CardHeader className="pb-2 gap-2">
              <div>
                <CardDescription className="text-sm">
                  Total Users
                </CardDescription>
                <CardTitle className="text-5xl font-bold">
                  {totalUsers}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2">
                {users.map((user, index) => (
                  <div
                    className="flex items-center justify-between hover:bg-gray-100 p-2 rounded"
                    key={index}
                  >
                    <div className="font-semibold capitalize">{user.name}</div>
                    <div className="text-muted-foreground">{user.role}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="transition-transform transform duration-300">
            <CardHeader className="pb-2 flex  gap-2">
              <div>
                <CardDescription className="text-sm">Products</CardDescription>
                <CardTitle className="text-5xl font-bold">
                  {totalProducts}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2">
                <div className="flex items-center justify-between hover:bg-gray-100 p-2 rounded">
                  <div className="font-semibold">Total in Stock</div>
                  <div>{totalQuantity - totalSold}</div>
                </div>
                <div className="flex items-center justify-between hover:bg-gray-100 p-2 rounded">
                  <div className="font-semibold">Total Quantity</div>
                  <div>{totalQuantity}</div>
                </div>
                <div className="flex items-center justify-between hover:bg-gray-100 p-2 rounded">
                  <div className="font-semibold">Total Sold</div>
                  <div>{totalSold}</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="transition-transform transform duration-300">
            <CardHeader className="pb-2 flex gap-2">
              <div>
                <CardDescription className="text-sm">
                  Categories
                </CardDescription>
                <CardTitle className="text-5xl font-bold">
                  {totalCategories}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2">
                {Object.entries(categoryCounts).map(([category, count]) => (
                  <div
                    className="flex items-center justify-between hover:bg-gray-100 p-2 rounded"
                    key={category}
                  >
                    <div className="font-semibold">{category}</div>
                    <div>{count}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="transition-transform transform duration-300">
            <CardHeader className="pb-2 flex gap-2">
              <div>
                <CardDescription className="text-sm">Brands</CardDescription>
                <CardTitle className="text-5xl font-bold">
                  {totalBrands}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2">
                {Object.entries(brandCounts).map(([brand, count]) => (
                  <div
                    className="flex items-center justify-between hover:bg-gray-100 p-2 rounded"
                    key={brand}
                  >
                    <div className="font-semibold">{brand}</div>
                    <div>{count}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default DashboardAnalytics;
