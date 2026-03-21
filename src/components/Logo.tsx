'use client';

import Image from 'next/image';
import Link from 'next/link';

interface LogoProps {
  variant?: 'navbar' | 'footer';
  className?: string;
}

export default function Logo({ variant = 'navbar', className = '' }: LogoProps) {
  if (variant === 'footer') {
    return (
      <div className={`flex flex-col ${className}`}>
        <div className="relative w-16 h-16 mb-2">
          <Image
            src="/logoPequeno.png"
            alt="Evan Sierra Logo"
            fill
            className="object-contain"
          />
        </div>
        <h3 className="font-display text-2xl font-semibold text-white">Evan Sierra</h3>
        <span className="text-gold-500 text-xs tracking-widest uppercase">Remodelaciones</span>
      </div>
    );
  }

  return (
    <Link href="#" className={`relative ${className}`}>
      <div className="relative w-10 h-10 md:w-12 md:h-12">
        <Image
          src="/logoPrincipal2.png"
          alt="Evan Sierra"
          fill
          className="object-contain"
          priority
        />
      </div>
    </Link>
  );
}
