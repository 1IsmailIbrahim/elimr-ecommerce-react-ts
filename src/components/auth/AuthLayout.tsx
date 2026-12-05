import { ReactNode } from "react";
import boutique from "@/images/boutique.webp";

interface AuthLayoutProps {
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
}

const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => (
  <div className="container py-10 md:py-16">
    <div className="mx-auto grid max-w-5xl overflow-hidden rounded-xl border bg-card lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img src={boutique} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <blockquote className="absolute inset-x-0 bottom-0 p-10 text-white">
          <p className="font-display text-2xl leading-snug">“Buy less, choose well, make it last.”</p>
          <footer className="mt-3 text-sm text-white/70">Vivienne Westwood</footer>
        </blockquote>
      </div>
      <div className="px-6 py-10 sm:px-12 sm:py-14">
        <h1 className="font-display text-3xl font-normal tracking-tight md:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
    </div>
  </div>
);

export default AuthLayout;
