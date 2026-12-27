import type { AnchorHTMLAttributes, MouseEvent } from 'react';

interface SiteLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  onNavigate: (path: string) => void;
}

export function SiteLink({ to, onNavigate, onClick, children, ...rest }: SiteLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    if (to.startsWith('http') || to.startsWith('tel:') || to.startsWith('mailto:') || to.startsWith('#')) {
      return;
    }
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
