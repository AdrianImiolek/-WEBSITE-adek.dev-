import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ComponentProps } from "react";
import MobileLinks from "./MobileLinks";
import DesktopLinks from "./DesktopLinks";

export type NavLink = {
  id: number;
  href: ComponentProps<typeof Link>["href"];
  label: string;
};

export default function Links() {
  const t = useTranslations("Navbar");
  const links = [
    { id: 1, href: "/about", label: "about" },
    { id: 2, href: "/services", label: "services" },
    { id: 3, href: "/portfolio", label: "portfolio" },
    { id: 4, href: "/blog", label: "blog" },
    { id: 5, href: "/contact", label: "contact" },
  ] as const;

  return (
    <>
      <MobileLinks links={links} />
      <DesktopLinks links={links} />
    </>
  );
}
