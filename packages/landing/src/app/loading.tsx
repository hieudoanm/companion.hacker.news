import type { FC } from 'react';

const Loading: FC = () => {
  return (
    <section className='flex flex-1 items-center justify-center px-5 py-24'>
      <span className='loading loading-spinner loading-lg text-primary' />
    </section>
  );
};

export default Loading;
