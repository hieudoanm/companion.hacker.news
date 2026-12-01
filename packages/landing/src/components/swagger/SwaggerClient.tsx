'use client';

import type { FC } from 'react';
import dynamic from 'next/dynamic';
import 'swagger-ui-react/swagger-ui.css';

const SwaggerUIBundle = dynamic(() => import('swagger-ui-react'), {
  ssr: false,
  loading: () => (
    <div className='flex min-h-[60vh] items-center justify-center'>
      <span className='loading loading-spinner loading-lg text-primary'></span>
    </div>
  ),
});

interface SwaggerClientProps {
  specUrl: string;
}

const SwaggerClient: FC<SwaggerClientProps> = ({ specUrl }) => {
  return (
    <div className='swagger-wrapper mx-auto w-full max-w-6xl px-5 py-8'>
      <SwaggerUIBundle
        url={specUrl}
        docExpansion='list'
        defaultModelsExpandDepth={2}
        displayRequestDuration
        filter
        showExtensions
        showCommonExtensions
      />
    </div>
  );
};

export default SwaggerClient;
