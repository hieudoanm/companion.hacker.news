import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SwaggerClient from '../SwaggerClient';

const bundleProps = vi.hoisted(() => ({ current: null as Record<string, unknown> | null }));

vi.mock('next/dynamic', () => ({
  default: () => {
    const Stub = (props: Record<string, unknown>) => {
      bundleProps.current = props;
      return <div data-testid='swagger-ui'>Swagger UI</div>;
    };
    return Stub;
  },
}));

describe('SwaggerClient', () => {
  it('renders the swagger bundle with the spec URL and display options', () => {
    render(<SwaggerClient specUrl='/openapi/spec.yaml' />);
    expect(screen.getByTestId('swagger-ui')).toBeInTheDocument();
    expect(bundleProps.current).toMatchObject({
      url: '/openapi/spec.yaml',
      docExpansion: 'list',
      defaultModelsExpandDepth: 2,
      displayRequestDuration: true,
      filter: true,
      showExtensions: true,
      showCommonExtensions: true,
    });
  });
});
