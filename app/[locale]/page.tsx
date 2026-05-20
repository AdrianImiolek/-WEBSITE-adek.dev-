import { useTranslations } from "next-intl";

export default function WelcomePage() {
  const t = useTranslations("WelcomePage");
  return <h1>{t("title")}</h1>;
}
