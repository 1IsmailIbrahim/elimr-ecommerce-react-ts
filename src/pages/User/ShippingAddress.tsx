import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  useGetAddressListQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
} from "@/app/services/addressesSlice";
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { Separator } from "@/components/ui/separator";

const ShippingAddress = () => {
  const { toast } = useToast();
  const { data: addressData, isLoading, isError } = useGetAddressListQuery();
  const [createAddress, { isLoading: isCreating }] = useCreateAddressMutation();
  const [updateAddress, { isLoading: isUpdating }] = useUpdateAddressMutation();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editAddressId, setEditAddressId] = useState<string | null>(null);
  const [newAddress, setNewAddress] = useState({
    alias: "",
    details: "",
    phone: "",
    city: "",
    postalCode: "",
  });

  const [editableAddress, setEditableAddress] = useState({
    alias: "",
    details: "",
    phone: "",
    city: "",
    postalCode: "",
  });

  const handleAddAddress = async () => {
    try {
      await createAddress(newAddress).unwrap();
      toast({
        title: "Address added successfully.",
        variant: "success",
      });
      setShowAddForm(false);
      setNewAddress({
        alias: "",
        details: "",
        phone: "",
        city: "",
        postalCode: "",
      });
    } catch (error) {
      console.error("Failed to add address:", error);
      toast({
        title: "Failed to add address.",
        variant: "destructive",
      });
    }
  };

  const handleEditAddress = async (id: string) => {
    try {
      await updateAddress({ id, body: editableAddress }).unwrap();
      toast({
        title: "Address updated successfully.",
        variant: "success",
      });
      setEditAddressId(null);
      setEditableAddress({
        alias: "",
        details: "",
        phone: "",
        city: "",
        postalCode: "",
      });
    } catch (error) {
      console.error("Failed to update address:", error);
      toast({
        title: "Failed to update address.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return <p>Loading address data...</p>;
  }

  if (isError || !addressData) {
    return <p>Error loading address data.</p>;
  }

  return (
    <div className="p-6">
      <Card className="shadow-md border border-gray-200 rounded-lg">
        <CardHeader>
          <CardTitle>Shipping Address</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {addressData.data.map((address, index) => (
              <div key={address._id} className="space-y-4">
                <div className="p-4">
                  {editAddressId === address._id ? (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="alias">Alias</Label>
                        <Input
                          id="alias"
                          value={editableAddress.alias}
                          onChange={(e) =>
                            setEditableAddress({
                              ...editableAddress,
                              alias: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="details">Details</Label>
                        <Textarea
                          className="resize-none"
                          id="details"
                          value={editableAddress.details}
                          onChange={(e) =>
                            setEditableAddress({
                              ...editableAddress,
                              details: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={editableAddress.city}
                            onChange={(e) =>
                              setEditableAddress({
                                ...editableAddress,
                                city: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="postalCode">Postal Code</Label>
                          <Input
                            id="postalCode"
                            value={editableAddress.postalCode}
                            onChange={(e) =>
                              setEditableAddress({
                                ...editableAddress,
                                postalCode: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={editableAddress.phone}
                            onChange={(e) =>
                              setEditableAddress({
                                ...editableAddress,
                                phone: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                      <div className="flex gap-4 justify-end">
                        <Button
                          onClick={() => handleEditAddress(address._id)}
                          disabled={isUpdating}
                        >
                          Save
                        </Button>
                        <Button
                          onClick={() => setEditAddressId(null)}
                          variant="outline"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="alias">Address</Label>
                        <Input id="alias" value={address.alias} readOnly />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="details">Details</Label>
                        <Textarea
                          className="resize-none"
                          id="details"
                          value={address.details}
                          readOnly
                        />
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="city">City</Label>
                          <Input id="city" value={address.city} readOnly />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="postalCode">Postal Code</Label>
                          <Input
                            id="postalCode"
                            value={address.postalCode}
                            readOnly
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input id="phone" value={address.phone} readOnly />
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <Button
                          onClick={() => {
                            setEditAddressId(address._id);
                            setEditableAddress({
                              alias: address.alias,
                              details: address.details,
                              phone: address.phone,
                              city: address.city,
                              postalCode: address.postalCode,
                            });
                          }}
                        >
                          Edit
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
                {index < addressData.data.length - 1 && <Separator />}
              </div>
            ))}
            <Separator />
            {showAddForm && (
              <div className="border border-gray-300 rounded-lg shadow-sm p-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="newAlias">Address</Label>
                    <Input
                      id="newAlias"
                      value={newAddress.alias}
                      onChange={(e) =>
                        setNewAddress({
                          ...newAddress,
                          alias: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newDetails">Details</Label>
                    <Textarea
                      id="newDetails"
                      value={newAddress.details}
                      onChange={(e) =>
                        setNewAddress({
                          ...newAddress,
                          details: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="newCity">City</Label>
                      <Input
                        id="newCity"
                        value={newAddress.city}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            city: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPostalCode">Postal Code</Label>
                      <Input
                        id="newPostalCode"
                        value={newAddress.postalCode}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            postalCode: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPhone">Phone</Label>
                      <Input
                        id="newPhone"
                        value={newAddress.phone}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            phone: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="flex gap-4 justify-end">
                    <Button onClick={handleAddAddress} disabled={isCreating}>
                      Add Address
                    </Button>
                    <Button
                      onClick={() => setShowAddForm(false)}
                      variant="outline"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}
            {!showAddForm && (
              <div className="flex justify-end mt-4">
                <Button onClick={() => setShowAddForm(true)}>
                  Add New Address
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ShippingAddress;
