import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="hero-background dot-grid flex min-h-[80vh] items-center pt-28">
      <div className="container-premium text-center">
        <span className="section-eyebrow mx-auto">Error 404</span>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          This page <span className="text-brand-gradient">could not be found.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[var(--text-secondary)]">
          The link may be broken or the page may have moved. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-brand">
            Back to Home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/services" className="btn-outline-brand">Explore Services</Link>
          <Link href="/contact" className="btn-outline-brand">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
