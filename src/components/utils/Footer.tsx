import { Facebook, Linkedin, Phone, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className=" bg-slate-200 dark:border-t dark:bg-background dark:text-white text-muted-foreground py-8 md:py-12">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-6 w-6" />
          <span className="text-lg font-bold">Elimr</span>
        </div>
        <nav className="flex items-center gap-4">
          <Link to="#" className="text-sm hover:underline">
            Home
          </Link>
          <Link to="/products" className="text-sm hover:underline">
            Products
          </Link>
          <Link to="#" className="text-sm hover:underline">
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Facebook className="h-5 w-5" />
          <Linkedin className="h-5 w-5" />
          <Phone className="h-5 w-5" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
