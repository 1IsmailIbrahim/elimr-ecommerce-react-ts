import { IProduct } from "@/interfaces";
import SubTitle from "../utils/SubTitle";
import ProductGrid from "./ProductGrid";

interface Props {
  title: string;
  eyebrow?: string;
  products: IProduct[];
  link?: string;
  isLoading?: boolean;
}

const ProductsCollectionItem = ({ title, eyebrow, products, link = "/products", isLoading }: Props) => (
  <section className="container py-12 md:py-16">
    <SubTitle title={title} eyebrow={eyebrow} btn="View all" link={link} />
    <ProductGrid products={products} isLoading={isLoading} skeletons={4} />
  </section>
);

export default ProductsCollectionItem;
