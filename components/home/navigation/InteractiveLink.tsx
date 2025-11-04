"use client";

import React from 'react';
import Link from 'next/link';

interface InteractiveLinkProps {
  href: string;
  className: string;
  children: React.ReactNode;
}

const InteractiveLink: React.FC<InteractiveLinkProps> = ({ href, className, children }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault(); // Prevent internal navigation
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
};

export default InteractiveLink;