import type { SVGProps } from 'react';

type FlagProps = SVGProps<SVGSVGElement>;

const flagProps = {
  viewBox: '0 0 30 20',
  preserveAspectRatio: 'xMidYMid slice',
  'aria-hidden': true,
} as const;

export const IconFlagGb = (props: FlagProps) => (
  <svg {...flagProps} viewBox="0 0 60 30" {...props}>
    <rect width="60" height="30" fill="#012169" />
    <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
    <path d="M0 0l60 30M60 0L0 30" stroke="#c8102e" strokeWidth="2" />
    <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
    <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
  </svg>
);

export const IconFlagRu = (props: FlagProps) => (
  <svg {...flagProps} {...props}>
    <rect width="30" height="20" fill="#fff" />
    <rect y="6.67" width="30" height="6.67" fill="#0039a6" />
    <rect y="13.33" width="30" height="6.67" fill="#d52b1e" />
  </svg>
);

export const IconFlagEs = (props: FlagProps) => (
  <svg {...flagProps} {...props}>
    <rect width="30" height="20" fill="#aa151b" />
    <rect y="5" width="30" height="10" fill="#f1bf00" />
  </svg>
);

export const IconFlagFr = (props: FlagProps) => (
  <svg {...flagProps} {...props}>
    <rect width="10" height="20" fill="#002654" />
    <rect x="10" width="10" height="20" fill="#fff" />
    <rect x="20" width="10" height="20" fill="#ce1126" />
  </svg>
);

export const IconFlagCn = (props: FlagProps) => (
  <svg {...flagProps} {...props}>
    <rect width="30" height="20" fill="#ee1c25" />
    <g fill="#ffde00">
      <polygon points="5.00,2.00 5.67,4.07 7.85,4.07 6.09,5.35 6.76,7.43 5.00,6.15 3.24,7.43 3.91,5.35 2.15,4.07 4.33,4.07" />
      <polygon points="9.14,2.51 9.62,1.97 9.25,1.34 9.91,1.63 10.39,1.08 10.33,1.80 11.00,2.09 10.29,2.25 10.22,2.97 9.85,2.35" />
      <polygon points="11.01,4.14 11.66,3.82 11.56,3.10 12.07,3.62 12.72,3.30 12.38,3.95 12.88,4.47 12.17,4.34 11.83,4.99 11.73,4.27" />
      <polygon points="11.04,6.73 11.76,6.70 11.96,6.00 12.21,6.68 12.94,6.66 12.37,7.10 12.62,7.79 12.01,7.38 11.44,7.83 11.64,7.13" />
      <polygon points="9.22,8.38 9.90,8.63 10.35,8.06 10.32,8.79 11.00,9.05 10.30,9.24 10.26,9.96 9.87,9.36 9.16,9.55 9.62,8.98" />
    </g>
  </svg>
);

export const IconFlagIl = (props: FlagProps) => (
  <svg {...flagProps} {...props}>
    <rect width="30" height="20" fill="#fff" />
    <rect y="1.875" width="30" height="3.125" fill="#0038b8" />
    <rect y="15" width="30" height="3.125" fill="#0038b8" />
    <g fill="none" stroke="#0038b8" strokeWidth="0.7">
      <polygon points="15,5.9 18.55,12.05 11.45,12.05" />
      <polygon points="15,14.1 18.55,7.95 11.45,7.95" />
    </g>
  </svg>
);
