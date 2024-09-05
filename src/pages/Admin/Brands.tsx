import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilePenIcon, TrashIcon } from "lucide-react";
import {
  useGetBrandListQuery,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
  useCreateBrandMutation,
} from "@/app/services/brandsApiSlice";
import { useState } from "react";
import { IBrand } from "@/interfaces";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CustomPagination } from "@/components/ui/CustomPagination";
import { useToast } from "@/components/ui/use-toast";

const DashboardBrands = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [editingBrand, setEditingBrand] = useState<IBrand | null>(null);
  const [brandName, setBrandName] = useState("");
  const [brandImage, setBrandImage] = useState<File | null>(null);
  const [newBrandName, setNewBrandName] = useState("");
  const [newBrandImage, setNewBrandImage] = useState<File | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const [brandToDelete, setBrandToDelete] = useState<string | null>(null);
  const { toast } = useToast();

  const { data, isLoading, error } = useGetBrandListQuery({
    limit: itemsPerPage,
    page: currentPage,
  });
  const [updateBrand, { isLoading: updateLoading }] = useUpdateBrandMutation();
  const [deleteBrand] = useDeleteBrandMutation();
  const [createBrand] = useCreateBrandMutation();

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const handleEdit = (brand: IBrand) => {
    setEditingBrand(brand);
    setBrandName(brand.name);
    setBrandImage(null);
  };

  const handleSave = async () => {
    if (editingBrand) {
      const formData = new FormData();
      formData.append("name", brandName);
      if (brandImage) formData.append("image", brandImage);

      try {
        await updateBrand({
          id: editingBrand._id,
          body: formData,
        }).unwrap();
        setEditingBrand(null);
        setBrandName("");
        setBrandImage(null);
        toast({
          title: "Brand updated successfully!",
          variant: "success",
        });
      } catch (err) {
        console.error("Failed to update brand", err);
        toast({
          title: "Failed to update brand. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingBrand(null);
    setBrandName("");
    setBrandImage(null);
  };

  const handleDelete = (brandId: string) => {
    setBrandToDelete(brandId);
    setShowAlert(true);
  };

  const confirmDelete = async () => {
    if (brandToDelete) {
      try {
        await deleteBrand({ id: brandToDelete }).unwrap();
        setBrandToDelete(null);
        setShowAlert(false);
        toast({
          title: "Brand deleted successfully!",
          variant: "success",
        });
      } catch (err) {
        console.error("Failed to delete brand", err);
        toast({
          title: "Failed to delete brand. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handleAddBrand = async () => {
    if (newBrandName && newBrandImage) {
      const formData = new FormData();
      formData.append("name", newBrandName);
      formData.append("image", newBrandImage);

      try {
        await createBrand(formData).unwrap();
        setNewBrandName("");
        setNewBrandImage(null);
        toast({
          title: "Brand created successfully!",
          variant: "success",
        });
      } catch (err) {
        console.error("Failed to create brand", err);
        toast({
          title: "Failed to create brand. Please try again.",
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
        Error loading brands.
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Add New Brand Form */}
      <div className="mb-4">
        <Card className="p-4 shadow-md rounded-lg">
          <CardHeader>
            <CardTitle>Add New Brand</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="brand-name">Brand Name</Label>
              <Input
                id="brand-name"
                value={newBrandName}
                onChange={(e) => setNewBrandName(e.target.value)}
                className="mb-2"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brand-image">Brand Image</Label>
              <Input
                id="brand-image"
                type="file"
                accept="image/*"
                onChange={(e) => setNewBrandImage(e.target.files?.[0] || null)}
                className="mb-2 file:dark:text-white file:cursor-pointer cursor-pointer"
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button
              size="sm"
              onClick={handleAddBrand}
              className={`${
                newBrandName && newBrandImage ? "" : "cursor-not-allowed"
              }`}
              disabled={!newBrandName || !newBrandImage}
            >
              Add Brand
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Brand List */}
      <div className="flex flex-wrap gap-2">
        {data?.data.map((brand) => (
          <Card
            key={brand._id}
            className="p-4 flex justify-between flex-col md:flex-row sm:items-center shadow-md rounded-lg w-[300px] sm:w-[570px]"
          >
            <CardHeader>
              <CardTitle className="space-y-3">
                {editingBrand?._id === brand._id ? (
                  <>
                    <Input
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      onBlur={handleSave}
                      className="w-full px-2 py-1 border border-gray-300 rounded-md"
                    />
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setBrandImage(e.target.files?.[0] || null)
                      }
                      className="mb-2"
                    />
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col md:flex-row gap-2 items-center">
                    <img
                      src={brand.image}
                      alt={brand.name}
                      width={100}
                      height={100}
                      className="rounded-md"
                      style={{ aspectRatio: "100/100", objectFit: "contain" }}
                    />
                    <span>{brand.name}</span>
                  </div>
                )}
              </CardTitle>
            </CardHeader>
            <CardFooter className="pt-6">
              <div className="flex  gap-2 mx-auto">
                {editingBrand?._id === brand._id ? (
                  <Button
                    size="sm"
                    onClick={handleSave}
                    disabled={updateLoading}
                  >
                    {updateLoading ? "Updating.." : "Save"}
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(brand)}
                  >
                    <FilePenIcon className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(brand._id)}
                >
                  <TrashIcon className="w-4 h-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
      <CustomPagination
        currentPage={currentPage}
        totalPages={data?.paginationResult.numberOfPages || 0}
        onPageChange={handlePageChange}
      />

      {/* Delete Confirmation Alert */}
      <AlertDialog open={showAlert} onOpenChange={setShowAlert}>
        <AlertDialogContent>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the
            brand.
          </AlertDialogDescription>
          <div className="flex justify-end gap-2">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>
              Confirm
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DashboardBrands;
