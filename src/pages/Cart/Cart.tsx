import { useSelector, useDispatch } from "react-redux";
import { Button } from "@/components/ui/button";
import {
  addToCart,
  removeFromCart,
  selectCart,
} from "@/app/features/cartSlice";
import { ShoppingCart, XIcon } from "lucide-react";
import { IProduct } from "@/interfaces";
import { Link } from "react-router-dom";

const CartPage = () => {
  const dispatch = useDispatch();
  const { cartProducts } = useSelector(selectCart);

  const calculateTotalPrice = (): number => {
    return cartProducts.reduce((total: number, product: IProduct) => {
      const price = product.attributes.price;
      const quantity = product.quantity ?? 1;
      return total + price * quantity;
    }, 0);
  };

  const handleQuantityChange = (
    productId: number,
    action: "increase" | "decrease"
  ): void => {
    const product = cartProducts.find((prod) => prod.id === productId);
    if (product) {
      const newQuantity =
        action === "increase"
          ? (product.quantity || 0) + 1
          : (product.quantity || 1) - 1;

      if (newQuantity > 0) {
        dispatch(addToCart({ ...product, quantity: newQuantity }));
      } else {
        dispatch(removeFromCart(product));
      }
    }
  };

  return (
    <section className="h-screen container mx-auto py-12 px-4 md:px-6">
      <div className="bg-background rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cartProducts.length > 0 ? (
            cartProducts.map((product) => (
              <div key={product.id} className="bg-muted rounded-lg p-4">
                <div className="flex items-center gap-4">
                  <img
                    src={
                      product.attributes.thumbnail?.data.attributes.url ||
                      "/placeholder.svg"
                    }
                    alt={product.attributes.title || "Product Image"}
                    width={80}
                    height={80}
                    className="rounded-lg"
                    style={{ aspectRatio: "80/80", objectFit: "cover" }}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">
                      {product.attributes.title || "Product Name"}
                    </h3>
                    <p className="text-muted-foreground">
                      ${product.attributes.price.toFixed(2)}
                    </p>
                    <p className="text-sm">Quantity: {product.quantity || 1}</p>
                  </div>
                  <div className="ml-auto flex items-center">
                    <Button
                      onClick={() =>
                        handleQuantityChange(product.id, "decrease")
                      }
                      variant="ghost"
                      size="sm"
                    >
                      -
                    </Button>
                    <Button
                      onClick={() =>
                        handleQuantityChange(product.id, "increase")
                      }
                      variant="ghost"
                      size="sm"
                    >
                      +
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => dispatch(removeFromCart(product))}
                    >
                      <XIcon className="h-5 w-5" />
                      <span className="sr-only">
                        Remove {product.attributes.title}
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className=" flex flex-col items-center justify-center text-center py-10 px-6">
              <ShoppingCart className="h-12 w-12 text-green-500" />
              <h2 className="text-2xl font-semibold mt-6 mb-2">
                Your cart is empty
              </h2>
              <p className="text-muted-foreground">
                It seems like you haven't added any items to your cart yet.
                Explore our products and start adding items to your cart now!
              </p>
            </div>
          )}
        </div>
        <div className="mt-6 flex justify-between items-center">
          <div className="flex flex-col md:flex-row gap-4">
            <p className="text-lg font-semibold">Total:</p>
            <span className="text-lg font-semibold">
              ${calculateTotalPrice().toFixed(2)}
            </span>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <Link to="/products">
              <Button variant="outline">Continue Shopping</Button>
            </Link>
            <Button>Proceed to Checkout</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartPage;
