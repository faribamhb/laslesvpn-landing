import Image from "next/image";
import Link from "next/link";
import Container from "@/app/components/ui/Container";

const SOCIAL_LINKS = [
  { label: "Facebook", icon: "/assets/Socmed/Facebook.png" },
  { label: "Instagram", icon: "/assets/Socmed/Instagram.png" },
  { label: "Twitter", icon: "/assets/Socmed/Twitter.png" },
];

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: ["Download", "Pricing", "Locations", "Server", "Countries", "Blog"],
  },
  {
    title: "Engage",
    links: [
      "LaslesVPN?",
      "FAQ",
      "Tutorials",
      "About Us",
      "Privacy Policy",
      "Terms of Service",
    ],
  },
  {
    title: "Earn Money",
    links: ["Affiliate", "Become Partner"],
  },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <span className="text-sm font-bold text-ink">{title}</span>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link}>
            <Link
              href="#"
              className="text-sm text-body transition-colors hover:text-primary"
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-gray-50">
      <Container className="py-16 lg:py-24">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="flex flex-col items-start gap-4">
            <Image
              src="/assets/Logo.png"
              alt="LaslesVPN"
              width={149}
              height={37}
              className="h-8 w-auto sm:h-9"
            />
            <Image
              src="/assets/Supercharged VPN.png"
              alt="Supercharged VPN"
              width={121}
              height={14}
              className="h-auto"
            />
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <Link
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                >
                  <Image
                    src={social.icon}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
            {FOOTER_COLUMNS.map((column) => (
              <FooterColumn
                key={column.title}
                title={column.title}
                links={column.links}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-black/10 pt-6">
          <p className="text-xs text-body">© 2020 LaslesVPN</p>
        </div>
      </Container>
    </footer>
  );
}
