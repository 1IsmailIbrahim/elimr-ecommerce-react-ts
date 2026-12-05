import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Loader2, Search as SearchIcon } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useGetProductListQuery } from "@/app/services/productsApiSlice";
import { formatPrice, effectivePrice } from "@/lib/format";

interface ISearchProps {
  isOpen: boolean;
  onClose: () => void;
}

function useDebounced(value: string, ms = 250) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

const Search = ({ isOpen, onClose }: ISearchProps) => {
  const [term, setTerm] = useState("");
  const keyword = useDebounced(term.trim());
  const navigate = useNavigate();
  const { data, isFetching } = useGetProductListQuery({ limit: 6, page: 1, keyword }, { skip: !isOpen || keyword.length < 2 });

  useEffect(() => {
    if (!isOpen) setTerm("");
  }, [isOpen]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!term.trim()) return;
    onClose();
    navigate(`/products?q=${encodeURIComponent(term.trim())}`);
  };

  const results = keyword.length >= 2 ? data?.data ?? [] : [];

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="top-[12%] max-w-xl translate-y-0 gap-0 overflow-hidden p-0 data-[state=closed]:slide-out-to-top-[2%] data-[state=open]:slide-in-from-top-[2%]">
        <DialogTitle className="sr-only">Search products</DialogTitle>
        <DialogDescription className="sr-only">Type to search the catalog</DialogDescription>
        <form onSubmit={submit} className="flex items-center gap-3 border-b px-4">
          <SearchIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search for laptops, watches, sofas…"
            className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
          />
          {isFetching && <Loader2 className="h-4 w-4 shrink-0 animate-spin text-muted-foreground" />}
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {keyword.length < 2 ? (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">Start typing to search the catalog.</p>
          ) : results.length === 0 && !isFetching ? (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">No products match “{keyword}”.</p>
          ) : (
            <ul>
              {results.map((p) => (
                <li key={p._id}>
                  <Link
                    to={`/product/${p._id}`}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-accent"
                  >
                    <img src={p.imageCover} alt="" className="h-12 w-12 rounded bg-muted object-contain p-1" />
                    <span className="flex-1 truncate text-sm font-medium">{p.title}</span>
                    <span className="price text-sm text-muted-foreground">{formatPrice(effectivePrice(p))}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        {results.length > 0 && (
          <button
            onClick={submit}
            className="flex w-full items-center justify-between border-t px-4 py-3 text-sm font-medium hover:bg-accent"
          >
            See all results for “{keyword}”
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default Search;
