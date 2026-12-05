import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface SubTitleProps {
  title: string;
  eyebrow?: string;
  btn?: string;
  link?: string;
}

const SubTitle = ({ title, eyebrow, btn, link = "/products" }: SubTitleProps) => {
  return (
    <div className="mb-8 flex items-end justify-between gap-6 md:mb-10">
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="font-display text-[28px] font-normal leading-tight tracking-tight md:text-4xl">{title}</h2>
      </div>
      {btn && (
        <Link
          to={link}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
        >
          {btn}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
};

export default SubTitle;
