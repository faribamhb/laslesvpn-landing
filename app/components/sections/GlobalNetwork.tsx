import Image from "next/image";
import Container from "@/app/components/ui/Container";
import SectionHeading from "@/app/components/ui/SectionHeading";

export default function GlobalNetwork() {
  return (
    <section className="w-full bg-white">
      <Container className="flex flex-col items-center gap-10 py-16 lg:py-24">
        <SectionHeading
          align="center"
          title={
            <span className="block max-w-[383px] mx-auto">
              Huge Global Network of Fast VPN
            </span>
          }
          subtitle={
            <span className="block max-w-[555px] mx-auto">
              See <strong className="font-semibold text-ink">LaslesVPN</strong>{" "}
              everywhere to make it easier for you when you move locations.
            </span>
          }
        />

        <Image
          src="/assets/Huge Global.png"
          alt="World map showing LaslesVPN's global server locations"
          width={1060}
          height={538}
          className="h-auto w-full max-w-[1060px]"
        />

        <div className="flex w-full max-w-4xl items-center justify-center">
          <Image
            src="/assets/Sponsored.png"
            alt="Works with Netflix, Reddit, Amazon, Discord, and Spotify"
            width={1136}
            height={209}
            className="h-auto w-full max-w-3xl"
          />
        </div>
      </Container>
    </section>
  );
}
