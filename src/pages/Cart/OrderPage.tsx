import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Banknote, CreditCard, MapPin, Plus } from "lucide-react";
import { useCreateAddressMutation, useGetAddressListQuery } from "@/app/services/addressesSlice";
import { cartApiSlice, useGetCartQuery } from "@/app/services/cartApiSlice";
import { useCreateCardOrderMutation, useCreateCashOrderMutation } from "@/app/services/orederSlice";
import { useAppDispatch } from "@/app/store";
import { isDemo } from "@/app/baseQuery";
import OrderSummary from "@/components/Cart/OrderSummary";
import AddressForm, { AddressDraft } from "@/components/User/AddressForm";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import PageHeader from "@/components/utils/PageHeader";
import { formatPrice, getErrorMessage } from "@/lib/format";
import { cn } from "@/lib/utils";

type Payment = "card" | "cash";

const Step = ({ n, title, children }: { n: number; title: string; children: React.ReactNode }) => (
  <section className="border-b pb-10">
    <h2 className="flex items-center gap-3 text-lg font-semibold">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">{n}</span>
      {title}
    </h2>
    <div className="mt-6">{children}</div>
  </section>
);

const OrderPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { data: addresses, isLoading: loadingAddresses } = useGetAddressListQuery();
  const { data: cartRes, isLoading: loadingCart } = useGetCartQuery();
  const [createCashOrder, { isLoading: placingCash }] = useCreateCashOrderMutation();
  const [createCardOrder, { isLoading: placingCard }] = useCreateCardOrderMutation();
  const [createAddress, { isLoading: savingAddress }] = useCreateAddressMutation();

  const [payment, setPayment] = useState<Payment>("card");
  const [addressId, setAddressId] = useState("");
  const [adding, setAdding] = useState(false);

  const cart = cartRes?.data;
  const list = addresses?.data ?? [];

  useEffect(() => {
    const saved = addresses?.data ?? [];
    if (!addressId && saved.length) setAddressId(saved[0]._id);
    if (!loadingAddresses && saved.length === 0) setAdding(true);
  }, [addresses, addressId, loadingAddresses]);

  const saveAddress = async (draft: AddressDraft) => {
    try {
      const res = await createAddress(draft).unwrap();
      const created = res.data[res.data.length - 1];
      if (created) setAddressId(created._id);
      setAdding(false);
    } catch (err) {
      toast({ title: getErrorMessage(err, "Couldn't save the address"), variant: "destructive" });
    }
  };

  const placeOrder = async () => {
    const address = list.find((a) => a._id === addressId);
    if (!cart?._id || !cart.products.length) return toast({ title: "Your bag is empty", variant: "warning" });
    if (!address) return toast({ title: "Choose a delivery address", variant: "warning" });
    const shippingAddress = { details: address.details, phone: address.phone, city: address.city, postalCode: address.postalCode };

    try {
      if (payment === "cash") {
        const res = await createCashOrder({ id: cart._id, body: { shippingAddress } }).unwrap();
        dispatch(cartApiSlice.util.invalidateTags([{ type: "CartApi", id: "LIST" }]));
        navigate(`/profile/order-history?placed=${res.data?._id ?? ""}`);
      } else {
        const res = await createCardOrder({ id: cart._id }).unwrap();
        dispatch(cartApiSlice.util.invalidateTags([{ type: "CartApi", id: "LIST" }]));
        if (res.session.url.startsWith("/")) navigate(res.session.url);
        else window.location.assign(res.session.url);
      }
    } catch (err) {
      toast({ title: getErrorMessage(err, "We couldn't place your order"), variant: "destructive" });
    }
  };

  if (loadingCart || loadingAddresses) {
    return (
      <div className="container grid gap-10 py-12 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  if (!cart || cart.products.length === 0) {
    return (
      <div className="container py-24 text-center">
        <p className="text-muted-foreground">There's nothing to check out yet.</p>
        <Button asChild className="mt-6">
          <Link to="/products">Browse products</Link>
        </Button>
      </div>
    );
  }

  const placing = placingCash || placingCard;
  const total = cart.totalAfterDiscount && cart.totalAfterDiscount < cart.totalCartPrice ? cart.totalAfterDiscount : cart.totalCartPrice;

  return (
    <>
      <PageHeader title="Checkout" crumbs={[{ label: "Bag", to: "/cart" }, { label: "Checkout" }]} />
      <div className="container grid items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
        <div className="space-y-10">
          <Step n={1} title="Delivery address">
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((a) => (
                <button
                  key={a._id}
                  onClick={() => setAddressId(a._id)}
                  className={cn(
                    "rounded-lg border p-4 text-left transition-colors",
                    addressId === a._id ? "border-foreground ring-1 ring-foreground" : "hover:border-foreground/40"
                  )}
                >
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    <MapPin className="h-4 w-4" /> {a.alias}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {a.details}, {a.city} {a.postalCode}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{a.phone}</p>
                </button>
              ))}
              {!adding && (
                <button
                  onClick={() => setAdding(true)}
                  className="flex min-h-[110px] items-center justify-center gap-2 rounded-lg border border-dashed text-sm font-medium text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
                >
                  <Plus className="h-4 w-4" /> Add a new address
                </button>
              )}
            </div>

            {adding && (
              <div className="mt-4 rounded-lg border bg-card p-5">
                <AddressForm busy={savingAddress} onSubmit={saveAddress} onCancel={list.length > 0 ? () => setAdding(false) : undefined} />
              </div>
            )}
          </Step>

          <Step n={2} title="Payment">
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  { id: "card", icon: CreditCard, title: "Card", text: isDemo ? "Simulated in the demo, no card needed" : "Secure payment with Stripe" },
                  { id: "cash", icon: Banknote, title: "Cash on delivery", text: "Pay the courier when it arrives" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPayment(m.id)}
                  className={cn(
                    "flex gap-3 rounded-lg border p-4 text-left transition-colors",
                    payment === m.id ? "border-foreground ring-1 ring-foreground" : "hover:border-foreground/40"
                  )}
                >
                  <m.icon className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} />
                  <span>
                    <span className="block text-sm font-semibold">{m.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{m.text}</span>
                  </span>
                </button>
              ))}
            </div>
          </Step>
        </div>

        <div className="lg:sticky lg:top-24">
          <OrderSummary cart={cart}>
            <ul className="mt-6 space-y-3 border-t pt-5">
              {cart.products.map((line) => (
                <li key={line._id} className="flex items-center gap-3 text-sm">
                  <div className="relative h-12 w-12 shrink-0 rounded bg-secondary/70 p-1">
                    <img src={line.product?.imageCover} alt="" className="h-full w-full object-contain mix-blend-multiply dark:mix-blend-normal" />
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                      {line.count}
                    </span>
                  </div>
                  <span className="line-clamp-1 flex-1">{line.product?.title}</span>
                  <span className="price">{formatPrice((line.priceAfterDiscount || line.price) * line.count)}</span>
                </li>
              ))}
            </ul>
            <Button size="lg" className="mt-6 w-full" onClick={placeOrder} disabled={placing || !addressId}>
              {placing ? "Placing order…" : `Place order · ${formatPrice(total)}`}
            </Button>
          </OrderSummary>
        </div>
      </div>
    </>
  );
};

export default OrderPage;
