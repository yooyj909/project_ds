import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from 'storybook/test';
import { Header } from './Header';

const FIGMA_URL =
  'https://www.figma.com/design/f3cNanY4FjeTRokxX2TI2H/-%EA%B3%B5%EC%9C%A0%EC%9A%A9-%ED%8C%A8%EC%8A%A4%ED%8A%B8-%EC%BA%A0%ED%8D%BC%EC%8A%A4-%EC%84%B8%EB%AF%B8%EB%82%98--Copy-?node-id=462-3690';

const meta = {
  title: 'UI/Header',
  component: Header,
  tags: ['autodocs'],
  args: { onSearch: fn(), onInfo: fn(), onUser: fn(), onTabChange: fn() },
  parameters: {
    layout: 'fullscreen',
    design: { type: 'figma', url: FIGMA_URL },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Mobile: Story = {
  args: { breakpoint: 'mobile' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Logo 영역')).toBeTruthy();
    await expect(canvas.getByLabelText('검색')).toBeTruthy();
    await expect(canvas.getByLabelText('고객센터')).toBeTruthy();
    await expect(canvas.getByLabelText('프로필')).toBeTruthy();
  },
};

export const Web: Story = {
  args: { breakpoint: 'web', activeTab: 'games' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Logo 영역')).toBeTruthy();
    await expect(canvas.getByText('게임')).toBeTruthy();
    await expect(canvas.getByText('앱')).toBeTruthy();
    await expect(canvas.getByText('영화/TV')).toBeTruthy();
    await expect(canvas.getByText('도서')).toBeTruthy();
    await expect(canvas.getByText('키즈')).toBeTruthy();
  },
};

export const WebAppsActive: Story = {
  name: 'Web — 앱 탭 활성',
  args: { breakpoint: 'web', activeTab: 'apps' },
};

export const WebMoviesActive: Story = {
  name: 'Web — 영화/TV 탭 활성',
  args: { breakpoint: 'web', activeTab: 'movies' },
};

export const WebCustomTabs: Story = {
  name: 'Web — 커스텀 탭 목록',
  args: {
    breakpoint: 'web',
    tabs: [
      { label: '추천', value: 'recommended' },
      { label: '신규', value: 'new' },
      { label: '인기', value: 'popular' },
    ],
    activeTab: 'recommended',
  },
};

export const AllVariants: Story = {
  name: '전체 variant 비교',
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Header {...args} breakpoint="mobile" />
      <Header {...args} breakpoint="web" activeTab="games" />
    </div>
  ),
};
