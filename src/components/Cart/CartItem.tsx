import React from "react";
import { IProduct } from "@/interfaces";
import { useAddProductToCartMutation, useRemoveProductFromCartMutation } from "@/app/services/cartApiSlice";

interface CartItemProps {
  product: IProduct;
}

const CartItem: React.FC<CartItemProps> = ({ product }) => {
  const [removeProductFromCart] = useRemoveProductFromCartMutation();
  const [addProductToCart] = useAddProductToCartMutation();

  const handleQuantityChange = (quantity: number) => {
    if (quantity <= 0) {
      removeProductFromCart(product._id);
    } else {
      addProductToCart({
        _id: product._id,
        quantity,
      });
    }
  };

  return (
    <div className="border rounded-lg p-4">
      <div className="flex items-center gap-4">
        <img
          src={product.imageCover || "/placeholder.svg"}
          alt={product.title || "Product Image"}
          width={80}
          height={80}
          className="rounded-lg"
          style={{ aspectRatio: "80/80", objectFit: "cover" }}
        />
        <div className="flex-1 space-y-1">
          <h3 className="text-lg font-semibold">
            {product.title || "Product Name"}
          </h3>
          <p className="text-muted-foreground">
            ${product.price.toFixed(2)}
          </p>
          <div className="flex items-center gap-4">
            <p className="text-sm">Quantity:</p>
            <input
              type="number"
              value={product.quantity || 1}
              min={1}
              className="w-16 text-center border rounded"
              onChange={(e) =>
                handleQuantityChange(parseInt(e.target.value))
              }
            />
          </div>
          <div>
            {Array.isArray(product.availableColors) &&
              product.availableColors.length > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  {product.availableColors.map((color, index) => (
                    <div
                      key={index}
                      className={`w-6 h-6 rounded-full`}
                      style={{
                        backgroundColor: color,
                        border:
                          color === "#FFFFFF" || color === "#000000"
                            ? "0.5px solid gray"
                            : "none",
                      }}
                    />
                  ))}
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
