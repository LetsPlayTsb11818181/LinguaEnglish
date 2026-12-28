import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { hasOriginalLogo } from "@/lib/brand";

export const metadata: Metadata = { title: "Page not found | LINGUA" };

export default function NotFound() {
  return (
    <main className="lit-closing flex min-h-svh flex-col items-center justify-center px-6 py-16 text-center">
      <div className="w-[min(30rem,112vw)]">
        <BrandLogo original={hasOriginalLogo()} priority sizes="(min-width: 30rem) 30rem, 112vw" />
      </div>
      <h1 className="caps-title mt-2">THIS PAGE DOES NOT EXIST</h1>
      <p className="lead mt-5">The lesson starts on the home page.</p>
      <Link href="/" className="light-button mt-9 px-9">
        Go to the lesson
      </Link>
    </main>
  );
}
