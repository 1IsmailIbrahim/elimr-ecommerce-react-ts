import { ChevronRightIcon } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Sports", image: "/src/assets/about-1.jpeg" },
  { name: "Electronics", image: "/src/assets/about-2.jpeg" },
  { name: "Clothing", image: "/src/assets/about-3.jpeg" },
  { name: "Furniture", image: "/src/assets/application-1.png" },
  { name: "Beauty", image: "/src/assets/about-3.jpeg" },
];

const CategoryItem = ({ name, image }: { name: string; image: string }) => (
  <div className="relative group grid [grid-template-areas:stack] overflow-hidden rounded-full">
    <Link to="#" className="absolute inset-0 z-10">
      <span className="sr-only">View {name}</span>
    </Link>
    <img
      src={image}
      alt={`${name} Image`}
      width={100}
      height={100}
      className="[grid-area:stack] object-cover w-full aspect-square"
    />
    <div className="flex-1 [grid-area:stack] bg-black/70 group-hover:opacity-90 transition-opacity text-white p-4 justify-end flex flex-col gap-2">
      <h3 className="font-semibold text-base tracking-tight text-center">
        {name}
      </h3>
    </div>
  </div>
);

const Categories = () => {
  return (
    <div className="w-full">
      <section className="w-full pt-8 lg:pt-10">
        <div className="container flex items-center justify-between px-4 md:px-6">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
            Categories
          </h2>
          <Link
            to="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            View More
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <section className="w-full pt-12">
        <div className="container grid grid-cols-2 gap-4 px-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5 lg:gap-8">
          {categories.map((category) => (
            <CategoryItem
              key={category.name}
              name={category.name}
              image={category.image}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Categories;
