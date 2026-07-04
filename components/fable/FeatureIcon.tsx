type FeatureIconProps = {
  name: string;
};

export function FeatureIcon({ name }: FeatureIconProps) {
  const props = {
    viewBox: "0 0 24 24",
    width: 22,
    height: 22,
    stroke: "currentColor",
    fill: "none",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
          <path d="M8 11h6M11 8v6" />
        </svg>
      );
    case "shield":
      return (
        <svg {...props}>
          <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />
          <path d="M8.5 12l2.5 2.5 4.5-4.5" />
        </svg>
      );
    case "pen":
      return (
        <svg {...props}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      );
    case "kanban":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="5" height="16" rx="1.5" />
          <rect x="10" y="4" width="5" height="10" rx="1.5" />
          <rect x="17" y="4" width="4" height="13" rx="1.5" />
        </svg>
      );
    case "chat":
      return (
        <svg {...props}>
          <path d="M21 11.5a8.38 8.38 0 01-8.5 8.3 8.5 8.5 0 01-3.8-.9L3 21l2.1-5.7a8.3 8.3 0 01-.9-3.8 8.38 8.38 0 018.3-8.5 8.5 8.5 0 018.5 8.5z" />
          <path d="M8.5 10.5h7M8.5 13.5h4" />
        </svg>
      );
    case "chart":
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="M7 15l4-5 3.5 3.5L20 7" />
          <circle cx="20" cy="7" r="1.4" />
        </svg>
      );
    default:
      return null;
  }
}
