import {useTranslations} from 'next-intl';

export default function PortfolioPage() {
  const t = useTranslations('PortfolioPage');
  return <h1>{t('title')}</h1>;
}