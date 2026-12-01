import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import LoginDemo from '../LoginDemo';

describe('LoginDemo', () => {
  it('renders the beautified login page preview', () => {
    render(<LoginDemo />);

    expect(screen.getByText('news.ycombinator.com/login')).toBeInTheDocument();
    expect(screen.getByText('Hacker News')).toBeInTheDocument();
    expect(screen.getByText('sign in')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument();
    expect(screen.getByText('Create Account')).toBeInTheDocument();
    expect(screen.getByText('Forgot your password?')).toBeInTheDocument();
  });

  it('marks form controls as decorative', () => {
    const { container } = render(<LoginDemo />);

    const inputs = container.querySelectorAll('input');
    expect(inputs.length).toBeGreaterThan(0);
    for (const input of inputs) {
      expect(input).toHaveAttribute('readOnly');
      expect(input).toHaveAttribute('tabindex', '-1');
    }
  });
});
