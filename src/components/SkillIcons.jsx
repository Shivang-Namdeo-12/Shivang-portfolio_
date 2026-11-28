import React from 'react';

export function SkillSymbol({ iconKey, color = '#fbbf24', className = 'w-6 h-6' }) {
  switch (iconKey) {
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="2" y="2" width="20" height="20" rx="4" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.6" />
          <path d="M10.5 10.5v5.2c0 1.4-.8 2.1-2 2.1-.8 0-1.4-.4-1.8-1" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.5 11.4c-.4-.7-1.1-1-1.9-1-1.1 0-1.9.6-1.9 1.6 0 1 .7 1.4 1.9 1.8 1.2.4 2 .8 2 2s-.9 1.9-2.2 1.9c-1.1 0-2-.5-2.5-1.3" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M6 12h10v3.2A4.8 4.8 0 0 1 11.2 20h-.4A4.8 4.8 0 0 1 6 15.2V12Z" stroke={color} strokeWidth="1.7" />
          <path d="M16 13h1.5a2 2 0 0 1 0 4H16" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M9 8.5c0-1.2 1.5-1.7 1.5-3M13 8.5c0-1.2 1.5-1.7 1.5-3" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M5 21.5h12" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.5 8h7l-.3 3H9.2l.3 3.2 2.5.8 2.5-.8.2-2.2" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8 8h8l-.5 3.5H10m5.2 0-.4 3.5-2.8 1-2.8-1-.2-1.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'responsive':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="2.5" y="4.5" width="13.5" height="10" rx="2" stroke={color} strokeWidth="1.7" />
          <path d="M6.5 18h5.5M9.2 14.5V18" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <rect x="15.5" y="9" width="6" height="10.5" rx="1.4" fill="#09090b" stroke={color} strokeWidth="1.7" />
          <circle cx="18.5" cy="17.2" r="0.7" fill={color} />
        </svg>
      );
    case 'restapi':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="5.5" cy="12" r="2.5" stroke={color} strokeWidth="1.7" />
          <circle cx="18.5" cy="6.5" r="2.5" stroke={color} strokeWidth="1.7" />
          <circle cx="18.5" cy="17.5" r="2.5" stroke={color} strokeWidth="1.7" />
          <path d="M8 11l8-3.8M8 13l8 3.8" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.7" />
          <rect x="13.5" y="3.5" width="7" height="11" rx="1.5" stroke={color} strokeWidth="1.7" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke={color} strokeWidth="1.7" />
          <rect x="13.5" y="17" width="7" height="3.5" rx="1" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.7" />
        </svg>
      );
    case 'devices':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="3" y="5" width="18" height="12" rx="2" stroke={color} strokeWidth="1.7" />
          <path d="M8 20h8M12 17v3" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M7.5 11.2 9.5 9.2m0 4L7.5 11.2M16.5 11.2l-2-2m0 4 2-2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.7" />
          <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" stroke={color} strokeWidth="1.7" />
          <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" stroke={color} strokeWidth="1.7" />
        </svg>
      );
    case 'dbms':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="3.5" y="4" width="17" height="4.5" rx="1.5" stroke={color} strokeWidth="1.7" />
          <rect x="3.5" y="10" width="17" height="4.5" rx="1.5" stroke={color} strokeWidth="1.7" />
          <rect x="3.5" y="16" width="17" height="4.5" rx="1.5" stroke={color} strokeWidth="1.7" />
          <circle cx="7" cy="6.25" r="0.8" fill={color} />
          <circle cx="7" cy="12.25" r="0.8" fill={color} />
          <circle cx="7" cy="18.25" r="0.8" fill={color} />
        </svg>
      );
    case 'oop':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M12 12 20 7.5M12 12v9M12 12 4 7.5" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case 'dsa':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="5.5" r="2.2" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.7" />
          <circle cx="6" cy="17.5" r="2.2" stroke={color} strokeWidth="1.7" />
          <circle cx="18" cy="17.5" r="2.2" stroke={color} strokeWidth="1.7" />
          <circle cx="12" cy="12.5" r="1.8" stroke={color} strokeWidth="1.7" />
          <path d="M12 7.7v3M10.5 13.7 7.3 15.8M13.5 13.7l3.2 2.1" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 3 21 12l-9 9-9-9 9-9Z" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="10" cy="10" r="1.5" fill={color} />
          <circle cx="10" cy="15.5" r="1.5" fill={color} />
          <circle cx="15" cy="12.5" r="1.5" fill={color} />
          <path d="M10 11.5v2.5M11.2 10.7l2.6 1.2" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M17.5 3.5 21 5.2v13.6l-3.5 1.7-8.5-7.8-4.5 3.4L3 14.8 7 12 3 9.2l1.5-1.3L9 11.3l8.5-7.8Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M17.5 7.5v9l-5-4.5 5-4.5Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case 'prompt':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke={color} strokeWidth="1.7" />
          <path d="m7.5 9.5 3 2.5-3 2.5M12.5 14.5h4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'ai':
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 3.5 14 9l5.5 2-5.5 2-2 5.5-2-5.5L4.5 11 10 9l2-5.5Z"
            fill={color}
            fillOpacity="0.2"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="5.5" r="1.1" fill={color} />
          <circle cx="5.5" cy="18.5" r="1.1" fill={color} />
        </svg>
      );
  }
}
