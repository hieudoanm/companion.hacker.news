import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SwaggerPage from '../page';

vi.mock('@/components/swagger/SwaggerClient', () => ({
  default: ({ specUrl }: { specUrl: string }) => (
    <div data-testid='swagger-client'>Swagger UI — {specUrl}</div>
  ),
}));

describe('SwaggerPage', () => {
  it('renders the Swagger client with the correct spec URL', () => {
    render(<SwaggerPage />);
    expect(screen.getByTestId('swagger-client')).toHaveTextContent(
      '/openapi/companion.hacker.news.yaml',
    );
  });

  it('has API Reference metadata', async () => {
    const { metadata } = await import('../page');
    expect(metadata.title).toBe('API Reference');
    expect(metadata.alternates).toEqual({ canonical: '/swagger/' });
  });
});
