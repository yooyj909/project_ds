// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FilterChip } from './FilterChip';

describe('FilterChip', () => {
  it('renders label', () => {
    render(<FilterChip label="Windows" />);
    expect(screen.getByText('Windows')).toBeTruthy();
  });

  it('calls onClick when clicked', () => {
    const fn = vi.fn();
    render(<FilterChip label="Windows" onClick={fn} />);
    screen.getByText('Windows').click();
    expect(fn).toHaveBeenCalledOnce();
  });

  it('renders icon when provided', () => {
    render(<FilterChip label="Windows" icon={<span data-testid="icon" />} />);
    expect(screen.getByTestId('icon')).toBeTruthy();
  });
});
