// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MediaListItem } from './MediaListItem';

describe('MediaListItem', () => {
  it('renders title', () => {
    render(<MediaListItem title="버섯" />);
    expect(screen.getByText('버섯')).toBeTruthy();
  });

  it('renders subtitle and category with separator', () => {
    render(<MediaListItem title="버섯" subtitle="버섯!" category="입엇!" />);
    expect(screen.getByText('버섯!')).toBeTruthy();
    expect(screen.getByText('입엇!')).toBeTruthy();
    expect(screen.getByText('•')).toBeTruthy();
  });

  it('renders rating', () => {
    render(<MediaListItem title="버섯" rating={3.7} />);
    expect(screen.getByText('3.7')).toBeTruthy();
  });

  it('renders thumbnail image with alt', () => {
    render(<MediaListItem title="버섯" thumbnail="test.jpg" thumbnailAlt="버섯 썸네일" />);
    expect(screen.getByAltText('버섯 썸네일')).toBeTruthy();
  });
});
