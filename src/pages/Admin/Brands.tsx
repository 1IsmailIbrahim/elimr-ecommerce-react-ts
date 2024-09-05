import { useState } from "react";
import {
  useGetBrandListQuery,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
  useCreateBrandMutation,
} from "@/app/services/brandsApiSlice";
import { IBrand } from "@/interfaces";

import { CustomPagination } from "@/components/ui/CustomPagination";
import { useToast } from "@/components/ui/use-toast";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import AddItemForm from "@/components/admin/AddItemForm";
import ItemList from "@/components/admin/ItemList";

const DashboardBrands = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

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

  const handleDelete = async () => {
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

  const handleCancelEdit = () => {
    setEditingBrand(null);
    setBrandName("");
    setBrandImage(null);
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error fetching brands.</p>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Manage Brands</h1>

      <AddItemForm
        title="Add New Brand"
        itemName={newBrandName}
        setItemName={setNewBrandName}
        itemImage={newBrandImage}
        setItemImage={setNewBrandImage}
        handleAddItem={handleAddBrand}
      />

      <ItemList
        items={data?.data || []}
        editingItem={editingBrand}
        setEditingItem={setEditingBrand}
        itemName={brandName}
        setItemName={setBrandName}
        itemImage={brandImage}
        setItemImage={setBrandImage}
        handleSave={handleSave}
        handleCancelEdit={handleCancelEdit}
        handleEdit={handleEdit}
        handleDelete={(id: string) => {
          setBrandToDelete(id);
          setShowAlert(true);
        }}
        updateLoading={updateLoading}
      />

      <CustomPagination
        currentPage={currentPage}
        totalPages={data?.paginationResult.numberOfPages || 0}
        onPageChange={handlePageChange}
      />

      {/* Alert Dialog for Confirm Delete */}
      <AlertDialog open={showAlert} onOpenChange={setShowAlert}>
        <AlertDialogContent>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the
            brand.
          </AlertDialogDescription>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DashboardBrands;
