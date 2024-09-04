import { Link } from "react-router-dom";

const CategoryCard = ({
  name,
  image,
  _id,
}: {
  name: string;
  image: string;
  _id: string;
}) => {
  // Split the name into words
  const words = name.split(" ");

  // Determine which name to display
  const displayName = words.length > 1 ? words[0] : name;

  return (
    <div className="relative group grid [grid-template-areas:stack] overflow-hidden rounded-full">
      <Link to={`/category/${_id}`} className="absolute inset-0 z-10">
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
          {displayName}
        </h3>
      </div>
    </div>
  );
};

export default CategoryCard;
