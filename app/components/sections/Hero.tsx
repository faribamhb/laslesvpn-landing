import Image from "next/image";
import Link from "next/link";
import Container from "@/app/components/ui/Container";

export default function Hero() {
  return (
    <section className="w-full bg-white">
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-8 lg:py-24">
        <div className="flex flex-col items-center gap-8 text-center lg:items-start lg:text-left">
          <div className="flex max-w-[555px] flex-col gap-5">
            <h1
              className="
                max-w-[555px]
                font-medium
                text-[#0B132A]
                text-3xl
                sm:text-4xl
                md:text-[50px]
                md:leading-[70px]
              "
            >
              Want anything to be easy with{" "}
              <strong className="font-bold">LaslesVPN.</strong>
            </h1>

            <p
              className="
                max-w-[555px]
                text-sm
                leading-relaxed
                text-body
                sm:text-base
                md:leading-[30px]
              "
            >
              Provide a network for all your needs with ease and fun using{" "}
              <strong className="font-medium text-[#0B132A]">LaslesVPN</strong>{" "}
              discover interesting features from us.
            </p>
          </div>

          <Link
            href="#get-started"
            className="
              inline-flex
              w-full
              items-center
              justify-center
              rounded-xl
              bg-[#F53838]
              px-12
              py-4
              text-base
              font-semibold
              text-white
              shadow-[0_15px_30px_rgba(245,56,56,0.35)]
              transition-colors
              duration-200
              hover:bg-[#e22d2d]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#F53838]/40
              focus-visible:ring-offset-2
              sm:w-auto
            "
          >
            Get Started
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[612px]">
          <Image
            src="/assets/Illustration 1.png"
            alt="Person managing their network securely with LaslesVPN"
            width={612}
            height={383}
            priority
            className="h-auto w-full"
          />
        </div>
      </Container>
    </section>
  );
}
