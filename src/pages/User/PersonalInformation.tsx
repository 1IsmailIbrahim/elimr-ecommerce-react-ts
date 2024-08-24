import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  useGetUserQuery,
  useUpdateUserMutation,
} from "@/app/features/userSlice";
import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";

interface UserProfileData {
  name: string;
  email: string;
  phone: string;
}

const PersonalInformation = () => {
  const { toast } = useToast();
  const { data: user, isLoading, error } = useGetUserQuery();
  const [updateUser] = useUpdateUserMutation();
  const [isEditing, setIsEditing] = useState(false);

  // حالة لكل حقل على حدة
  const [name, setName] = useState<string>(user?.data.name || "");
  const [email, setEmail] = useState<string>(user?.data.email || "");
  const [phone, setPhone] = useState<string>(user?.data.phone || "");

  useEffect(() => {
    if (user) {
      setName(user.data.name || "");
      setEmail(user.data.email || "");
      setPhone(user.data.phone || "");
    }
  }, [user]);

  if (isLoading) return <div>Loading...</div>;
  if (error || !user) return <div>Error loading user data.</div>;

  const handleSave = async () => {
    const updatedUser: Partial<UserProfileData> = {};

    // إضافة الحقول المعدلة فقط إلى الكائن
    if (name !== user.data.name) updatedUser.name = name;
    if (email !== user.data.email) updatedUser.email = email;
    if (phone !== user.data.phone) updatedUser.phone = phone;

    try {
      await updateUser(updatedUser).unwrap();
      toast({
        title: "User information updated successfully.",
        variant: "success",
      });
      setIsEditing(false);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      if (err?.data?.errors) {
        toast({
          title: err.data.errors[0]?.msg || "Failed to update user",
          variant: "destructive",
        });
      } else {
        console.error("Failed to update user", err);
        toast({
          title: "Failed to update user.",
          variant: "destructive",
        });
      }
    }
  };

  const handleCancel = () => {
    setName(user?.data.name || "");
    setEmail(user?.data.email || "");
    setPhone(user?.data.phone || "");
    setIsEditing(false);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                readOnly={!isEditing}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                readOnly={!isEditing}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                readOnly={!isEditing}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          {isEditing ? (
            <>
              <Button onClick={handleSave} className="ml-auto">
                Save Changes
              </Button>
              <Button onClick={handleCancel} className="ml-4" variant="outline">
                Cancel
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)} className="ml-auto">
              Edit
            </Button>
          )}
        </CardFooter>
      </Card>
    </>
  );
};

export default PersonalInformation;
