import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { useSession } from "@/lib/session";
import { getErrorMessage } from "@/lib/format";
import {
  useAddToWishlistMutation,
  useGetWishlistQuery,
  useRemoveFromWishlistMutation,
} from "@/app/services/wishlistSlice";
import { useAddProductToCartMutation } from "@/app/services/cartApiSlice";

export function useWishlist(productId: string) {
  const { isCustomer, isLoggedIn } = useSession();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data } = useGetWishlistQuery(undefined, { skip: !isCustomer });
  const [add, { isLoading: adding }] = useAddToWishlistMutation();
  const [remove, { isLoading: removing }] = useRemoveFromWishlistMutation();
  const saved = !!data?.data?.some((p) => p._id === productId);

  const toggle = async () => {
    if (!isLoggedIn) return navigate("/login");
    if (!isCustomer) return;
    try {
      if (saved) {
        await remove({ productId }).unwrap();
        toast({ title: "Removed from wishlist" });
      } else {
        await add({ productId }).unwrap();
        toast({ title: "Saved to wishlist", variant: "success" });
      }
    } catch (e) {
      toast({ title: getErrorMessage(e, "Couldn't update your wishlist"), variant: "destructive" });
    }
  };

  return { saved, toggle, busy: adding || removing, visible: !isLoggedIn || isCustomer };
}

export function useAddToCart() {
  const { isCustomer, isLoggedIn } = useSession();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [addToCart, { isLoading }] = useAddProductToCartMutation();

  const add = async (productId: string, color = "") => {
    if (!isLoggedIn) return navigate("/login");
    if (!isCustomer) return;
    try {
      await addToCart({ productId, color }).unwrap();
      toast({ title: "Added to your bag", variant: "success" });
    } catch (e) {
      toast({ title: getErrorMessage(e, "Couldn't add this item"), variant: "destructive" });
    }
  };

  return { add, isLoading, visible: !isLoggedIn || isCustomer };
}
