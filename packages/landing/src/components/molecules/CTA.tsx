import Link from 'next/link';
import type { FC, ReactNode } from 'react';
import type { IconType } from 'react-icons';
import Reveal from './Reveal';

export interface CTALink {
  label: string;
  href: string;
  external?: boolean;
  icon?: IconType;
}

interface CTAProps {
  title: string;
  description: ReactNode;
  primary: CTALink;
  secondary?: CTALink;
}

const CTAButton: FC<{ link: CTALink; className: string }> = ({ link, className }) => {
  const Icon = link.icon;
  const content = (
    <>
      {Icon && <Icon aria-hidden='true' className='h-4 w-4' />}
      {link.label}
    </>
  );
  return link.external ? (
    <a href={link.href} target='_blank' rel='noreferrer' className={className}>
      {content}
    </a>
  ) : link.href.startsWith('#') ? (
    <a href={link.href} className={className}>
      {content}
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {content}
    </Link>
  );
};

const CTA: FC<CTAProps> = ({ title, description, primary, secondary }) => (
  <Reveal duration={0.5}>
    <section className='bg-base-200 py-20'>
      <div className='mx-auto w-full max-w-6xl px-5 text-center'>
        <h2 className='text-base-content m-0 text-3xl leading-tight font-bold tracking-normal text-balance'>
          {title}
        </h2>
        <div className='text-base-content/60 mt-3 text-lg'>{description}</div>
        <div className='mt-8 flex flex-wrap justify-center gap-3'>
          <CTAButton link={primary} className='btn btn-primary btn-lg' />
          {secondary && <CTAButton link={secondary} className='btn btn-ghost btn-lg' />}
        </div>
      </div>
    </section>
  </Reveal>
);

export default CTA;
