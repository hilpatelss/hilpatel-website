import React, { useEffect } from 'react';
import portfolioData from '../data/portfolioData';
import { SocialHeader } from '../components/social/SocialHeader';
import { ProfileCard } from '../components/social/ProfileCard';
import { SocialLinksGrid } from '../components/social/SocialLinksGrid';
import { SocialFooter } from '../components/social/SocialFooter';

/**
 * Dedicated /social/ personal digital identity page driven by `portfolioData.socialProfile`.
 */
export function SocialPage({ onNavigate }) {
  const socialProfile = portfolioData?.socialProfile || {};
  const seoTitle =
    socialProfile?.seo?.title ||
    `${socialProfile?.name || 'Hil Patel'} — Social Profile`;
  const seoDescription = socialProfile?.seo?.description || socialProfile?.description || '';

  useEffect(() => {
    document.title = seoTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content');
    if (metaDesc && seoDescription) {
      metaDesc.setAttribute('content', seoDescription);
    }

    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, [seoTitle, seoDescription]);

  return (
    <div className="social-page">
      <div className="social-bg-shapes" aria-hidden="true">
        <span className="social-orb social-orb-one" />
        <span className="social-orb social-orb-two" />
      </div>

      <SocialHeader
        name={socialProfile.name}
        initials={socialProfile.initials}
        onNavigateHome={onNavigate}
      />

      <main className="social-main">
        <ProfileCard profile={socialProfile} />
        <SocialLinksGrid links={socialProfile.socialLinks} />
      </main>

      <SocialFooter footer={socialProfile.footer} />
    </div>
  );
}
