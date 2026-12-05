import { Link } from "react-router-dom";
import { Github, Linkedin } from "lucide-react";
import Logo from "./Logo";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All products", to: "/products" },
      { label: "Categories", to: "/categories" },
      { label: "Brands", to: "/brands" },
      { label: "On sale", to: "/products?sort=-sold" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", to: "/login" },
      { label: "Create account", to: "/register" },
      { label: "Orders", to: "/profile/order-history" },
      { label: "Wishlist", to: "/profile/wishlist" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="mt-24 border-t bg-card">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            A small, considered catalog of tech, home and everyday goods. Built with React, TypeScript, Redux Toolkit Query and Tailwind.
          </p>
          <div className="mt-6 flex gap-2">
            <a
              href="https://github.com/1IsmailIbrahim/elimr-ecommerce-react-ts"
              target="_blank"
              rel="noreferrer"
              aria-label="Source on GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-md border text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com/in/ismail-ibrahim-i11"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-md border text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="eyebrow">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-foreground/80 transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="container flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Elimr. A portfolio project by Ismail Ibrahim.</p>
          <p>Product images courtesy of DummyJSON.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
