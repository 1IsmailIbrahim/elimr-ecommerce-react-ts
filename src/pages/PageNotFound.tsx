import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/components/utils/Logo";

const PageNotFound = () => (
  <div className="flex min-h-dvh flex-col">
    <header className="container flex h-16 items-center">
      <Logo />
    </header>
    <main className="container flex flex-1 flex-col items-center justify-center pb-24 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-display text-5xl font-normal tracking-tight md:text-6xl">This page wandered off.</h1>
      <p className="mt-4 max-w-md text-muted-foreground">The link may be broken, or the page may have been moved. Let's get you back to something useful.</p>
      <div className="mt-8 flex gap-3">
        <Button asChild>
          <Link to="/">Go home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/products">Browse the shop</Link>
        </Button>
      </div>
    </main>
  </div>
);

export default PageNotFound;
