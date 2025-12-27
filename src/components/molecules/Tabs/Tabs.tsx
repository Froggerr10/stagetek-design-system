import React, { useState } from 'react';
import './Tabs.css';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  defaultActiveId?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  defaultActiveId,
  onTabChange,
  className = ''
}) => {
  const [activeTab, setActiveTab] = useState(
    defaultActiveId || items[0]?.id || ''
  );

  const handleTabClick = (tabId: string) => {
    const tab = items.find(item => item.id === tabId);
    if (tab && !tab.disabled) {
      setActiveTab(tabId);
      onTabChange?.(tabId);
    }
  };

  const activeContent = items.find(item => item.id === activeTab)?.content;

  return (
    <div className={`stagetek-tabs ${className}`}>
      <div className="stagetek-tabs__header" role="tablist">
        {items.map((tab) => (
          <button
            key={tab.id}
            className={`stagetek-tabs__button ${
              activeTab === tab.id ? 'active' : ''
            } ${tab.disabled ? 'disabled' : ''}`}
            onClick={() => handleTabClick(tab.id)}
            disabled={tab.disabled}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        className="stagetek-tabs__content"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        id={`panel-${activeTab}`}
      >
        {activeContent}
      </div>
    </div>
  );
};