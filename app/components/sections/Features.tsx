import Image from "next/image";
import Container from "@/app/components/ui/Container";
import SectionHeading from "@/app/components/ui/SectionHeading";

const CHECKLIST = [
  "Powerfull online protection.",
  "Internet without borders.",
  "Supercharged VPN.",
  "No specific time limits.",
];

export default function Features() {
  return (
    <section id="features" className="w-full bg-white">
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-8 lg:py-24">
        <div className="flex flex-col items-center gap-6 sm:gap-8 lg:items-start lg:gap-8 lg:order-last">
          <SectionHeading
            titleClassName="max-w-[430px]"
            alignClassName="items-center text-center lg:items-start lg:text-left"
            title={
              <>
                We Provide Many
                <br />
                Features You Can Use
              </>
            }
            subtitle="You can explore the features that we provide with fun and have their own functions each feature."
          />

          <ul className="flex flex-col gap-3 sm:gap-4">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex items-center gap-3 sm:gap-4">
                <Image
                  src="/assets/bx_bxs-check-circle.png"
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 shrink-0"
                />
                <span className="text-base font-medium text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-127.25">
          <Image
            src="/assets/Illustration 2.png"
            alt="Illustration of a person enjoying LaslesVPN features"
            width={509}
            height={415}
            className="h-auto w-full"
          />
        </div>
      </Container>
    </section>
  );
}
