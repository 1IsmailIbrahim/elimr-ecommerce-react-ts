import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface AddItemFormProps {
  title: string;
  itemName: string;
  setItemName: (name: string) => void;
  itemImage: File | null;
  setItemImage: (file: File | null) => void;
  handleAddItem: () => void;
}

const AddItemForm = ({
  title,
  itemName,
  setItemName,
  itemImage,
  setItemImage,
  handleAddItem,
}: AddItemFormProps) => {
  return (
    <div className="mb-4">
      <Card className="p-4 shadow-md rounded-lg">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="item-name">Name</Label>
            <Input
              id="item-name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="mb-2"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="item-image">Image</Label>
            <Input
              id="item-image"
              type="file"
              accept="image/*"
              onChange={(e) => setItemImage(e.target.files?.[0] || null)}
              className="mb-2"
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button
            size="sm"
            onClick={handleAddItem}
            disabled={!itemName || !itemImage}
          >
            Add
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default AddItemForm;
