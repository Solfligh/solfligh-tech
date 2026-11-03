import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/app/components/Container";
import PageHeader from "@/app/components/PageHeader";
import { TEAM } from "@/app/lib/team";

export const metadata: Metadata = {
  title: "Team",
  description: "The people who work at SOLFLIGH TECH.",
  alternates: { canonical: "/team" },
};

/**
 * Lists only real staff from app/lib/team.ts: name, role and photo. No
 * invented bios, headcount or credentials (Brand Guidelines §3).
 */
export default function TeamPage() {
  return (
    <Container className="py-14 md:py-20">
      <PageHeader
        badge="Team • Company"
        title="The people behind SOLFLIGH TECH"
        subtitle="The staff who build and run what we ship."
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((m) => (
          <div key={m.slug} className="card-premium overflow-hidden">
            <Image
              src={m.photo}
              alt={m.photoAlt}
              width={640}
              height={800}
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="p-6">
              <div className="text-base font-bold text-slate-950">{m.name}</div>
              <div className="mt-1 text-sm font-semibold text-sky-700">{m.role}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 card-premium p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-base font-bold text-slate-950">Work with us</div>
            <div className="mt-2 max-w-2xl text-sm font-semibold text-slate-800">
              See whether there is a role open, or get in touch.
            </div>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link
              href="/careers"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-slate-100 no-underline"
            >
              Careers
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-sky-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-500 no-underline"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
