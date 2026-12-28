import type { FC, ReactNode } from 'react';

const Field: FC<{ label: string; type?: string; placeholder?: string }> = ({
  label,
  type = 'text',
  placeholder,
}) => (
  <label className='flex items-center gap-2'>
    <span className='w-9 shrink-0 text-[11px] text-[#6b6b6b]'>{label}:</span>
    <input
      type={type}
      placeholder={placeholder}
      readOnly
      tabIndex={-1}
      aria-hidden='true'
      className='h-7 flex-1 rounded-md border border-[#e3e0d4] bg-white px-2 text-[11px] text-[#1c1c1c] outline-none'
    />
  </label>
);

const DemoCard: FC<{ title: string; children: ReactNode; foot?: string }> = ({
  title,
  children,
  foot,
}) => (
  <section className='mt-4 rounded-xl border border-[#e3e0d4] bg-[#fffef9] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.05)]'>
    <h3 className='m-0 mb-3 flex items-center gap-2 text-[13px] font-bold text-[#1c1c1c]'>
      <span aria-hidden='true' className='inline-block h-2.5 w-2.5 rounded-[3px] bg-[#ff6600]' />
      {title}
    </h3>
    <div className='flex flex-col gap-2'>{children}</div>
    {foot ? (
      <p className='m-0 mt-3 border-t border-[#e3e0d4] pt-2.5 text-[10px] text-[#6b6b6b]'>{foot}</p>
    ) : null}
  </section>
);

const SubmitButton: FC<{ label: string }> = ({ label }) => (
  <span className='mt-1 inline-flex w-fit items-center justify-center rounded-lg bg-[#ff6600] px-4 py-1.5 text-[11px] font-bold text-white shadow-[0_2px_8px_rgba(255,102,0,0.35)]'>
    {label}
  </span>
);

/**
 * Static preview of news.ycombinator.com/login after the browser extension
 * runs — mirrors the markup produced by packages/extensions/browsers/typescript/src/content.
 */
const LoginDemo: FC = () => {
  return (
    <div className='w-full'>
      <div className='border-base-300 overflow-hidden rounded-2xl border bg-white shadow-2xl'>
        <div className='flex items-center gap-3 border-b border-black/10 bg-[#eceae2] px-4 py-2.5'>
          <span className='flex gap-1.5' aria-hidden='true'>
            <span className='h-2.5 w-2.5 rounded-full bg-[#ff5f57]' />
            <span className='h-2.5 w-2.5 rounded-full bg-[#febc2e]' />
            <span className='h-2.5 w-2.5 rounded-full bg-[#28c840]' />
          </span>
          <span className='mx-auto flex items-center gap-1.5 rounded-md bg-white/80 px-3 py-1 text-[10px] text-neutral-500'>
            <svg viewBox='0 0 24 24' className='h-2.5 w-2.5' fill='none' aria-hidden='true'>
              <rect x='4' y='10' width='16' height='10' rx='2' stroke='currentColor' />
              <path d='M8 10V7a4 4 0 0 1 8 0v3' stroke='currentColor' />
            </svg>
            news.ycombinator.com/login
          </span>
          <span className='w-10' aria-hidden='true' />
        </div>

        <div className='bg-[#f6f6ef] px-4 py-5'>
          <div className='mx-auto flex max-w-[300px] items-center gap-2'>
            <span className='flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff6600] text-[15px] font-extrabold text-white shadow-[0_2px_8px_rgba(255,102,0,0.35)]'>
              Y
            </span>
            <span className='text-[13px] font-bold text-[#1c1c1c]'>Hacker News</span>
            <span className='ml-auto text-[10px] text-[#6b6b6b]'>sign in</span>
          </div>

          <div className='mx-auto max-w-[300px]'>
            <DemoCard title='Login'>
              <Field label='acct' placeholder='username' />
              <Field label='pw' type='password' placeholder='password' />
              <SubmitButton label='Login' />
              <a
                href='https://news.ycombinator.com/forget'
                target='_blank'
                rel='noopener noreferrer'
                className='text-[10px] text-[#1b4fa0]'>
                Forgot your password?
              </a>
            </DemoCard>

            <DemoCard title='Create Account' foot='news.ycombinator.com'>
              <Field label='acct' placeholder='username' />
              <Field label='pw' type='password' placeholder='password' />
              <Field label='email' type='email' placeholder='you@example.com' />
              <SubmitButton label='Create' />
            </DemoCard>
          </div>
        </div>
      </div>
      <p className='text-base-content/50 mt-3 text-center text-xs'>
        Preview of the beautified sign-in page — install the extension to get it on the real site.
      </p>
    </div>
  );
};

export default LoginDemo;
