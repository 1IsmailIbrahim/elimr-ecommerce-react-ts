import { useState } from "react";
import {
  useGetCategoryListQuery,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useCreateCategoryMutation,
} from "@/app/services/categoriesApiSlice";
import { ICategory } from "@/interfaces";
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
import ItemList from "@/components/admin/ItemList";
import AddItemForm from "@/components/admin/AddItemForm";

const DashboardCategories = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [editingCategory, setEditingCategory] = useState<ICategory | null>(
    null
  );
  const [categoryName, setCategoryName] = useState("");
  const [categoryImage, setCategoryImage] = useState<File | null>(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryImage, setNewCategoryImage] = useState<File | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<string | null>(null);
  const { toast } = useToast();

  const { data, isLoading, error } = useGetCategoryListQuery({
    limit: itemsPerPage,
    page: currentPage,
  });
  const [updateCategory, { isLoading: updateLoading }] =
    useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();
  const [createCategory] = useCreateCategoryMutation();

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const handleAddCategory = async () => {
    if (newCategoryName && newCategoryImage) {
      const formData = new FormData();
      formData.append("name", newCategoryName);
      formData.append("image", newCategoryImage);

      try {
        await createCategory(formData).unwrap();
        setNewCategoryName("");
        setNewCategoryImage(null);
        toast({
          title: "Category created successfully!",
          variant: "success",
        });
      } catch (err) {
        console.error("Failed to create category", err);
        toast({
          title: "Failed to create category. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handleEdit = (category: ICategory) => {
    setEditingCategory(category);
    setCategoryName(category.name);
    setCategoryImage(null);
  };

  const handleSave = async () => {
    if (editingCategory) {
      const formData = new FormData();
      formData.append("name", categoryName);
      if (categoryImage) formData.append("image", categoryImage);

      try {
        await updateCategory({
          id: editingCategory._id,
          body: formData,
        }).unwrap();
        setEditingCategory(null);
        setCategoryName("");
        setCategoryImage(null);
        toast({
          title: "Category updated successfully!",
          variant: "success",
        });
      } catch (err) {
        console.error("Failed to update category", err);
        toast({
          title: "Failed to update category. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handleDelete = async () => {
    if (categoryToDelete) {
      try {
        await deleteCategory(categoryToDelete).unwrap();
        setCategoryToDelete(null);
        setShowAlert(false);
        toast({
          title: "Category deleted successfully!",
          variant: "success",
        });
      } catch (err) {
        console.error("Failed to delete category", err);
        toast({
          title: "Failed to delete category. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingCategory(null);
    setCategoryName("");
    setCategoryImage(null);
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error fetching categories.</p>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Manage Categories</h1>
      <AddItemForm
        title="Add New Category"
        itemName={newCategoryName}
        setItemName={setNewCategoryName}
        itemImage={newCategoryImage}
        setItemImage={setNewCategoryImage}
        handleAddItem={handleAddCategory}
      />
      <ItemList
        items={data?.data || []}
        editingItem={editingCategory}
        setEditingItem={setEditingCategory}
        itemName={categoryName}
        setItemName={setCategoryName}
        itemImage={categoryImage}
        setItemImage={setCategoryImage}
        handleSave={handleSave}
        handleCancelEdit={handleCancelEdit}
        handleEdit={handleEdit}
        handleDelete={(id: string) => {
          setCategoryToDelete(id);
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
            category.
          </AlertDialogDescription>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DashboardCategories;
