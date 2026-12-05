import { useState } from "react";
import { MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import {
  useCreateAddressMutation,
  useDeleteAddressMutation,
  useGetAddressListQuery,
  useUpdateAddressMutation,
} from "@/app/services/addressesSlice";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import AddressForm, { AddressDraft } from "@/components/User/AddressForm";
import Section from "@/components/User/Section";
import EmptyState from "@/components/utils/EmptyState";
import { getErrorMessage } from "@/lib/format";

const ShippingAddress = () => {
  const { toast } = useToast();
  const { data, isLoading } = useGetAddressListQuery();
  const [createAddress, { isLoading: creating }] = useCreateAddressMutation();
  const [updateAddress, { isLoading: updating }] = useUpdateAddressMutation();
  const [deleteAddress] = useDeleteAddressMutation();
  const [mode, setMode] = useState<"idle" | "new" | string>("idle");
  const addresses = data?.data ?? [];

  const run = async (fn: () => Promise<unknown>, ok: string) => {
    try {
      await fn();
      toast({ title: ok, variant: "success" });
      setMode("idle");
    } catch (err) {
      toast({ title: getErrorMessage(err), variant: "destructive" });
    }
  };

  const create = (v: AddressDraft) => run(() => createAddress(v).unwrap(), "Address added");
  const update = (id: string, v: AddressDraft) => run(() => updateAddress({ id, body: v }).unwrap(), "Address updated");
  const remove = (id: string) => run(() => deleteAddress(id).unwrap(), "Address removed");

  return (
    <Section
      title="Addresses"
      description="Saved addresses show up at checkout."
      action={
        mode === "idle" && addresses.length > 0 ? (
          <Button size="sm" variant="outline" onClick={() => setMode("new")}>
            <Plus /> Add
          </Button>
        ) : null
      }
    >
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      ) : (
        <div className="space-y-6">
          {mode === "new" && (
            <div className="rounded-lg border bg-background p-5">
              <p className="mb-4 text-sm font-semibold">New address</p>
              <AddressForm busy={creating} onSubmit={create} onCancel={() => setMode("idle")} />
            </div>
          )}

          {addresses.length === 0 && mode !== "new" ? (
            <EmptyState
              icon={MapPin}
              title="No saved addresses"
              text="Add one now and checkout will be a single click."
              action={<Button onClick={() => setMode("new")}>Add an address</Button>}
            />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {addresses.map((a) =>
                mode === a._id ? (
                  <li key={a._id} className="rounded-lg border bg-background p-5 sm:col-span-2">
                    <p className="mb-4 text-sm font-semibold">Edit {a.alias}</p>
                    <AddressForm
                      initial={{ alias: a.alias, details: a.details, phone: a.phone, city: a.city, postalCode: a.postalCode ?? "" }}
                      busy={updating}
                      submitLabel="Update"
                      onSubmit={(v) => update(a._id, v)}
                      onCancel={() => setMode("idle")}
                    />
                  </li>
                ) : (
                  <li key={a._id} className="flex flex-col rounded-lg border p-5">
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <MapPin className="h-4 w-4" /> {a.alias}
                    </p>
                    <address className="mt-3 text-sm not-italic leading-relaxed text-muted-foreground">
                      {a.details}
                      <br />
                      {a.city} {a.postalCode}
                      <br />
                      {a.phone}
                    </address>
                    <div className="mt-4 flex gap-1 border-t pt-3">
                      <Button size="sm" variant="ghost" onClick={() => setMode(a._id)}>
                        <Pencil /> Edit
                      </Button>
                      <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => remove(a._id)}>
                        <Trash2 /> Remove
                      </Button>
                    </div>
                  </li>
                )
              )}
            </ul>
          )}
        </div>
      )}
    </Section>
  );
};

export default ShippingAddress;
