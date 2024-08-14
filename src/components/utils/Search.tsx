import { AlertDialog, AlertDialogContent } from "@/components/ui/alert-dialog";
import { Input } from "../ui/input";

interface ISearchProps {
  isOpen: boolean;
  onClose: () => void;
}

const Search = ({ isOpen, onClose }: ISearchProps) => {
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <Input type="search" placeholder="Search" />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default Search;
