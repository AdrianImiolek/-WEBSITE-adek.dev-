"use client";
//needs use client cause pathname is a hook
import { Link, usePathname } from "@/i18n/navigation";
import { Translate } from "@boxicons/react";
import { Fragment } from "react";
import { useLocale } from "next-intl";

export default function LocaleSwitcher() {
  // gets current path without locale
  const pathname = usePathname();
  const currentLocale = useLocale();


  const links = [
    {
      id: 1,
      href: pathname,
      locale: "en-UK",
      label: "EN",
    },
    {
      id: 2,
      href: pathname,
      locale: "pl-PL",
      label: "PL",
    },
  ];
    console.log(currentLocale)
  return (

    <div className="flex items-center">
      <Translate className="" />
      {links.map(({ id, href, locale, label }, index) => (
        <Fragment key={id}>
          <Link className={`link p-4 ${currentLocale === locale ? "active" : "" }`} key={id} href={href} locale={locale}>
            {label}
          </Link>
          {index < links.length - 1 && <span>/</span>}
        </Fragment>
      ))}
    </div>
  );
}

