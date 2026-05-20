"use client";
import { Menu } from "@boxicons/react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { type NavLink } from "./Links";
import { useState } from "react";

type Props = {
  links: readonly NavLink[];
};

export default function MobileLinks({ links }: Props) {
  const t = useTranslations("Navbar");
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  function handleClick() {
    setIsOpen(!isOpen);
  }

  return (
    <div className="nav-links-mobile lg:hidden">
      <Menu onClick={handleClick} className="relative z-100" />
      <div onClick={handleClick}
        className={`fixed h-screen w-screen bg-gray-dark/80 shadow ${isOpen ? "left-0" : "left-full"}  top-0` }
      ></div>
      <ul
        className={`bg-gray-lighter fixed top-0 flex h-full w-full flex-col justify-center ${isOpen ? "left-[50%]" : "left-[105%]"} transition-position rounded-4xl duration-300 shadow-md shadow-green-main`}
      >
        {links.map(({ id, href, label }) => (
          <li className="m-5" key={id}>
            <Link className={`link p-5 ${pathname === href ? "active" : "" }`} onClick={handleClick} href={href}>
              {t(label)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
