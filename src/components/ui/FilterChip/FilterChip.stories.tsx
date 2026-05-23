import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from 'storybook/test';
import { FilterChip } from './FilterChip';
import { Icon } from '../Icon';

const FIGMA_URL =
  'https://www.figma.com/design/f3cNanY4FjeTRokxX2TI2H/-%EA%B3%B5%EC%9C%A0%EC%9A%A9-%ED%8C%A8%EC%8A%A4%ED%8A%B8-%EC%BA%A0%ED%8D%BC%EC%8A%A4-%EC%84%B8%EB%AF%B8%EB%82%98--Copy-?node-id=448-2157';

const meta = {
  title: 'UI/FilterChip',
  component: FilterChip,
  tags: ['autodocs'],
  args: {
    label: 'Windows',
    icon: <Icon name="04" style={{ color: 'currentColor' }} />,
    onClick: fn(),
  },
  parameters: {
    design: { type: 'figma', url: FIGMA_URL },
  },
} satisfies Meta<typeof FilterChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Active: Story = {
  args: { active: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Windows')).toBeTruthy();
  },
};

export const Inactive: Story = {
  args: { active: false },
};

export const NoIcon: Story = {
  args: { active: false, icon: undefined },
};

export const AllVariants: Story = {
  name: '전체 variant 비교',
  render: (args) => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', padding: '16px' }}>
      <FilterChip {...args} label="전체" icon={<Icon name="01" style={{ color: 'currentColor' }} />} active={true} />
      <FilterChip {...args} label="스마트폰" icon={<Icon name="02" style={{ color: 'currentColor' }} />} active={false} />
      <FilterChip {...args} label="태블릿" icon={<Icon name="03" style={{ color: 'currentColor' }} />} active={false} />
      <FilterChip {...args} label="데스크톱" icon={<Icon name="04" style={{ color: 'currentColor' }} />} active={false} />
      <FilterChip {...args} label="노트북" icon={<Icon name="05" style={{ color: 'currentColor' }} />} active={false} />
      <FilterChip {...args} label="워치" icon={<Icon name="06" style={{ color: 'currentColor' }} />} active={false} />
      <FilterChip {...args} label="TV" icon={<Icon name="07" style={{ color: 'currentColor' }} />} active={false} />
    </div>
  ),
};
