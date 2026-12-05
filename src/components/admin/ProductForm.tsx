import { FormEvent, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { useGetBrandListQuery } from "@/app/services/brandsApiSlice";
import { useGetCategoryListQuery } from "@/app/services/categoriesApiSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { IProduct } from "@/interfaces";

interface ProductFormProps {
  product?: IProduct;
  busy?: boolean;
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
}

const ProductForm = ({ product, busy, onSubmit, onCancel }: ProductFormProps) => {
  const { data: categories } = useGetCategoryListQuery({ limit: 100, page: 1 });
  const { data: brands } = useGetBrandListQuery({ limit: 200, page: 1 });
  const [v, setV] = useState({
    title: product?.title ?? "",
    description: product?.description ?? "",
    price: product?.price ? String(product.price) : "",
    priceAfterDiscount: product?.priceAfterDiscount ? String(product.priceAfterDiscount) : "",
    quantity: product ? String(product.quantity) : "",
    category: product?.category ?? "",
    brand: product?.brand ?? "",
  });
  const [colors, setColors] = useState<string[]>(product?.availableColors ?? []);
  const [cover, setCover] = useState<File | null>(null);
  const [preview, setPreview] = useState(product?.imageCover ?? "");
  const [error, setError] = useState("");

  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!v.title.trim() || !v.price || !v.quantity || !v.category) return setError("Title, price, stock and category are required.");
    if (!product && !cover) return setError("Add a cover image.");
    if (v.priceAfterDiscount && Number(v.priceAfterDiscount) >= Number(v.price)) return setError("Sale price must be lower than the price.");
    setError("");
    const fd = new FormData();
    Object.entries(v).forEach(([k, val]) => val !== "" && fd.append(k, val));
    if (!product) fd.append("sold", "0");
    colors.forEach((c) => fd.append("availableColors", c));
    if (cover) fd.append("imageCover", cover);
    onSubmit(fd);
  };

  return (
    <form onSubmit={submit} className="flex h-full flex-col">
      <div className="flex-1 space-y-5 overflow-y-auto p-5">
        <div className="flex items-center gap-4">
          <label className="relative flex h-24 w-24 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-dashed bg-secondary/60 hover:border-foreground/40">
            {preview ? (
              <img src={preview} alt="" className="h-full w-full object-contain p-2" />
            ) : (
              <ImagePlus className="h-5 w-5 text-muted-foreground" />
            )}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  setCover(f);
                  setPreview(URL.createObjectURL(f));
                }
              }}
            />
          </label>
          <p className="text-xs text-muted-foreground">Cover image. Square images on a light background look best.</p>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="title">Title</Label>
          <Input id="title" value={v.title} onChange={set("title")} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" rows={4} value={v.description} onChange={set("description")} className="resize-none" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="price">Price</Label>
            <Input id="price" type="number" min={0} value={v.price} onChange={set("price")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="sale">Sale price</Label>
            <Input id="sale" type="number" min={0} value={v.priceAfterDiscount} onChange={set("priceAfterDiscount")} placeholder="—" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="qty">Stock</Label>
            <Input id="qty" type="number" min={0} value={v.quantity} onChange={set("quantity")} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1.5">
            <Label>Category</Label>
            <Select value={v.category} onValueChange={(val) => setV({ ...v, category: val })}>
              <SelectTrigger>
                <SelectValue placeholder="Choose" />
              </SelectTrigger>
              <SelectContent>
                {categories?.data.map((c) => (
                  <SelectItem key={c._id} value={c._id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label>Brand</Label>
            <Select value={v.brand} onValueChange={(val) => setV({ ...v, brand: val })}>
              <SelectTrigger>
                <SelectValue placeholder="Choose" />
              </SelectTrigger>
              <SelectContent>
                {[...(brands?.data ?? [])]
                  .sort((a, b) => a.name.localeCompare(b.name))
                  .map((b) => (
                    <SelectItem key={b._id} value={b._id}>
                      {b.name}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid gap-2">
          <Label>Colours</Label>
          <div className="flex flex-wrap items-center gap-2">
            {colors.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setColors(colors.filter((x) => x !== c))}
                className="group relative h-8 w-8 rounded-full border border-black/10"
                style={{ backgroundColor: c }}
                aria-label={`Remove colour ${c}`}
              >
                <X className="absolute -right-1 -top-1 hidden h-3.5 w-3.5 rounded-full bg-foreground p-0.5 text-background group-hover:block" />
              </button>
            ))}
            <label className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-dashed px-3 text-xs text-muted-foreground hover:border-foreground/40">
              Add
              <input
                type="color"
                className="h-0 w-0 opacity-0"
                onChange={(e) => !colors.includes(e.target.value) && setColors([...colors, e.target.value])}
              />
            </label>
          </div>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
      <div className="flex gap-2 border-t p-4">
        <Button type="submit" disabled={busy} className="flex-1">
          {busy ? "Saving…" : product ? "Save changes" : "Create product"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default ProductForm;
