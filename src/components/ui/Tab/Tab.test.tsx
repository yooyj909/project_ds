// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Tab } from './Tab';

describe('Tab', () => {
  it('renders label', () => {
    render(<Tab label="게임" />);
    expect(screen.getByText('게임')).toBeTruthy();
  });

  it('has aria-selected true when active', () => {
    render(<Tab label="게임" active />);
    expect(screen.getByRole('tab').getAttribute('aria-selected')).toBe('true');
  });

  it('has aria-selected false when inactive', () => {
    render(<Tab label="게임" />);
    expect(screen.getByRole('tab').getAttribute('aria-selected')).toBe('false');
  });

  it('calls onClick when clicked', () => {
    const fn = vi.fn();
    render(<Tab label="게임" onClick={fn} />);
    screen.getByRole('tab').click();
    expect(fn).toHaveBeenCalledOnce();
  });
});
