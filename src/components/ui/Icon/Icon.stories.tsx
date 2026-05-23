import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Icon } from './Icon';
import type { IconName } from './Icon';

const FIGMA_URL =
  'https://www.figma.com/design/f3cNanY4FjeTRokxX2TI2H/-%EA%B3%B5%EC%9C%A0%EC%9A%A9-%ED%8C%A8%EC%8A%A4%ED%8A%B8-%EC%BA%A0%ED%8D%BC%EC%8A%A4-%EC%84%B8%EB%AF%B8%EB%82%98--Copy-?node-id=462-3153';

const meta = {
  title: 'UI/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { name: 'search' },
  parameters: {
    design: { type: 'figma', url: FIGMA_URL },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Search: Story = {
  args: { name: 'search' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('img', { hidden: true })).toBeTruthy();
  },
};

export const Info: Story = { args: { name: 'info' } };

export const User: Story = { args: { name: 'user' } };

export const Star: Story = { args: { name: 'star' } };

export const AllDeviceIcons: Story = {
  name: '디바이스 아이콘 전체 (01–07)',
  render: () => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center', padding: '8px' }}>
      {(['01', '02', '03', '04', '05', '06', '07'] as IconName[]).map((name) => (
        <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <Icon name={name} style={{ color: 'var(--text-secondary)' }} />
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-family-body)' }}>
            {name}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const AllActionIcons: Story = {
  name: '액션 아이콘 전체 (search/info/user)',
  render: () => (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center', padding: '8px' }}>
      {(['search', 'info', 'user'] as IconName[]).map((name) => (
        <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <Icon name={name} style={{ color: 'var(--text-secondary)' }} />
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-family-body)' }}>
            {name}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const CustomSize: Story = {
  args: { name: 'search', width: 40, height: 40 },
};
