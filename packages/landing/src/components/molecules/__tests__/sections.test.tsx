import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CTA from '../CTA';
import Features from '../Features';
import Hero from '../Hero';
import { PiStar } from 'react-icons/pi';

describe('Hero', () => {
  it('renders title, description, CTAs and stats', () => {
    render(
      <Hero
        title='Hello world'
        description='A description'
        primary={{ label: 'Go', href: '/go' }}
        secondary={{ label: 'Ext', href: 'https://example.com', external: true }}
        stats={[{ value: '1', label: 'one' }]}
      />,
    );
    expect(screen.getByRole('heading', { name: /hello world/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^go$/i })).toHaveAttribute('href', '/go');
    expect(screen.getByRole('link', { name: /ext/i })).toHaveAttribute(
      'href',
      'https://example.com',
    );
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('one')).toBeInTheDocument();
  });

  it('renders hash links as plain anchors', () => {
    render(
      <Hero
        title='Hello'
        description='desc'
        primary={{ label: 'Go', href: '/go' }}
        secondary={{ label: 'Features', href: '#features' }}
        stats={[]}
      />,
    );
    expect(screen.getByRole('link', { name: /features/i })).toHaveAttribute('href', '#features');
  });
});

describe('Features', () => {
  it('renders the section head and feature cards', () => {
    render(
      <Features
        title='Features'
        description='desc'
        features={[{ title: 'Fast', body: 'Very fast', icon: PiStar }]}
      />,
    );
    expect(screen.getByRole('heading', { name: /features/i })).toBeInTheDocument();
    expect(screen.getByText('Fast')).toBeInTheDocument();
    expect(screen.getByText('Very fast')).toBeInTheDocument();
  });
});

describe('CTA', () => {
  it('renders title, description and buttons', () => {
    render(
      <CTA
        title='Ready?'
        description='desc'
        primary={{ label: 'Start', href: '/start' }}
        secondary={{ label: 'Docs', href: '#docs' }}
      />,
    );
    expect(screen.getByRole('heading', { name: /ready/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /start/i })).toHaveAttribute('href', '/start');
    expect(screen.getByRole('link', { name: /docs/i })).toHaveAttribute('href', '#docs');
  });
});
