import React, { useState } from "react";
import { ICartProduct } from "@/interfaces";
import {
  useRemoveProductFromCartMutation,
  useUpdateQuantityMutation,
} from "@/app/services/cartApiSlice";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { Input } from "../ui/input";
import { useToast } from "../ui/use-toast";
import Spinner from "../utils/Spinner";

interface CartItemProps {
  product: ICartProduct;
}

const CartItem: React.FC<CartItemProps> = ({ product }) => {
  const [quantity, setQuantity] = useState<number>(product.count || 1);

  const [removeProductFromCart] = useRemoveProductFromCartMutation();
  const [updateQuantity, { isLoading }] = useUpdateQuantityMutation();
  const { toast } = useToast();

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuantity = parseInt(e.target.value);
    setQuantity(newQuantity);
  };
  const handeleUpdateCart = async () => {
    const result = await updateQuantity({
      id: product._id,
      body: { count: quantity },
    });
    if (result.error) {
      toast({
        title: "there a problem",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Quantity updated",
        variant: "success",
      });
    }
  };

  const handleRemoveProduct = () => {
    removeProductFromCart(product._id);
  };

  return (
    <div className="border rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-200 ease-in-out">
      <div className="flex items-start gap-6">
        <img
          src={product.product.imageCover || "/placeholder.svg"}
          alt={product.product.title || "Product Image"}
          width={100}
          height={100}
          className="rounded-lg object-contain border"
        />
        <div className="flex-1 space-y-2">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold ">
                {product.product.title || "Product Name"}
              </h3>
              <p className="text-sm">
                ${product.priceAfterDiscount.toFixed(2)}
              </p>
            </div>
            <Button
              variant="ghost"
              size={"icon"}
              className=" hover:text-red-600 p-2 rounded-full"
              onClick={handleRemoveProduct}
            >
              <Trash className="w-5 h-5" />
            </Button>
          </div>
          <div className="flex items-center flex-wrap gap-4 mt-4">
            <label htmlFor="quantity" className="text-sm">
              Quantity:
            </label>
            <Input
              type="number"
              id="quantity"
              value={quantity}
              min={1}
              className="w-16 text-center border rounded-lg p-2"
              onChange={handleQuantityChange}
            />
            <Button variant="outline" onClick={handeleUpdateCart}>
              {isLoading ? <Spinner /> : "Apply"}
            </Button>
          </div>
          <div>
            <div className="flex items-center gap-2 mt-4">
              <p className="text-sm">Color: </p>
              <div
                className={`w-4 h-4 rounded-full shadow-md`}
                style={{
                  backgroundColor: product.color,
                  border:
                    product.color === "#FFFFFF" || product.color === "#000000"
                      ? "0.5px solid gray"
                      : "none",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
