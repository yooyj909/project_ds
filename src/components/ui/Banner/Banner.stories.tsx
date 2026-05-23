import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Banner } from './Banner';

const FIGMA_URL =
  'https://www.figma.com/design/f3cNanY4FjeTRokxX2TI2H/-%EA%B3%B5%EC%9C%A0%EC%9A%A9-%ED%8C%A8%EC%8A%A4%ED%8A%B8-%EC%BA%A0%ED%8D%BC%EC%8A%A4-%EC%84%B8%EB%AF%B8%EB%82%98--Copy-?node-id=462-2978';

const meta = {
  title: 'UI/Banner',
  component: Banner,
  tags: ['autodocs'],
  parameters: {
    design: { type: 'figma', url: FIGMA_URL },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: '배너에 텍스트 들어가는데\n그냥 우리 이미지 쓸게요!',
    subtitle: '피그마 피디아 실습 클래스',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('피그마 피디아 실습 클래스')).toBeTruthy();
  },
};

export const WithImages: Story = {
  args: {
    title: '배너 제목',
    subtitle: '배너 부제목',
    images: [
      'https://placehold.co/85x85',
      'https://placehold.co/85x85',
      'https://placehold.co/85x85',
      'https://placehold.co/85x85',
    ],
    imageAlts: ['캐릭터1', '캐릭터2', '캐릭터3', '캐릭터4'],
  },
};

export const TitleOnly: Story = {
  args: { title: '제목만 있는 배너' },
};
