import { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { legalContent } from '@/config/legal';
import { LegalPage } from '@/components/shared/legal-page';

export const metadata: Metadata = {
  title: `Cookie Policy - ${siteConfig.name}`,
  description:
    'Cookie Policy - Learn how we use cookies and similar technologies.',
};

export default function CookiesPage() {
  const {
    title,
    highlightedText,
    description,
    lastUpdated,
    content,
    contactEmail,
    contactLabel,
  } = legalContent.cookies;

  return (
    <LegalPage
      title={title}
      highlightedText={highlightedText}
      description={description}
      lastUpdated={lastUpdated}
      content={content}
      contactEmail={contactEmail}
      contactLabel={contactLabel}
    />
  );
}
