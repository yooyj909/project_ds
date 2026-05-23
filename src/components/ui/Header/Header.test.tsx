// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  it('renders logo text', () => {
    render(<Header logoText="My App" />);
    expect(screen.getByText('My App')).toBeTruthy();
  });

  it('renders icon buttons', () => {
    render(<Header />);
    expect(screen.getByLabelText('검색')).toBeTruthy();
    expect(screen.getByLabelText('고객센터')).toBeTruthy();
    expect(screen.getByLabelText('프로필')).toBeTruthy();
  });

  it('shows tablist on web breakpoint', () => {
    render(<Header breakpoint="web" />);
    expect(screen.getAllByRole('tab').length).toBeGreaterThan(0);
  });

  it('hides tablist on mobile breakpoint', () => {
    render(<Header breakpoint="mobile" />);
    expect(screen.queryAllByRole('tab')).toHaveLength(0);
  });
});
