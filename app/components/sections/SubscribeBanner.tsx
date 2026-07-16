import Link from "next/link";
import Container from "@/app/components/ui/Container";
import SectionHeading from "@/app/components/ui/SectionHeading";

export default function SubscribeBanner() {
  return (
    <section className="w-full bg-white">
      <Container className="py-16 lg:py-24">
        <div className="flex flex-col items-start gap-8 rounded-2xl bg-white px-8 py-10 shadow-[0_20px_60px_-20px_rgba(11,19,42,0.15)] sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <SectionHeading
            title={
              <>
                Subscribe Now for
                <br />
                Get Special Features!
              </>
            }
            subtitle="Let's subscribe with us and find the fun."
          />

          <Link
            href="#"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#F53838] px-8 py-4 text-sm font-semibold text-white shadow-[0_15px_30px_rgba(245,56,56,0.35)] transition-colors duration-200 hover:bg-[#e22d2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F53838]/40 focus-visible:ring-offset-2"
          >
            Subscribe Now
          </Link>
        </div>
      </Container>
    </section>
  );
}
