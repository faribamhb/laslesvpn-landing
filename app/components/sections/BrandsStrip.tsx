import Image from "next/image";
import Container from "@/app/components/ui/Container";

const STATS = [
  { icon: "/assets/Icon/user.png", value: "90+", label: "Users" },
  { icon: "/assets/Icon/location.png", value: "30+", label: "Locations" },
  { icon: "/assets/Icon/Server.png", value: "50+", label: "Servers" },
];

export default function BrandsStrip() {
  return (
    <section className="w-full bg-white">
      <Container className="py-16 lg:py-24">
        <div className="flex flex-col items-center gap-10 rounded-[32px] bg-white px-8 py-10 shadow-[0_20px_60px_-20px_rgba(11,19,42,0.15)] sm:flex-row sm:justify-around sm:gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4">
              <Image
                src={stat.icon}
                alt=""
                width={55}
                height={55}
                className="h-12 w-12 sm:h-14 sm:w-14"
              />
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold text-ink sm:text-3xl">
                  {stat.value}
                </span>
                <span className="text-sm text-body">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
