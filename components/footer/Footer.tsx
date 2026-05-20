import { useTranslations } from "next-intl";


export default function Footer() {
  const t = useTranslations("Footer");


  return (
    <footer className="footer">
        <p>{t('title')}</p>
    </footer>
  );
}