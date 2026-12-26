import { Link } from "react-router-dom";

type StarButtonProps = { text: string; href: string; className?: string };

const isInternalRoute = (href: string) => href.startsWith("/") && !href.startsWith("/#");

export default function StarButton({ text, href, className }: StarButtonProps) {
  const classes = `btn-primary group inline-flex items-center justify-between gap-4 pr-3.5 ${className ?? ""}`;
  const content = (
    <>
      <span className="btn-label">{text}</span>
      <span
        aria-hidden="true"
        className="flex size-7 shrink-0 items-center justify-center border border-white/25 bg-white/10 transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:border-white/45 group-hover:bg-white/15"
      >
        <svg
          viewBox="0 0 22 22"
          className="size-3.5 transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:rotate-90 group-focus-visible:rotate-90"
        >
          <path
            d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6 4.6 17.4"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </span>
    </>
  );

  if (isInternalRoute(href)) {
    return (
      <Link to={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}
