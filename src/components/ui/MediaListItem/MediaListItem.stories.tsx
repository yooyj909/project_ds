import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { MediaListItem } from './MediaListItem';

const FIGMA_URL =
  'https://www.figma.com/design/f3cNanY4FjeTRokxX2TI2H/-%EA%B3%B5%EC%9C%A0%EC%9A%A9-%ED%8C%A8%EC%8A%A4%ED%8A%B8-%EC%BA%A0%ED%8D%BC%EC%8A%A4-%EC%84%B8%EB%AF%B8%EB%82%98--Copy-?node-id=448-2632';

const meta = {
  title: 'UI/MediaListItem',
  component: MediaListItem,
  tags: ['autodocs'],
  parameters: {
    design: { type: 'figma', url: FIGMA_URL },
  },
} satisfies Meta<typeof MediaListItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { title: '버섯', subtitle: '버섯!', category: '입엇!', rating: 3.7 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('버섯')).toBeTruthy();
    await expect(canvas.getByText('3.7')).toBeTruthy();
  },
};

export const WithThumbnail: Story = {
  args: {
    thumbnail: 'https://placehold.co/64x64',
    thumbnailAlt: '영화 썸네일',
    title: '인사이드 아웃',
    subtitle: '애니메이션',
    category: '어드벤처',
    rating: 4.2,
  },
};

export const TitleOnly: Story = {
  args: { title: '제목만 있는 아이템' },
};
