import { FormEvent, useState } from "react";
import { ImagePlus, Pencil, Plus, Trash2 } from "lucide-react";
import { AdminHeader, Panel } from "@/components/admin/ui";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import { getErrorMessage } from "@/lib/format";

interface Item {
  _id: string;
  name: string;
  image: string;
}

interface TaxonomyManagerProps {
  title: string;
  singular: string;
  description: string;
  items: Item[];
  counts: Map<string, number>;
  isLoading: boolean;
  busy: boolean;
  onCreate: (fd: FormData) => Promise<unknown>;
  onUpdate: (id: string, fd: FormData) => Promise<unknown>;
  onDelete: (id: string) => Promise<unknown>;
}

const TaxonomyManager = ({ title, singular, description, items, counts, isLoading, busy, onCreate, onUpdate, onDelete }: TaxonomyManagerProps) => {
  const { toast } = useToast();
  const [editing, setEditing] = useState<Item | "new" | null>(null);
  const [deleting, setDeleting] = useState<Item | null>(null);
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const open = (item: Item | "new") => {
    setEditing(item);
    setName(item === "new" ? "" : item.name);
    setPreview(item === "new" ? "" : item.image);
    setFile(null);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const fd = new FormData();
    fd.append("name", name.trim());
    if (file) fd.append("image", file);
    try {
      if (editing === "new") await onCreate(fd);
      else if (editing) await onUpdate(editing._id, fd);
      toast({ title: `${singular} saved`, variant: "success" });
      setEditing(null);
    } catch (err) {
      toast({ title: getErrorMessage(err, `Couldn't save the ${singular.toLowerCase()}`), variant: "destructive" });
    }
  };

  const remove = async () => {
    if (!deleting) return;
    try {
      await onDelete(deleting._id);
      toast({ title: `Deleted ${deleting.name}` });
    } catch (err) {
      toast({ title: getErrorMessage(err), variant: "destructive" });
    }
    setDeleting(null);
  };

  const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <AdminHeader title={title} description={description}>
        <Button onClick={() => open("new")}>
          <Plus /> New {singular.toLowerCase()}
        </Button>
      </AdminHeader>

      <Panel className="overflow-hidden">
        {isLoading ? (
          <div className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-16" />
            ))}
          </div>
        ) : (
          <ul className="-mb-px grid sm:grid-cols-2 xl:grid-cols-3">
            {sorted.map((item) => (
              <li key={item._id} className="group flex items-center gap-3 border-b px-5 py-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded bg-secondary">
                  {item.image ? (
                    <img src={item.image} alt="" className="h-full w-full object-contain p-1" />
                  ) : (
                    <span className="font-display text-lg text-muted-foreground">{item.name[0]}</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {counts.get(item._id) ?? 0} {counts.get(item._id) === 1 ? "product" : "products"}
                  </p>
                </div>
                <div className="flex gap-0.5 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => open(item)} aria-label={`Edit ${item.name}`}>
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => setDeleting(item)}
                    aria-label={`Delete ${item.name}`}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-w-md">
          <DialogTitle>{editing === "new" ? `New ${singular.toLowerCase()}` : `Edit ${singular.toLowerCase()}`}</DialogTitle>
          <DialogDescription className="sr-only">Name and image</DialogDescription>
          <form onSubmit={submit} className="space-y-5">
            <div className="flex items-center gap-4">
              <label className="flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-dashed bg-secondary/60 hover:border-foreground/40">
                {preview ? <img src={preview} alt="" className="h-full w-full object-contain p-2" /> : <ImagePlus className="h-5 w-5 text-muted-foreground" />}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      setFile(f);
                      setPreview(URL.createObjectURL(f));
                    }
                  }}
                />
              </label>
              <div className="grid flex-1 gap-1.5">
                <Label htmlFor="tax-name">Name</Label>
                <Input id="tax-name" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                Cancel
              </Button>
              <Button type="submit" disabled={busy || !name.trim()}>
                {busy ? "Saving…" : "Save"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {deleting?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Products in this {singular.toLowerCase()} stay in the catalog but won't be grouped under it anymore.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={remove} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default TaxonomyManager;
