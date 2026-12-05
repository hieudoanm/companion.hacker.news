import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DetailsAutoClose from '../DetailsAutoClose';

const setup = () => {
  render(
    <DetailsAutoClose>
      <details>
        <summary>menu</summary>
        <ul>
          <li>
            <a href='/x'>item</a>
          </li>
        </ul>
      </details>
    </DetailsAutoClose>,
  );
  const details = document.querySelector('details')!;
  details.setAttribute('open', '');
  return details;
};

describe('DetailsAutoClose', () => {
  it('closes an open details element when clicking outside it', () => {
    const details = setup();
    fireEvent.click(document.body);
    expect(details.hasAttribute('open')).toBe(false);
  });

  it('keeps it open when clicking inside', () => {
    const details = setup();
    fireEvent.click(screen.getByText('item'));
    expect(details.hasAttribute('open')).toBe(true);
  });

  it('ignores details elements that are already closed', () => {
    render(
      <DetailsAutoClose>
        <details>
          <summary>closed</summary>
        </details>
      </DetailsAutoClose>,
    );
    const details = document.querySelector('details')!;
    fireEvent.click(document.body);
    expect(details.hasAttribute('open')).toBe(false);
  });
});
