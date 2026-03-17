'use client';

import PillNav from '@/components/PillNav';

const items = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  return (
    <PillNav
      logo="/next.svg"
      items={items}
      activeHref="/"
      baseColor="#fff"
      pillColor="#060010"
    />
  );
}
