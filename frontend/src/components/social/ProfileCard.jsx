import React, { useState } from 'react';
import { MapPin } from 'lucide-react';

/**
 * Glassmorphic centered profile card for the /social/ page.
 */
export function ProfileCard({ profile }) {
  const [imgError, setImgError] = useState(false);

  const name = profile?.name || 'Hil Patel';
  const initials = profile?.initials || 'HP';
  const tagline = profile?.tagline || '';
  const description = profile?.description || '';
  const location = profile?.location || '';
  const image = profile?.image || '';
  const showAvailability = Boolean(profile?.availability);
  const availabilityLabel = profile?.availabilityLabel || 'Open to opportunities';
  const hasPhoto = Boolean(image && !imgError);

  return (
    <section className="social-profile-card" aria-labelledby="social-profile-name">
      <div className="social-avatar-ring">
        {hasPhoto ? (
          <img
            src={image}
            alt={name}
            width={148}
            height={148}
            className="social-avatar-img"
            loading="eager"
            decoding="async"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="social-avatar-fallback" aria-label={name}>
            <span>{initials}</span>
          </div>
        )}
      </div>

      <h1 id="social-profile-name" className="social-profile-name">
        {name}
      </h1>

      {tagline && <p className="social-profile-tagline">{tagline}</p>}

      {description && <p className="social-profile-bio">{description}</p>}

      {(location || showAvailability) && (
        <div className="social-profile-meta">
          {location && (
            <span className="social-meta-pill">
              <MapPin size={14} aria-hidden="true" />
              <span>{location}</span>
            </span>
          )}
          {showAvailability && (
            <span className="social-meta-pill social-availability-pill">
              <span className="social-status-dot" aria-hidden="true" />
              <span>{availabilityLabel}</span>
            </span>
          )}
        </div>
      )}
    </section>
  );
}
