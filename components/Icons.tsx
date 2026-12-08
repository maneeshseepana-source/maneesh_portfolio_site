import React from "react";

interface IconProps {
  className?: string;
}

export function FunnelSignalIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 5H21L14.5 12.5V19L9.5 21V12.5L3 5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 5H17"
        stroke="#E7CB73"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArchitectureLayersIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3L20.5 7.5L12 12L3.5 7.5L12 3Z"
        stroke="#E7CB73"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 12L12 16.5L20.5 12"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 16.5L12 21L20.5 16.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AuthoritySignalIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="2.25"
        stroke="#E7CB73"
        strokeWidth="1.35"
      />
      <path
        d="M16.2 7.8C17.3 8.9 18 10.4 18 12C18 13.6 17.3 15.1 16.2 16.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M7.8 16.2C6.7 15.1 6 13.6 6 12C6 10.4 6.7 8.9 7.8 7.8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M19.1 4.9C20.9 6.7 22 9.2 22 12C22 14.8 20.9 17.3 19.1 19.1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <path
        d="M4.9 19.1C3.1 17.3 2 14.8 2 12C2 9.2 3.1 6.7 4.9 4.9"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

export function DiagnoseLensIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="11"
        cy="11"
        r="7"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <circle cx="11" cy="11" r="2.5" stroke="#E7CB73" strokeWidth="1.35" />
      <path
        d="M16.2 16.2L20.5 20.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BlueprintGridIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M3.5 9.5H20.5M9.5 9.5V20.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M13 13.5H17M13 16.5H15.5"
        stroke="#E7CB73"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DeployVectorIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 18L19 5M19 5H11M19 5V13"
        stroke="#E7CB73"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 11L9 6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <path
        d="M13 19L19 14"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

export function CompoundCurveIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 19.5H20.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M4 17C8.5 16.5 12 13.5 15 9.5C16.8 7.1 18.5 5.4 20 4.5"
        stroke="#E7CB73"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <circle cx="20" cy="4.5" r="1.5" fill="#E7CB73" />
    </svg>
  );
}

