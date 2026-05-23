// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Background } from './Background';

describe('Background', () => {
  it('renders title', () => {
    render(<Background title="Township" />);
    expect(screen.getByText('Township')).toBeTruthy();
  });

  it('renders rating when provided', () => {
    render(<Background title="Township" rating={3.7} />);
    expect(screen.getByText('3.7')).toBeTruthy();
  });

  it('does not render rating when omitted', () => {
    render(<Background title="Township" />);
    expect(screen.queryByText('3.7')).toBeNull();
  });

  it('renders image when provided', () => {
    render(<Background title="Township" image="https://placehold.co/143x143" imageAlt="앱 아이콘" />);
    expect(screen.getByAltText('앱 아이콘')).toBeTruthy();
  });
});
