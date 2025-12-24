import { PageHero } from '@/components/shared/page-hero';
import { Markdown } from '@/components/shared/markdown';
import { siteConfig } from '@/config/site';

interface LegalPageProps {
  title: string;
  highlightedText: string;
  description: string;
  lastUpdated: string;
  content: string;
  contactEmail?: string;
  contactLabel?: string;
}

export function LegalPage({
  title,
  highlightedText,
  description,
  lastUpdated,
  content,
  contactEmail = siteConfig.contact?.email || 'legal@example.com',
  contactLabel = 'Questions?',
}: LegalPageProps) {
  return (
    <div className="flex flex-col bg-white dark:bg-neutral-950">
      <PageHero
        title={title}
        highlightedText={highlightedText}
        description={description}
      />

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="mb-8 text-sm text-neutral-500 dark:text-neutral-400">
            Last updated: {lastUpdated}
          </p>

          <Markdown content={content} />

          <div className="mt-12 rounded-lg border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
            <h3 className="font-semibold text-neutral-900 dark:text-white">
              {contactLabel}
            </h3>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">
              If you have any questions, please contact us at{' '}
              <a
                href={`mailto:${contactEmail}`}
                className="text-[#2C6DFF] hover:underline"
              >
                {contactEmail}
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
