import { useState, useEffect } from 'react';
import { GitBranch, Star, ExternalLink, FolderGit2 } from 'lucide-react';
import { type Language, translations } from '../data/translations';
import { SpotlightCard } from './MotionPrimitives';

interface UserProfile {
  public_repos: number;
  followers: number;
}

interface Repo {
  stargazers_count: number;
}

interface GitHubActivityProps {
  username?: string;
  lang: Language;
}

export function GitHubActivity({ username = 'alehinarejos', lang }: GitHubActivityProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [starsCount, setStarsCount] = useState<number>(6);
  const t = translations[lang];

  useEffect(() => {
    let isMounted = true;

    async function fetchGitHubData() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, {
            headers: { Accept: 'application/vnd.github.v3+json' },
          }),
          fetch(`https://api.github.com/users/${username}/repos?per_page=30`, {
            headers: { Accept: 'application/vnd.github.v3+json' },
          }),
        ]);

        if (profileRes.ok && isMounted) {
          const profileData = await profileRes.json();
          setProfile({
            public_repos: profileData.public_repos || 8,
            followers: profileData.followers || 0,
          });
        }

        if (reposRes.ok && isMounted) {
          const reposData: Repo[] = await reposRes.json();
          if (Array.isArray(reposData)) {
            const sum = reposData.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
            if (sum > 0) setStarsCount(sum);
          }
        }
      } catch {
        // Silent fallback when offline or rate-limited
      }
    }

    fetchGitHubData();
    return () => {
      isMounted = false;
    };
  }, [username]);

  const publicReposCount = profile?.public_repos || 8;

  const langBreakdown = [
    { name: 'TypeScript', pct: 58, color: '#3178c6' },
    { name: 'JavaScript', pct: 20, color: '#f7df1e' },
    { name: 'Swift', pct: 12, color: '#f05138' },
    { name: 'PHP / SQL', pct: 10, color: '#8b5cf6' },
  ];

  return (
    <SpotlightCard className="github-telemetry-strip">
      <div className="github-strip-top">
        <div className="github-strip-left">
          <div className="github-strip-icon">
            <GitBranch size={16} />
          </div>
          <div>
            <div className="github-strip-title-row">
              <h3 className="github-strip-title">{t.githubTitle}</h3>
              <span className="github-live-pill">
                <span className="live-status-pip" />
                {lang === 'en' ? 'LIVE TELEMETRY' : 'API EN TIEMPO REAL'}
              </span>
            </div>
            <p className="github-strip-subtitle">{t.githubSubtitle}</p>
          </div>
        </div>

        <div className="github-strip-metrics">
          <div className="github-mini-stat">
            <span className="github-mini-val">{publicReposCount}+</span>
            <span className="github-mini-lbl">{t.githubPublicRepos}</span>
          </div>
          <div className="github-mini-divider" />
          <div className="github-mini-stat">
            <span className="github-mini-val">
              <Star size={13} style={{ color: '#fbbf24', fill: '#fbbf24' }} />
              {starsCount}
            </span>
            <span className="github-mini-lbl">{t.githubStars}</span>
          </div>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="github-profile-link-btn"
          >
            <FolderGit2 size={14} />
            <span>@{username}</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* Multi-language codebase bar */}
      <div className="github-lang-bar-wrap">
        <div className="github-lang-progress" aria-hidden="true">
          {langBreakdown.map((item) => (
            <span
              key={item.name}
              style={{ width: `${item.pct}%`, backgroundColor: item.color }}
              className="github-lang-segment"
            />
          ))}
        </div>
        <div className="github-lang-legend">
          {langBreakdown.map((item) => (
            <span key={item.name} className="github-lang-item">
              <span className="lang-color-circle" style={{ backgroundColor: item.color }} />
              <span>{item.name}</span>
              <span className="github-lang-pct">{item.pct}%</span>
            </span>
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
}
