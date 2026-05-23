// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MediaCard } from './MediaCard';

describe('MediaCard', () => {
  it('renders title', () => {
    render(<MediaCard title="인사이드 아웃" />);
    expect(screen.getByText('인사이드 아웃')).toBeTruthy();
  });

  it('renders image when provided', () => {
    render(<MediaCard title="카드" image="poster.jpg" imageAlt="포스터" />);
    expect(screen.getByAltText('포스터')).toBeTruthy();
  });

  it('renders rating from MediaListItem', () => {
    render(<MediaCard title="카드" rating={4.5} />);
    expect(screen.getByText('4.5')).toBeTruthy();
  });
});
