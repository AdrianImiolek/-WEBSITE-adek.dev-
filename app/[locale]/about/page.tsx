import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

// ✅ Server-side translations for metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AboutPage" });

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    openGraph: {
      title: t("meta.title"),
      description: t("meta.description"),
      url: `https://adek.dev/${locale}/about`,
      siteName: "Adek.dev - Frontend Developer",
      locale: locale,
      type: "website",
      // ✅ No image needed here — picked up automatically
    },
  };
}

// ✅ Client-side translations for the page content
export default function AboutPage() {
  const t = useTranslations("AboutPage");

  return (
    <main>
      <h1>{t("title")}</h1>
    </main>
  );
}
