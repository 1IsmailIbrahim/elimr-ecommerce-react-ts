import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ErrorHandler = () => {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : 500;

  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">Error {status}</p>
      <h1 className="mt-4 font-display text-4xl font-normal md:text-5xl">Something went wrong.</h1>
      <p className="mt-4 max-w-md text-muted-foreground">Try refreshing the page. If it keeps happening, come back in a little while.</p>
      <div className="mt-8 flex gap-3">
        <Button onClick={() => window.location.reload()}>Refresh</Button>
        <Button asChild variant="outline">
          <Link to="/" reloadDocument>
            Go home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ErrorHandler;
