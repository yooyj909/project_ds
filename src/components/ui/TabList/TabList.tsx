import { Tab } from '../Tab';

export interface TabItem {
  label: string;
  value: string;
}

export interface TabListProps {
  items: TabItem[];
  activeValue: string;
  onChange?: (value: string) => void;
}

export function TabList({ items, activeValue, onChange }: TabListProps) {
  return (
    <div role="tablist" className="flex items-center">
      {items.map((item) => (
        <Tab
          key={item.value}
          label={item.label}
          active={item.value === activeValue}
          onClick={() => onChange?.(item.value)}
        />
      ))}
    </div>
  );
}
