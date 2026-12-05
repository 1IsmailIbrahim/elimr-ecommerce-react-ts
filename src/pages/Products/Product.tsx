import { useSearchParams } from "react-router-dom";
import Catalog from "@/components/Products/Catalog";

const ProductPage = () => {
  const [params] = useSearchParams();
  const q = params.get("q");

  return (
    <Catalog
      title={q ? `Results for “${q}”` : "All products"}
      description={q ? undefined : "The full catalog, from everyday basics to the pieces you keep for years."}
      crumbs={[{ label: "Shop" }]}
    />
  );
};

export default ProductPage;
