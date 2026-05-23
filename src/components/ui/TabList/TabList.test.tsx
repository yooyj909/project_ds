// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TabList } from './TabList';

const TABS = [
  { label: '게임', value: 'games' },
  { label: '앱', value: 'apps' },
];

describe('TabList', () => {
  it('renders all tabs', () => {
    render(<TabList items={TABS} activeValue="games" />);
    expect(screen.getAllByRole('tab')).toHaveLength(2);
  });

  it('marks correct tab active', () => {
    render(<TabList items={TABS} activeValue="apps" />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs[0].getAttribute('aria-selected')).toBe('false');
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
  });

  it('calls onChange with value on tab click', () => {
    const fn = vi.fn();
    render(<TabList items={TABS} activeValue="games" onChange={fn} />);
    screen.getByText('앱').click();
    expect(fn).toHaveBeenCalledWith('apps');
  });
});
