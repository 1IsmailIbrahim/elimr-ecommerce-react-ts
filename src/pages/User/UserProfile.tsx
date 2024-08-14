import { useState } from "react";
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
  Pencil,
  Star,
  User,
  WalletCards,
} from "lucide-react";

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

interface User {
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
  const [user, setUser] = useState<User>({
    name: "John Doe",
    email: "john@example.com",
    address: "123 Main St, Anytown USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
    paymentMethods: [
      {
        type: "Visa",
        number: "1234",
        expiration: "12/24",
      },
      {
        type: "PayPal",
        email: "john@example.com",
      },
    ],
    orders: [
      {
        id: "#12345",
        date: "June 1, 2023",
        total: "$99.99",
        status: "Delivered",
      },
      {
        id: "#12346",
        date: "May 15, 2023",
        total: "$49.99",
        status: "Processing",
      },
      {
        id: "#12347",
        date: "April 20, 2023",
        total: "$79.99",
        status: "Cancelled",
      },
    ],
    reviews: [
      {
        name: "John Doe",
        rating: 5,
        review: "This product is amazing! I highly recommend it.",
      },
      {
        name: "Jane Smith",
        rating: 4,
        review: "The product is good, but I had some issues with the shipping.",
      },
    ],
  });

  const handleUserUpdate = (updatedUser: Partial<User>) => {
    setUser((prevUser) => ({ ...prevUser, ...updatedUser }));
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

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="grid md:grid-cols-[300px_1fr] gap-8">
        <div className="bg-background rounded-lg shadow-lg p-6">
          <div className="flex flex-col items-center gap-4">
            <Avatar className="w-24 h-24">
              <AvatarImage src="/placeholder-user.jpg" alt="User Avatar" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="text-center">
              <h2 className="text-2xl font-bold">{user.name}</h2>
              <p className="text-muted-foreground">{user.email}</p>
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
                      defaultValue={user.name}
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
                      defaultValue={user.email}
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
            <Card id="adress">
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                      id="address"
                      defaultValue={user.address}
                      onChange={(e) =>
                        handleUserUpdate({ address: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        defaultValue={user.city}
                        onChange={(e) =>
                          handleUserUpdate({ city: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        defaultValue={user.state}
                        onChange={(e) =>
                          handleUserUpdate({ state: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="zip">Zip</Label>
                      <Input
                        id="zip"
                        defaultValue={user.zip}
                        onChange={(e) =>
                          handleUserUpdate({ zip: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        defaultValue={user.country}
                        onChange={(e) =>
                          handleUserUpdate({ country: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="ml-auto">Save Address</Button>
              </CardFooter>
            </Card>
            <Card id="payment">
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {user.paymentMethods.map((method, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <WalletCards className="h-8 w-8" />
                        <div>
                          <div className="font-medium">
                            {method.type} - {method.number || method.email}
                          </div>
                          {method.type === "Visa" && (
                            <div className="text-muted-foreground">
                              Expires {method.expiration}
                            </div>
                          )}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="ml-auto">Add Payment Method</Button>
              </CardFooter>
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
                    {user.orders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell>{order.id}</TableCell>
                        <TableCell>{order.date}</TableCell>
                        <TableCell>{order.total}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              order.status === "Delivered"
                                ? "success"
                                : order.status === "Processing"
                                ? "warning"
                                : "destructive"
                            }
                          >
                            {order.status}
                          </Badge>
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
                <div className="space-y-4">
                  {user.reviews.map((review, index) => (
                    <div key={index} className="p-4 bg-muted rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{review.name}</div>
                          <div className="text-muted-foreground">
                            Rating: {review.rating} / 5
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Pencil className="mr-2 h-4 w-4" /> Edit
                        </Button>
                      </div>
                      <p className="mt-2">{review.review}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
