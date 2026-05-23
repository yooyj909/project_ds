import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from 'storybook/test';
import { Tab } from './Tab';

const FIGMA_URL =
  'https://www.figma.com/design/f3cNanY4FjeTRokxX2TI2H/-%EA%B3%B5%EC%9C%A0%EC%9A%A9-%ED%8C%A8%EC%8A%A4%ED%8A%B8-%EC%BA%A0%ED%8D%BC%EC%8A%A4-%EC%84%B8%EB%AF%B8%EB%82%98--Copy-?node-id=462-3623';

const meta = {
  title: 'UI/Tab',
  component: Tab,
  tags: ['autodocs'],
  args: { onClick: fn() },
  parameters: {
    design: { type: 'figma', url: FIGMA_URL },
  },
} satisfies Meta<typeof Tab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Active: Story = {
  args: { label: '게임', active: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByRole('tab');
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByText('게임')).toBeTruthy();
  },
};

export const Inactive: Story = {
  args: { label: '앱', active: false },
};
