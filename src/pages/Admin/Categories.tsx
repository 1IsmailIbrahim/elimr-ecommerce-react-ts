import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilePenIcon, TrashIcon } from "lucide-react";
import {
  useGetCategoryListQuery,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useCreateCategoryMutation,
} from "@/app/services/categoriesApiSlice";
import { useState } from "react";
import { ICategory } from "@/interfaces";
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

const DashboardCategories = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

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

  const handleCancelEdit = () => {
    setEditingCategory(null);
    setCategoryName("");
    setCategoryImage(null);
  };

  const handleDelete = (categoryId: string) => {
    setCategoryToDelete(categoryId);
    setShowAlert(true);
  };

  const confirmDelete = async () => {
    if (categoryToDelete) {
      try {
        await deleteCategory(categoryToDelete).unwrap();
        setCategoryToDelete(null);
        setShowAlert(false);
        toast({
          title: "Category deleted  successfully!",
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

  if (isLoading) {
    return <div className="w-full max-w-6xl mx-auto px-4 py-8">Loading...</div>;
  }

  if (error) {
    return (
      <div className="w-full max-w-6xl mx-auto px-4 py-8">
        Error loading categories.
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Add New Category Form */}
      <div className="mb-4">
        <Card className="p-4 shadow-md rounded-lg">
          <CardHeader>
            <CardTitle>Add New Category</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="category-name">Category Name</Label>
              <Input
                id="category-name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="mb-2"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category-image">Category Image</Label>
              <Input
                id="category-image"
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setNewCategoryImage(e.target.files?.[0] || null)
                }
                className="mb-2 file:dark:text-white file:cursor-pointer cursor-pointer"
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button
              size="sm"
              onClick={handleAddCategory}
              className={`${
                newCategoryName && newCategoryImage ? "" : "cursor-not-allowed"
              }`}
              disabled={!newCategoryName || !newCategoryImage}
            >
              Add Category
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Category List */}
      <div className="flex flex-wrap gap-2">
        {data?.data.map((category) => (
          <Card
            key={category._id}
            className="p-4 flex justify-between flex-col md:flex-row sm:items-center shadow-md rounded-lg w-[300px] sm:w-[570px]"
          >
            <CardHeader>
              <CardTitle className="space-y-3">
                {editingCategory?._id === category._id ? (
                  <>
                    <Input
                      type="text"
                      value={categoryName}
                      onChange={(e) => setCategoryName(e.target.value)}
                      onBlur={handleSave}
                      className="w-full px-2 py-1 border border-gray-300 rounded-md"
                    />
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setCategoryImage(e.target.files?.[0] || null)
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
                      src={category.image}
                      alt={category.name}
                      width={100}
                      height={100}
                      className="rounded-md"
                      style={{ aspectRatio: "100/100", objectFit: "contain" }}
                    />
                    <span>{category.name}</span>
                  </div>
                )}
              </CardTitle>
              <CardDescription></CardDescription>
            </CardHeader>
            <CardFooter className="pt-6">
              <div className="flex  gap-2 mx-auto">
                {editingCategory?._id === category._id ? (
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
                    onClick={() => handleEdit(category)}
                  >
                    <FilePenIcon className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(category._id)}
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
          <AlertDialogTitle>Confirm Deletion</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this category? This action cannot be
            undone.
          </AlertDialogDescription>
          <div className="flex gap-2 mt-4">
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-500 text-white"
            >
              Delete
            </AlertDialogAction>
            <AlertDialogCancel
              onClick={() => setShowAlert(false)}
              className="bg-gray-300"
            >
              Cancel
            </AlertDialogCancel>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default DashboardCategories;
