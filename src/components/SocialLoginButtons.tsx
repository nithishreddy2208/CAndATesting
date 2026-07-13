import { getSocialVisibility } from '../config/regionConfig';
import { useRegion } from '../i18n';
import './SocialLoginButtons.scss';

interface SocialLoginButtonsProps {
  onSocialClick?: (provider: string) => void;
}

const SOCIAL_PROVIDERS = [
  {
    id: 'facebook',
    label: 'Facebook',
    envKey: 'showFacebook' as const,
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
        <path
          fill="#1877F2"
          d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 4.99 3.66 9.13 8.44 9.93v-7.02H7.9v-2.91h2.54V9.83c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.45 2.91h-2.33V22c4.78-.8 8.44-4.94 8.44-9.94z"
        />
      </svg>
    ),
  },
  {
    id: 'apple',
    label: 'Apple',
    envKey: 'showApple' as const,
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
        <path
          fill="#000000"
          d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.52-3.23 0-1.44.64-2.2.52-3.06-.4C3.79 16.17 4.36 9.96 8.7 9.72c1.25.07 2.12.72 2.86.76.98-.2 1.92-.78 2.98-.7 1.27.1 2.22.6 2.84 1.53-2.6 1.56-1.98 4.98.33 5.93-.47 1.24-.7 1.72-1.66 3.04zM12.03 9.64C11.88 7.68 13.47 6.06 15.3 5.9c.27 2.25-2.04 3.94-3.27 3.74z"
        />
      </svg>
    ),
  },
  {
    id: 'google',
    label: 'Google',
    envKey: 'showGoogle' as const,
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    envKey: 'showInstagram' as const,
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
        <defs>
          <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#fdf497" />
            <stop offset="5%" stopColor="#fdf497" />
            <stop offset="45%" stopColor="#fd5949" />
            <stop offset="60%" stopColor="#d6249f" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <path
          fill="url(#ig-grad)"
          d="M12 2.16c2.67 0 2.99.01 4.04.06 2.71.12 3.96 1.4 4.09 4.09.04 1.05.06 1.37.06 4.04 0 2.67-.01 2.99-.06 4.04-.13 2.68-1.37 3.96-4.09 4.09-1.05.04-1.37.06-4.04.06-2.67 0-2.99-.01-4.04-.06-2.72-.13-3.96-1.41-4.09-4.09-.04-1.05-.06-1.37-.06-4.04 0-2.67.01-2.99.06-4.04C4.01 3.56 5.25 2.28 7.96 2.22 9.01 2.17 9.33 2.16 12 2.16zM12 0C9.28 0 8.94.01 7.88.06 4.18.23 2.07 2.31 1.9 6.01.86 7.06.85 7.4.85 10.12c0 2.72.01 3.06.06 4.12.17 3.7 2.25 5.79 5.95 5.95 1.05.05 1.39.06 4.12.06 2.72 0 3.06-.01 4.12-.06 3.69-.17 5.78-2.25 5.95-5.95.05-1.06.06-1.4.06-4.12 0-2.72-.01-3.06-.06-4.12C20.93 2.32 18.85.23 15.15.06 14.09.01 13.75 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-10.66a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"
        />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X',
    envKey: 'showX' as const,
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
        <path
          fill="#000000"
          d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
        />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    envKey: 'showTiktok' as const,
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
        <path
          fill="#000000"
          d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.8.1V9.01a6.27 6.27 0 0 0-.8-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.82a4.84 4.84 0 0 1-1-.13z"
        />
      </svg>
    ),
  },
];

export function SocialLoginButtons({ onSocialClick }: SocialLoginButtonsProps) {
  const { region } = useRegion();
  const visibility = getSocialVisibility(region.code);
  const visibleProviders = SOCIAL_PROVIDERS.filter((p) => visibility[p.envKey]);

  if (visibleProviders.length === 0) return null;

  return (
    <div className="social-login-buttons">
      {visibleProviders.map((provider) => (
        <button
          key={provider.id}
          type="button"
          className="social-login-btn"
          aria-label={provider.label}
          data-testid={`social-${provider.id}`}
          onClick={() => onSocialClick?.(provider.id)}
        >
          <span className="social-login-btn__icon" aria-hidden="true">
            {provider.icon}
          </span>
        </button>
      ))}
    </div>
  );
}
