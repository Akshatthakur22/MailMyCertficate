'use client';

import type { ComponentProps } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';
import type { GitHubRepoClickSource } from '@/lib/analytics/types';

type TrackGitHubLinkProps = ComponentProps<typeof Link> & {
  source: GitHubRepoClickSource;
};

/**
 * Link to the GitHub repo that records which placement was clicked.
 * Usable from server components (e.g. Navbar) since it is a client leaf.
 */
export function TrackGitHubLink({ source, onClick, ...props }: TrackGitHubLinkProps) {
  return (
    <Link
      rel="noopener noreferrer"
      {...props}
      onClick={(e) => {
        trackEvent({ event: 'github_repo_clicked', source });
        onClick?.(e);
      }}
    />
  );
}
