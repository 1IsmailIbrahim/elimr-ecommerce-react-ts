import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const CategoryCard = ({ name, image, _id }: { name: string; image: string; _id: string }) => (
  <Link to={`/category/${_id}`} className="group flex flex-col">
    <div className="aspect-square overflow-hidden rounded-lg bg-secondary/70">
      {image ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          className="h-full w-full object-contain p-6 mix-blend-multiply transition-transform duration-500 group-hover:scale-105 dark:mix-blend-normal"
        />
      ) : (
        <div className="flex h-full items-center justify-center font-display text-4xl text-muted-foreground">{name[0]}</div>
      )}
    </div>
    <div className="mt-3 flex items-start justify-between gap-2">
      <span className="text-sm font-semibold leading-snug">{name}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform lg:hidden xl:block group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
    </div>
  </Link>
);

export default CategoryCard;
