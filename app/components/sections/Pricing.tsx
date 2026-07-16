import Image from "next/image";
import Container from "@/app/components/ui/Container";
import SectionHeading from "@/app/components/ui/SectionHeading";
import Button from "@/app/components/ui/Button";

type Plan = {
  key: string;
  illustration: string;
  name: string;
  price: string;
  priceSize: { width: number; height: number };
  checklist: string;
  checklistAlt: string;
  checklistHeight: number;
  highlighted: boolean;
};

const PLANS: Plan[] = [
  {
    key: "free",
    illustration: "/assets/Illustration/Free.png",
    name: "Free Plan",
    price: "/assets/Free.png",
    priceSize: { width: 52, height: 18 },
    checklist: "/assets/Group 1254.png",
    checklistAlt:
      "Unlimited Bandwitch, Encrypted Connection, No Traffic Logs, Works on All Devices",
    checklistHeight: 150,
    highlighted: false,
  },
  {
    key: "standard",
    illustration: "/assets/Illustration/Standard.png",
    name: "Standard Plan",
    price: "/assets/$9/mo.png",
    priceSize: { width: 90, height: 23 },
    checklist: "/assets/Group 1253.png",
    checklistAlt:
      "Unlimited Bandwitch, Encrypted Connection, Yes Traffic Logs, Works on All Devices, Connect Anywhere",
    checklistHeight: 190,
    highlighted: false,
  },
  {
    key: "premium",
    illustration: "/assets/Illustration/Premium.png",
    name: "Premium Plan",
    price: "/assets/$12/mo.png",
    priceSize: { width: 102, height: 23 },
    checklist: "/assets/Group 1252.png",
    checklistAlt:
      "Unlimited Bandwitch, Encrypted Connection, Yes Traffic Logs, Works on All Devices, Connect Anywhere, Get New Features",
    checklistHeight: 230,
    highlighted: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full bg-white">
      <Container className="flex flex-col items-center gap-14 py-16 lg:py-24">
        <SectionHeading
          align="center"
          title="Choose Your Plan"
          subtitle="Let's choose the package that is best for you and explore it happily and cheerfully."
        />

        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.key}
              className={`mx-auto flex w-full max-w-[330px] min-h-[760px] flex-col items-center rounded-[24px] border bg-white px-[30px] py-10 ${
                plan.highlighted
                  ? "border-primary shadow-[0_20px_40px_-20px_rgba(245,56,56,0.35)]"
                  : "border-black/10"
              }`}
            >
              <Image
                src={plan.illustration}
                alt=""
                width={146}
                height={166}
                className="h-auto w-[146px]"
              />

              <span className="mt-6 text-sm font-bold leading-none text-ink">
                {plan.name}
              </span>

              <Image
                src={plan.checklist}
                alt={plan.checklistAlt}
                width={191}
                height={plan.checklistHeight}
                className="mt-4 h-auto w-[191px]"
              />

              <Image
                src={plan.price}
                alt={plan.name.replace(" Plan", " plan price")}
                width={plan.priceSize.width}
                height={plan.priceSize.height}
                className="mt-auto h-auto"
              />

              <Button
                href="#get-started"
                variant={plan.highlighted ? "primary" : "outline"}
                className="mt-10 w-[178px] justify-center"
              >
                Select
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
