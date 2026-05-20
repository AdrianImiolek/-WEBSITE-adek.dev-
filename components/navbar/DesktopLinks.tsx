"use client";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { type NavLink } from "./Links";

type Props = {
  links: readonly NavLink[];
};

export default function DesktopLinks({ links }: Props) {
  const t = useTranslations("Navbar");
  const pathname = usePathname();
  
  return (
    <div className="nav-links-pc hidden lg:flex">
      <ul className="flex">
        {links.map(({ id, href, label }) => (
          <li className="mr-4 ml-4" key={id}>
            <Link className={`link p-4 ${pathname === href ? "active" : "" }`} href={href}>
              {t(label)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
