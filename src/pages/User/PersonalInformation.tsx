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
  useChangeMyPasswordMutation,
} from "@/app/features/userSlice";
import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface UserProfileData {
  name: string;
  email: string;
  phone: string;
}

const PersonalInformation = () => {
  const { toast } = useToast();
  const { data: user, isLoading, error } = useGetUserQuery();
  const [updateUser] = useUpdateUserMutation();
  const [changeMyPassword] = useChangeMyPasswordMutation();
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const [name, setName] = useState<string>(user?.data.name || "");
  const [email, setEmail] = useState<string>(user?.data.email || "");
  const [phone, setPhone] = useState<string>(user?.data.phone || "");

  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [passwordConfirm, setPasswordConfirm] = useState<string>("");
  const navigate = useNavigate();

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

  const handlePasswordSave = async () => {
    if (newPassword !== passwordConfirm) {
      toast({
        title: "Passwords do not match.",
        variant: "destructive",
      });
      return;
    }
    try {
      await changeMyPassword({
        currentPassword,
        password: newPassword,
        passwordConfirm,
      }).unwrap();
      toast({
        title: "Password updated successfully.",
        variant: "success",
      });
      setCurrentPassword("");
      setNewPassword("");
      setPasswordConfirm("");
      setTimeout(() => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        navigate("/login");
      }, 2000);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      if (err?.data?.errors) {
        toast({
          title: err.data.errors[0]?.msg || "Failed to update password",
          variant: "destructive",
        });
      } else {
        console.error("Failed to update password", err);
        toast({
          title: "Failed to update password.",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <div className="space-y-2">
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
      <Card>
        <CardHeader>
          <CardTitle>Update Password Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid gap-2">
            <Label htmlFor="old-password">Old Password</Label>
            <div className="mt-1 relative">
              <Input
                id="old-password"
                type={showPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute inset-y-0 right-0 flex items-center pr-3 focus:outline-none"
              >
                {showPassword ? (
                  <EyeOffIcon className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <EyeIcon className="h-5 w-5 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="new-password">New Password</Label>
            <div className="mt-1 relative">
              <Input
                id="new-password"
                type={showPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute inset-y-0 right-0 flex items-center pr-3 focus:outline-none"
              >
                {showPassword ? (
                  <EyeOffIcon className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <EyeIcon className="h-5 w-5 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="confirm-password">Confirm New Password</Label>
            <div className="mt-1 relative">
              <Input
                id="confirm-password"
                type={showPassword ? "text" : "password"}
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute inset-y-0 right-0 flex items-center pr-3 focus:outline-none"
              >
                {showPassword ? (
                  <EyeOffIcon className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <EyeIcon className="h-5 w-5 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handlePasswordSave} className="ml-auto">
            Save Password
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default PersonalInformation;
