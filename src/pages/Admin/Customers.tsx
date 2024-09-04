import { useGetUsersListQuery } from "@/app/features/userSlice";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const DashboardCustomers = () => {
  const { data, isError, isLoading } = useGetUsersListQuery();

  if (isLoading) {
    return <div className="w-full px-4 py-8">Loading...</div>;
  }

  if (isError) {
    return <div className="w-full px-4 py-8">Error loading users.</div>;
  }

  const nonAdminUsers =
    data?.data.filter((user) => user.role !== "admin") || [];

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="border shadow-sm rounded-lg p-2">
        <Card>
          <CardHeader>
            <CardTitle>Customers</CardTitle>
            <CardDescription>
              Manage your customers and view their order history.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {nonAdminUsers.length > 0 ? (
              nonAdminUsers.map((user) => (
                <div key={user.email} className="p-4 border-b">
                  <p>
                    <strong>Name:</strong> {user.name}
                  </p>
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {user.phone}
                  </p>
                  <p>
                    <strong>Role:</strong> {user.role}
                  </p>
                  {user.wishlist && user.wishlist.length > 0 && (
                    <p>
                      <strong>Wishlist Items:</strong> {user.wishlist.length}
                    </p>
                  )}
                  {user.addresses && user.addresses.length > 0 && (
                    <p>
                      <strong>Addresses:</strong> {user.addresses.length}
                    </p>
                  )}
                </div>
              ))
            ) : (
              <div className="p-4">No customers found.</div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default DashboardCustomers;
