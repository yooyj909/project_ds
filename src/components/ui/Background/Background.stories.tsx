import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Background } from './Background';

const FIGMA_URL =
  'https://www.figma.com/design/f3cNanY4FjeTRokxX2TI2H/-%EA%B3%B5%EC%9C%A0%EC%9A%A9-%ED%8C%A8%EC%8A%A4%ED%8A%B8-%EC%BA%A0%ED%8D%BC%EC%8A%A4-%EC%84%B8%EB%AF%B8%EB%82%98--Copy-?node-id=462-3043';

const meta = {
  title: 'UI/Background',
  component: Background,
  tags: ['autodocs'],
  parameters: {
    design: { type: 'figma', url: FIGMA_URL },
  },
} satisfies Meta<typeof Background>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    image: 'https://placehold.co/143x143',
    imageAlt: '앱 아이콘',
    title: '꿈의 마을 (Township)',
    rating: 3.7,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('꿈의 마을 (Township)')).toBeTruthy();
    await expect(canvas.getByText('3.7')).toBeTruthy();
  },
};

export const NoImage: Story = {
  args: {
    title: '이미지 없는 앱',
    rating: 4.2,
  },
};

export const TitleOnly: Story = {
  args: {
    title: '평점 없는 앱',
  },
};

export const LongTitle: Story = {
  args: {
    image: 'https://placehold.co/143x143',
    imageAlt: '앱 아이콘',
    title: '매우 긴 앱 이름이 들어가면 말줄임표 처리됩니다',
    rating: 4.8,
  },
};

export const AllVariants: Story = {
  name: '전체 variant 비교',
  args: { title: '' },
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', padding: '16px' }}>
      <Background
        image="https://placehold.co/143x143/638cb4/ffffff"
        imageAlt="앱1"
        title="Township"
        rating={3.7}
      />
      <Background
        image="https://placehold.co/143x143/6c9464/ffffff"
        imageAlt="앱2"
        title="인사이드 아웃 2"
        rating={4.5}
      />
      <Background
        image="https://placehold.co/143x143/0179ca/ffffff"
        imageAlt="앱3"
        title="Minecraft"
        rating={4.8}
      />
      <Background
        image="https://placehold.co/143x143/c71c56/ffffff"
        imageAlt="앱4"
        title="평점 없는 앱"
      />
    </div>
  ),
};
