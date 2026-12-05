import { useEffect, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import {
  useCreateProductMutation,
  useDeleteProductMutation,
  useGetProductListQuery,
  useUpdateProductMutation,
} from "@/app/services/productsApiSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { AdminHeader, Panel, Pill, Table } from "@/components/admin/ui";
import ProductForm from "@/components/admin/ProductForm";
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
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import { CustomPagination } from "@/components/utils/CustomPagination";
import { IProduct } from "@/interfaces";
import { effectivePrice, formatPrice, getErrorMessage } from "@/lib/format";

const DashboardProducts = () => {
  const { toast } = useToast();
  const [page, setPage] = useState(1);
  const [term, setTerm] = useState("");
  const [keyword, setKeyword] = useState("");
  const [editing, setEditing] = useState<IProduct | "new" | null>(null);
  const [deleting, setDeleting] = useState<IProduct | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setKeyword(term.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [term]);

  const { data, isLoading, isFetching } = useGetProductListQuery({ limit: 10, page, keyword: keyword || undefined });
  const { data: categories } = useGetCategoryListQuery({ limit: 100, page: 1 });
  const [createProduct, { isLoading: creating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: updating }] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const categoryName = (id: string) => categories?.data.find((c) => c._id === id)?.name ?? "—";

  const save = async (fd: FormData) => {
    try {
      if (editing === "new") {
        await createProduct(fd).unwrap();
        toast({ title: "Product created", variant: "success" });
      } else if (editing) {
        await updateProduct({ id: editing._id, body: fd }).unwrap();
        toast({ title: "Product updated", variant: "success" });
      }
      setEditing(null);
    } catch (err) {
      toast({ title: getErrorMessage(err, "Couldn't save the product"), variant: "destructive" });
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await deleteProduct(deleting._id).unwrap();
      toast({ title: `Deleted “${deleting.title}”` });
    } catch (err) {
      toast({ title: getErrorMessage(err, "Couldn't delete the product"), variant: "destructive" });
    }
    setDeleting(null);
  };

  return (
    <>
      <AdminHeader title="Products" description={`${data?.results ?? "…"} products in the catalog.`}>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search products" className="pl-9" />
        </div>
        <Button onClick={() => setEditing("new")}>
          <Plus /> New product
        </Button>
      </AdminHeader>

      <Panel>
        {isLoading ? (
          <div className="space-y-3 p-5">
            {Array.from({ length: 8 }, (_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : (data?.data.length ?? 0) === 0 ? (
          <p className="px-5 py-12 text-center text-sm text-muted-foreground">No products found.</p>
        ) : (
          <div className={isFetching ? "opacity-60 transition-opacity" : "transition-opacity"}>
            <Table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Sold</th>
                  <th className="w-24" />
                </tr>
              </thead>
              <tbody>
                {data?.data.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <img src={p.imageCover} alt="" className="h-11 w-11 shrink-0 rounded bg-secondary object-contain p-1" />
                        <span className="line-clamp-1 font-medium">{p.title}</span>
                      </div>
                    </td>
                    <td className="text-muted-foreground">{categoryName(p.category)}</td>
                    <td className="price whitespace-nowrap">
                      {formatPrice(effectivePrice(p))}
                      {effectivePrice(p) < p.price && <span className="ml-1.5 text-xs text-muted-foreground line-through">{formatPrice(p.price)}</span>}
                    </td>
                    <td>
                      {p.quantity === 0 ? (
                        <Pill tone="warning">Out</Pill>
                      ) : p.quantity <= 10 ? (
                        <Pill tone="warning">{p.quantity} left</Pill>
                      ) : (
                        <span className="price">{p.quantity}</span>
                      )}
                    </td>
                    <td className="price text-muted-foreground">{p.sold}</td>
                    <td>
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditing(p)} aria-label={`Edit ${p.title}`}>
                          <Pencil />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => setDeleting(p)}
                          aria-label={`Delete ${p.title}`}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Panel>
      <div className="mt-6">
        <CustomPagination currentPage={page} totalPages={data?.paginationResult.numberOfPages ?? 1} onPageChange={setPage} />
      </div>

      <Sheet open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <SheetContent className="w-full gap-0 p-0 sm:max-w-md">
          <div className="border-b px-5 py-4">
            <SheetTitle>{editing === "new" ? "New product" : "Edit product"}</SheetTitle>
            <SheetDescription className="text-sm text-muted-foreground">
              {editing === "new" ? "Add something new to the catalog." : "Changes show up in the store right away."}
            </SheetDescription>
          </div>
          {editing && (
            <ProductForm
              key={editing === "new" ? "new" : editing._id}
              product={editing === "new" ? undefined : editing}
              busy={creating || updating}
              onSubmit={save}
              onCancel={() => setEditing(null)}
            />
          )}
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this product?</AlertDialogTitle>
            <AlertDialogDescription>“{deleting?.title}” will be removed from the store. This can't be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default DashboardProducts;
