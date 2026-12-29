import type { FC } from 'react';
import Link from 'next/link';
import { PiHouse } from 'react-icons/pi';

const NotFound: FC = () => {
  return (
    <section className="flex flex-1 items-center justify-center px-5 py-24 text-center">
      <div>
        <p className="text-primary text-sm font-bold tracking-widest uppercase">
          404
        </p>
        <h1 className="text-base-content mt-3 text-4xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="text-base-content/60 mt-4">
          The page you are looking for does not exist or has moved.
        </p>
        <Link href="/" className="btn btn-primary mt-8 gap-1.5">
          <PiHouse aria-hidden="true" className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
