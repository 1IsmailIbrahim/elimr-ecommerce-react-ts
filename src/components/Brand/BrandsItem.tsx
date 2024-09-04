import { Link } from "react-router-dom";

const BrandsItem = ({ image, _id }: { image: string; _id: string }) => {
  return (
    <div>
      <div className="relative group grid overflow-hidden">
        <Link to={`/brand/${_id}`} className="absolute inset-0 z-10">
          <span className="sr-only">View brand</span>
        </Link>
        <img src={image} alt="Brand" className="object-contain w-full h-32" />
      </div>
    </div>
  );
};

export default BrandsItem;
