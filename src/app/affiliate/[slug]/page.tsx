import { redirect, notFound } from 'next/navigation';
import { getAffiliateUrl } from '@/sanity/content';
import { FALLBACK_AFFILIATE_LINKS } from '@/sanity/affiliateFallback';
import { isSafeAffiliateUrl } from '@/lib/contact';

export default async function AffiliateRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const target = (await getAffiliateUrl(slug)) ?? FALLBACK_AFFILIATE_LINKS[slug];
  if (target && isSafeAffiliateUrl(target)) {
    redirect(target);
  }
  notFound();
}
