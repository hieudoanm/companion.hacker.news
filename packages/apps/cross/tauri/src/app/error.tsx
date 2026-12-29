'use client';

import type { FC } from 'react';
import Link from 'next/link';
import { PiArrowCounterClockwise, PiHouse } from 'react-icons/pi';

type ErrorProps = Readonly<{ error: Error; reset: () => void }>;

const ErrorPage: FC<ErrorProps> = ({ reset }) => {
  return (
    <section className="flex flex-1 items-center justify-center px-5 py-24 text-center">
      <div>
        <p className="text-primary text-sm font-bold tracking-widest uppercase">
          Error
        </p>
        <h1 className="text-base-content mt-3 text-4xl font-bold tracking-tight">
          Something went wrong
        </h1>
        <p className="text-base-content/60 mt-4">
          An unexpected error occurred while rendering this page.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="btn btn-primary gap-1.5">
            <PiArrowCounterClockwise aria-hidden="true" className="h-4 w-4" />
            Try again
          </button>
          <Link href="/" className="btn btn-outline gap-1.5">
            <PiHouse aria-hidden="true" className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ErrorPage;
