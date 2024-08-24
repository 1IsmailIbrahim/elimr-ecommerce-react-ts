import { ChevronRightIcon } from "lucide-react";
import { Link } from "react-router-dom";

const SubTitle = ({
  title,
  btn,
  link = "products",
}: {
  title: string;
  btn?: string;
  link?: string;
}) => {
  return (
    <div className="flex items-center justify-between py-8 lg:py-10">
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
        {title}
      </h2>
      {btn && (
        <Link
          to={link}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          {btn}
          <ChevronRightIcon className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
};

export default SubTitle;
