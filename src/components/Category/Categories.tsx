import SubTitle from "../utils/SubTitle";
import CategoryCard from "./CategoryCard";

const categories = [
  { name: "Sports", image: "/src/assets/about-1.jpeg" },
  { name: "Electronics", image: "/src/assets/about-2.jpeg" },
  { name: "Clothing", image: "/src/assets/about-3.jpeg" },
  { name: "Furniture", image: "/src/assets/application-1.png" },
  { name: "Beauty", image: "/src/assets/about-3.jpeg" },
];

const Categories = () => {
  return (
    <div className="w-full">
      <section className="w-full pt-8 lg:pt-10">
        <SubTitle title="Category" btn="View More" />
      </section>
      <section className="w-full pt-12">
        <div className="grid grid-cols-2 gap-4 px-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5 lg:gap-8">
          {categories.map((category) => (
            <CategoryCard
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
