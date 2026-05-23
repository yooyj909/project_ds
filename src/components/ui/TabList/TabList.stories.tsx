import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from 'storybook/test';
import { TabList } from './TabList';

const FIGMA_URL =
  'https://www.figma.com/design/f3cNanY4FjeTRokxX2TI2H/-%EA%B3%B5%EC%9C%A0%EC%9A%A9-%ED%8C%A8%EC%8A%A4%ED%8A%B8-%EC%BA%A0%ED%8D%BC%EC%8A%A4-%EC%84%B8%EB%AF%B8%EB%82%98--Copy-?node-id=462-3643';

const DEFAULT_TABS = [
  { label: '게임', value: 'games' },
  { label: '앱', value: 'apps' },
  { label: '영화/TV', value: 'movies' },
  { label: '도서', value: 'books' },
  { label: '키즈', value: 'kids' },
];

const meta = {
  title: 'UI/TabList',
  component: TabList,
  tags: ['autodocs'],
  args: { items: DEFAULT_TABS, onChange: fn() },
  parameters: {
    design: { type: 'figma', url: FIGMA_URL },
  },
} satisfies Meta<typeof TabList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { activeValue: 'games' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole('tab');
    await expect(tabs).toHaveLength(5);
    await expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    await expect(tabs[1]).toHaveAttribute('aria-selected', 'false');
  },
};

export const SecondActive: Story = {
  args: { activeValue: 'apps' },
};
