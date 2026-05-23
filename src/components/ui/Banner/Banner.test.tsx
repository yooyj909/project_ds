// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Banner } from './Banner';

describe('Banner', () => {
  it('renders title', () => {
    render(<Banner title="배너 제목" />);
    expect(screen.getByText('배너 제목')).toBeTruthy();
  });

  it('renders subtitle when provided', () => {
    render(<Banner title="배너" subtitle="부제목" />);
    expect(screen.getByText('부제목')).toBeTruthy();
  });

  it('renders all images', () => {
    render(
      <Banner
        title="배너"
        images={['a.jpg', 'b.jpg']}
        imageAlts={['이미지1', '이미지2']}
      />,
    );
    expect(screen.getByAltText('이미지1')).toBeTruthy();
    expect(screen.getByAltText('이미지2')).toBeTruthy();
  });
});
