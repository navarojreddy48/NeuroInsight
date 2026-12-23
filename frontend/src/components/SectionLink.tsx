import type {AnchorHTMLAttributes, MouseEvent} from 'react';

// A link to a section on the same page. The site uses hash routing (#/about), so a plain href="#technology"
// would be read as a page address and land on the home page. This scrolls to the section instead.
export default function SectionLink({to, onClick, ...rest}: {to: string} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById(to);
    const bar = document.querySelector('header')?.getBoundingClientRect().height ?? 0;   // keep the section clear of the sticky navbar
    if (el) window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - bar, behavior: 'smooth'});
    onClick?.(e);
  };
  return <a href={`#${to}`} onClick={go} {...rest} />;
}
