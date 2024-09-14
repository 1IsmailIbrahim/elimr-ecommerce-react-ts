import { Card, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilePenIcon, TrashIcon } from "lucide-react";
import { Input } from "@/components/ui/input";

interface ItemListProps<T> {
  items: T[];
  editingItem: T | null;
  itemName?: string;
  setItemName: (name: string) => void;
  itemImage: File | null;
  setItemImage: (file: File | null) => void;
  handleSave: () => void;
  handleCancelEdit: () => void;
  handleEdit: (item: T) => void;
  handleDelete: (id: string) => void;
  updateLoading: boolean;
}

const ItemList = <T extends { _id: string; name: string; image: string }>({
  items,
  editingItem,
  itemName,
  setItemName,
  setItemImage,
  handleSave,
  handleCancelEdit,
  handleEdit,
  handleDelete,
  updateLoading,
}: ItemListProps<T>) => {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <Card
            key={item._id}
            className="p-4 flex justify-between flex-col sm:items-center shadow-md rounded-lg "
          >
            <CardHeader>
              <CardTitle className="space-y-3">
                {editingItem?._id === item._id ? (
                  <>
                    <Input
                      type="text"
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                      className="w-full px-2 py-1 border border-gray-300 rounded-md"
                    />
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setItemImage(e.target.files?.[0] || null)
                      }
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
                  <div className="flex flex-col gap-2 items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={100}
                      height={100}
                      className="rounded-md"
                      style={{ aspectRatio: "100/100", objectFit: "contain" }}
                    />
                    <span>{item.name}</span>
                  </div>
                )}
              </CardTitle>
            </CardHeader>
            <CardFooter className="pt-6">
              <div className="flex gap-2 mx-auto">
                {editingItem?._id === item._id ? (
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
                    onClick={() => handleEdit(item)}
                  >
                    <FilePenIcon className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(item._id)}
                >
                  <TrashIcon className="w-4 h-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ItemList;
