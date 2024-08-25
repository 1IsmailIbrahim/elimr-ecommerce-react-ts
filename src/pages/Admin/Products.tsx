import { useState } from "react";
import {
  useGetProductListQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "@/app/services/productsApiSlice";
import { IProduct } from "@/interfaces";
import { CustomPagination } from "@/components/ui/CustomPagination";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"; // Adjust based on your actual Card component location
import {
  BoxIcon,
  ShoppingCartIcon,
  PercentIcon,
  FilePenIcon,
  TrashIcon,
} from "lucide-react";
import AddProductForm from "@/components/Products/AddProductForm";

export default function DashboardProducts() {
  const { toast } = useToast();

  const [currentPage, setCurrentPage] = useState(1);
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();
  const [showAlert, setShowAlert] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );
  const [editingProduct, setEditingProduct] = useState<IProduct | null>(null);
  const [productDetails, setProductDetails] = useState<Partial<IProduct>>({});
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const itemsPerPage = 6;

  const {
    data: productsData,
    isLoading,
    error,
  } = useGetProductListQuery({
    limit: itemsPerPage,
    page: currentPage,
  });

  const products: IProduct[] = productsData?.data || [];

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const handleEdit = (product: IProduct) => {
    setEditingProduct(product);
    setProductDetails({
      title: product.title,
      imageCover: product.imageCover,
      price: product.price,
      quantity: product.quantity,
      priceAfterDiscount: product.priceAfterDiscount,
    });
    setSelectedImage(null);
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProductDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const handleEditSubmit = async () => {
    if (editingProduct) {
      try {
        const formData = new FormData();
        formData.append("title", productDetails.title || "");
        formData.append("price", (productDetails.price || 0).toString());
        formData.append("quantity", (productDetails.quantity || 0).toString());
        formData.append(
          "priceAfterDiscount",
          (productDetails.priceAfterDiscount || 0).toString()
        );

        if (selectedImage) {
          formData.append("imageCover", selectedImage);
        } else {
          formData.append("imageCover", productDetails.imageCover || "");
        }

        await updateProduct({
          id: editingProduct._id,
          body: formData,
        }).unwrap();

        toast({
          title: "Product updated successfully!",
          variant: "success",
        });
        setEditingProduct(null);
      } catch (error) {
        console.error("Failed to update the product:", error);
        toast({
          title: "Failed to update the product. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handleDelete = (productId: string) => {
    setSelectedProductId(productId);
    setShowAlert(true);
  };

  const confirmDelete = async () => {
    if (selectedProductId) {
      try {
        await deleteProduct(selectedProductId).unwrap();
        toast({
          title: "Product deleted successfully!",
          variant: "success",
        });
        setShowAlert(false);
      } catch (error) {
        console.error("Failed to delete the product:", error);
        toast({
          title: "Failed to delete the product. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  if (isLoading) {
    return <div className="w-full max-w-6xl mx-auto px-4 py-8">Loading...</div>;
  }

  if (error) {
    return (
      <div className="w-full max-w-6xl mx-auto px-4 py-8">
        Error loading products.
      </div>
    );
  }

  return (
    <div className="w-full mx-auto px-4 py-8">
      <AddProductForm />
      <div className="flex flex-wrap gap-8 justify-center lg:justify-start mt-4">
        {products.map((product) => (
          <Card key={product._id} className="w-full max-w-xs">
            <CardHeader>
              <CardTitle>{product.title}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <img
                src={product.imageCover || "/placeholder.svg"}
                alt={product.title}
                width={150}
                height={15}
                className="aspect-square object-contain rounded-md mx-auto"
              />
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <BoxIcon className="h-5 w-5 text-muted-foreground" />
                  <span>Quantity: {product.quantity}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShoppingCartIcon className="h-5 w-5 text-muted-foreground" />
                  <span>Sold: {product.sold}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <BoxIcon className="h-5 w-5 text-muted-foreground" />
                  <span>In Stock: {product.quantity - product.sold}</span>
                </div>
                <div className="flex items-center gap-2">
                  <PercentIcon className="h-5 w-5 text-muted-foreground" />
                  <span>
                    Discount:
                    {product.priceAfterDiscount
                      ? `${(
                          ((product.price - product.priceAfterDiscount) /
                            product.price) *
                          100
                        ).toFixed(0)}%`
                      : "No Discount"}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="grid gap-1">
                  <span className="text-2xl font-bold">
                    ${product.priceAfterDiscount || product.price}
                  </span>
                  {product.priceAfterDiscount && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.price}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Dialog>
                    <DialogTrigger>
                      <Button
                        onClick={() => handleEdit(product)}
                        variant="outline"
                        size="icon"
                      >
                        <FilePenIcon className="h-5 w-5" />
                        <span className="sr-only">Edit</span>
                      </Button>
                    </DialogTrigger>
                    {editingProduct && (
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Product</DialogTitle>
                          <DialogDescription>
                            Modify the product details below.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="flex items-center">
                            <img
                              src={
                                selectedImage
                                  ? URL.createObjectURL(selectedImage)
                                  : productDetails.imageCover || ""
                              }
                              alt={productDetails.title || ""}
                              className="w-32 h-32 object-cover rounded"
                            />
                            <Button
                              onClick={() =>
                                document.getElementById("imageInput")?.click()
                              }
                              className="ml-4"
                            >
                              Change Image
                            </Button>
                            <input
                              type="file"
                              id="imageInput"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                            />
                          </div>
                          <div>
                            <Label htmlFor="title">Title:</Label>
                            <Input
                              id="title"
                              name="title"
                              value={productDetails.title || ""}
                              onChange={handleEditChange}
                            />
                          </div>
                          <div>
                            <Label htmlFor="price">Price:</Label>
                            <Input
                              id="price"
                              name="price"
                              type="number"
                              value={productDetails.price || ""}
                              onChange={handleEditChange}
                            />
                          </div>
                          <div>
                            <Label htmlFor="quantity">Quantity:</Label>
                            <Input
                              id="quantity"
                              name="quantity"
                              type="number"
                              value={productDetails.quantity || ""}
                              onChange={handleEditChange}
                            />
                          </div>
                          <div>
                            <Label htmlFor="priceAfterDiscount">
                              Price After Discount:
                            </Label>
                            <Input
                              id="priceAfterDiscount"
                              name="priceAfterDiscount"
                              type="number"
                              value={productDetails.priceAfterDiscount || ""}
                              onChange={handleEditChange}
                            />
                          </div>
                        </div>
                        <Button onClick={handleEditSubmit}>Save Changes</Button>
                      </DialogContent>
                    )}
                  </Dialog>
                  <Button
                    variant="outline"
                    color="destructive"
                    onClick={() => handleDelete(product._id)}
                  >
                    <TrashIcon className="h-5 w-5" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {productsData && (
        <CustomPagination
          currentPage={currentPage}
          totalPages={productsData?.paginationResult.numberOfPages || 0}
          onPageChange={handlePageChange}
        />
      )}

      <AlertDialog open={showAlert} onOpenChange={setShowAlert}>
        <AlertDialogContent>
          <AlertDialogTitle>Delete Product</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this product? This action cannot be
            undone.
          </AlertDialogDescription>
          <div className="flex gap-4">
            <AlertDialogAction onClick={confirmDelete}>
              Yes, Delete
            </AlertDialogAction>
            <AlertDialogCancel onClick={() => setShowAlert(false)}>
              Cancel
            </AlertDialogCancel>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
