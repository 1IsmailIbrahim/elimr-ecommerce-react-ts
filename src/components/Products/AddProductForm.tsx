import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { useCreateProductMutation } from "@/app/services/productsApiSlice";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useToast } from "../ui/use-toast";

interface IFormData {
  title: string;
  description: string;
  quantity: number;
  sold: number;
  price: number;
  priceAfterDiscount: number;
  brand: string;
  category: string;
  availableColors: string[];
  imageCover: File | null;
  images: File[];
}

const AddProductForm = () => {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<IFormData>({
    title: "",
    description: "",
    quantity: 0,
    sold: 0,
    price: 0,
    priceAfterDiscount: 0,
    brand: "",
    category: "",
    availableColors: [],
    imageCover: null,
    images: [],
  });

  const { data: categoriesData, isLoading: isCategoriesLoading } =
    useGetCategoryListQuery({ limit: 50, page: 1 });

  const { data: brandsData, isLoading: isBrandsLoading } = useGetBrandListQuery(
    {
      limit: 50,
      page: 1,
    }
  );

  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "number" ? parseInt(value) : value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;

    if (files) {
      if (name === "imageCover") {
        setFormData((prevData) => ({
          ...prevData,
          imageCover: files[0] || null,
        }));
      }

      if (name === "images") {
        const selectedFiles = Array.from(files);
        setFormData((prevData) => ({
          ...prevData,
          images: selectedFiles,
        }));
      }
    }
  };

  const handleDialogOpen = () => {
    setIsDialogOpen(true);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
  };

  const handleCategorySelect = (categoryId: string) => {
    setFormData((prevData) => ({ ...prevData, category: categoryId }));
  };

  const handleBrandSelect = (brandId: string) => {
    setFormData((prevData) => ({ ...prevData, brand: brandId }));
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.split(",").map((color) => color.trim());
    setFormData((prevData) => ({ ...prevData, availableColors: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Construct the FormData object to send to the backend
    const productFormData = new FormData();
    productFormData.append("title", formData.title);
    productFormData.append("description", formData.description);
    productFormData.append("quantity", formData.quantity.toString());
    productFormData.append("sold", formData.sold.toString());
    productFormData.append("price", formData.price.toString());
    productFormData.append(
      "priceAfterDiscount",
      formData.priceAfterDiscount.toString()
    );
    productFormData.append("brand", formData.brand);
    productFormData.append("category", formData.category);
    formData.availableColors.forEach((color) =>
      productFormData.append("availableColors", color)
    );

    if (formData.imageCover) {
      productFormData.append("imageCover", formData.imageCover);
    }
    formData.images.forEach((image) => {
      productFormData.append(`images`, image);
    });

    try {
      await createProduct(productFormData).unwrap();
      toast({
        title: "Product added successfully!",
        variant: "success",
      });
      handleDialogClose();
    } catch (error) {
      console.error("Failed to add product", error);
      toast({
        title: "Failed to add the product. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button onClick={handleDialogOpen}>Add New Product</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Product</DialogTitle>
        </DialogHeader>
        <form className="space-y-1" onSubmit={handleSubmit}>
          {/* Title */}
          <Label htmlFor="title">Title</Label>
          <Input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
          />

          {/* Description */}
          <Label htmlFor="description">Description</Label>
          <Input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
          />

          {/* Quantity */}
          <Label htmlFor="quantity">Quantity</Label>
          <Input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleInputChange}
            required
          />

          {/* Sold */}
          <Label htmlFor="sold">Sold</Label>
          <Input
            type="number"
            id="sold"
            name="sold"
            value={formData.sold}
            onChange={handleInputChange}
            required
          />

          {/* Price */}
          <Label htmlFor="price">Price</Label>
          <Input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleInputChange}
            required
          />

          {/* Price After Discount */}
          <Label htmlFor="priceAfterDiscount">Price After Discount</Label>
          <Input
            type="number"
            id="priceAfterDiscount"
            name="priceAfterDiscount"
            value={formData.priceAfterDiscount}
            onChange={handleInputChange}
          />

          {/* Category Selector */}
          <div>
            <Label htmlFor="category">Category</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="link">
                  {formData.category || "Select Category"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {isCategoriesLoading ? (
                  <DropdownMenuItem>Loading...</DropdownMenuItem>
                ) : (
                  categoriesData?.data.map((category) => (
                    <DropdownMenuItem
                      key={category._id}
                      onClick={() => handleCategorySelect(category._id)}
                    >
                      {category.name}
                    </DropdownMenuItem>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Brand Selector */}
          <div>
            <Label htmlFor="brand">Brand</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="link">
                  {formData.brand || "Select Brand"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {isBrandsLoading ? (
                  <DropdownMenuItem>Loading...</DropdownMenuItem>
                ) : (
                  brandsData?.data.map((brand) => (
                    <DropdownMenuItem
                      key={brand._id}
                      onClick={() => handleBrandSelect(brand._id)}
                    >
                      {brand.name}
                    </DropdownMenuItem>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Available Colors */}
          <Label htmlFor="availableColors">
            Available Colors (comma separated)
          </Label>
          <Input
            type="text"
            id="availableColors"
            name="availableColors"
            value={formData.availableColors.join(", ")}
            onChange={handleColorChange}
          />

          {/* Image Cover */}
          <Label htmlFor="imageCover">Image Cover</Label>
          <Input
            type="file"
            id="imageCover"
            name="imageCover"
            accept="image/*"
            onChange={handleFileChange}
          />

          {/* Additional Images */}
          <Label htmlFor="images">Additional Images</Label>
          <Input
            type="file"
            id="images"
            name="images"
            accept="image/*"
            multiple
            onChange={handleFileChange}
          />

          {/* Submit Button */}
          <Button className="mt-4" type="submit" disabled={isCreating}>
            {isCreating ? "Creating..." : "Add Product"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddProductForm;
