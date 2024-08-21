import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  CreditCard,
  MapPin,
  Package,
  Star,
  User,
  WalletCards,
} from "lucide-react";
import {
  useGetUserQuery,
  useUpdateUserMutation,
} from "@/app/features/userSlice";
import { useGetReviewListQuery } from "@/app/services/reviewsApiSlice";

// Define static data
const staticAddress = {
  address: "1234 Elm Street",
  city: "Springfield",
  state: "IL",
  zip: "62704",
  country: "USA",
};

const staticPaymentMethods = [
  {
    type: "Credit Card",
    number: "**** **** **** 1234",
    expiration: "12/24",
    email: "user@example.com",
  },
  {
    type: "PayPal",
    email: "user@paypal.com",
  },
];

const staticOrders = [
  {
    id: "order001",
    date: "2024-08-01",
    total: "$120.00",
    status: "Shipped",
  },
  {
    id: "order002",
    date: "2024-07-25",
    total: "$75.00",
    status: "Delivered",
  },
];

// Define TypeScript types
interface IUser {
  _id: string;
}

interface PaymentMethod {
  type: string;
  number?: string;
  expiration?: string;
  email?: string;
}

interface Order {
  id: string;
  date: string;
  total: string;
  status: string;
}

interface Review {
  name: string;
  rating: number;
  review: string;
}

interface UserProfileData {
  name: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  paymentMethods: PaymentMethod[];
  orders: Order[];
  reviews: Review[];
}

export default function UserProfile() {
  const { data: user, error, isLoading } = useGetUserQuery();
  const [updateUser] = useUpdateUserMutation();

  const storedUser = localStorage.getItem("user");

  // Check if storedUser is not null before parsing
  let parsedUser: IUser | null = null;

  if (storedUser) {
    parsedUser = JSON.parse(storedUser) as IUser;
  }

  const productId = parsedUser ? parsedUser._id : "";

  // Fetch reviews using the API slice
  const { data: reviewsData, error: reviewsError } = useGetReviewListQuery({
    limit: 10, // Adjust limit as needed
    page: 1, // Adjust page as needed
    productId: productId, // Add the appropriate product ID or other identifier
  });

  const handleUserUpdate = async (updatedUser: Partial<UserProfileData>) => {
    try {
      await updateUser(updatedUser).unwrap();
    } catch (err) {
      console.error("Failed to update user", err);
    }
  };

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    id: string
  ) => {
    e.preventDefault();
    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (isLoading)
    return (
      <div className="container min-h-[calc(100vh-189px)]">Loading...</div>
    );
  if (error)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading user data.
      </div>
    );
  if (!user)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        User data not found.
      </div>
    );
  if (reviewsError)
    return (
      <div className="container min-h-[calc(100vh-189px)]">
        Error loading reviews.
      </div>
    );

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="grid md:grid-cols-[300px_1fr] gap-8">
        <div className="bg-background rounded-lg shadow-lg p-6">
          <div className="flex flex-col items-center gap-4">
            <Avatar className="w-24 h-24">
              <AvatarImage src="/placeholder-user.jpg" alt="User Avatar" />
              <AvatarFallback>{user.data.name?.[0]}</AvatarFallback>
            </Avatar>
            <div className="text-center">
              <h2 className="text-2xl font-bold">{user.data.name}</h2>
              <p className="text-muted-foreground">{user.data.email}</p>
            </div>
          </div>
          <Separator className="my-6" />
          <nav className="space-y-2">
            <Link
              to="#information"
              className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-muted"
              onClick={(e) => handleScroll(e, "information")}
            >
              <User className="h-5 w-5" />
              <span>Personal Information</span>
            </Link>
            <Link
              to="#address"
              className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-muted"
              onClick={(e) => handleScroll(e, "address")}
            >
              <MapPin className="h-5 w-5" />
              <span>Shipping Address</span>
            </Link>
            <Link
              to="#payment"
              className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-muted"
              onClick={(e) => handleScroll(e, "payment")}
            >
              <CreditCard className="h-5 w-5" />
              <span>Payment Methods</span>
            </Link>
            <Link
              to="#order"
              className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-muted"
              onClick={(e) => handleScroll(e, "order")}
            >
              <Package className="h-5 w-5" />
              <span>Order History</span>
            </Link>
            <Link
              to="#reviews"
              className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-muted"
              onClick={(e) => handleScroll(e, "reviews")}
            >
              <Star className="h-5 w-5" />
              <span>Product Reviews</span>
            </Link>
          </nav>
        </div>
        <div className="bg-background rounded-lg shadow-lg p-6">
          <div className="grid gap-6">
            <Card id="information">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      defaultValue={user.data.name}
                      onChange={(e) =>
                        handleUserUpdate({ name: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue={user.data.email}
                      onChange={(e) =>
                        handleUserUpdate({ email: e.target.value })
                      }
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="ml-auto">Save Changes</Button>
              </CardFooter>
            </Card>
            <Card id="address">
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                      id="address"
                      defaultValue={staticAddress.address}
                      readOnly
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        defaultValue={staticAddress.city}
                        readOnly
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        defaultValue={staticAddress.state}
                        readOnly
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="zip">Zip</Label>
                      <Input
                        id="zip"
                        defaultValue={staticAddress.zip}
                        readOnly
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        defaultValue={staticAddress.country}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card id="payment">
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  {staticPaymentMethods.length > 0 ? (
                    staticPaymentMethods.map((method, index) => (
                      <div key={index} className="border-b py-4">
                        <div className="flex items-center gap-2">
                          <WalletCards className="h-5 w-5" />
                          <div className="font-medium">{method.type}</div>
                        </div>
                        {method.number && (
                          <div className="text-muted-foreground">
                            Card Number: {method.number}
                          </div>
                        )}
                        {method.expiration && (
                          <div className="text-muted-foreground">
                            Expiration: {method.expiration}
                          </div>
                        )}
                        {method.email && (
                          <div className="text-muted-foreground">
                            Email: {method.email}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div>No payment methods found.</div>
                  )}
                </div>
              </CardContent>
            </Card>
            <Card id="order">
              <CardHeader>
                <CardTitle>Order History</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {staticOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell>{order.id}</TableCell>
                        <TableCell>{order.date}</TableCell>
                        <TableCell>{order.total}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{order.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <Card id="reviews">
              <CardHeader>
                <CardTitle>Product Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                {reviewsData && reviewsData.data.length > 0 ? (
                  reviewsData.data.map((review, index) => (
                    <div key={index} className="border-b py-4">
                      <div className="flex items-center gap-2">
                        <Star className="h-5 w-5 text-yellow-500" />
                        <div className="font-medium">{review.user.name}</div>
                      </div>
                      <div className="text-muted-foreground">
                        {review.review}
                      </div>
                    </div>
                  ))
                ) : (
                  <div>No reviews found.</div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
