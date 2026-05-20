import {useTranslations} from 'next-intl';

export default function ServicesPage() {
  const t = useTranslations('ServicesPage');
  return <h1>{t('title')}</h1>;
}