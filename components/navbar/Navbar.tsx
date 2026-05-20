import Links from "./Links";
import LocaleSwitcher from "./LocaleSwitcher";
import { Link } from "@/i18n/navigation";

export default function Navbar() {
  return (
    <nav className="text-nav sticky top-0 bg-gray-light shadow-md shadow-green-main">
      <div className="flex items-center justify-between wrapper">
        <div className="flex items-center justify-between">
          <Link className="link p-4" href="/">
            adek.dev
          </Link>
          <LocaleSwitcher />
        </div>

        <Links />
      </div>
    </nav>
  );
}
