import React, { useState } from 'react';
import './Accordion.css';

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
  defaultExpanded?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  className = ''
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(items.filter(item => item.defaultExpanded).map(item => item.id))
  );

  const toggleItem = (itemId: string) => {
    setExpandedItems(prev => {
      const newExpanded = new Set(prev);

      if (newExpanded.has(itemId)) {
        newExpanded.delete(itemId);
      } else {
        if (!allowMultiple) {
          newExpanded.clear();
        }
        newExpanded.add(itemId);
      }

      return newExpanded;
    });
  };

  return (
    <div className={`stagetek-accordion ${className}`}>
      {items.map((item) => {
        const isExpanded = expandedItems.has(item.id);

        return (
          <div key={item.id} className="stagetek-accordion__item">
            <button
              className={`stagetek-accordion__header ${isExpanded ? 'expanded' : ''}`}
              onClick={() => toggleItem(item.id)}
              aria-expanded={isExpanded}
              aria-controls={`content-${item.id}`}
            >
              <span className="stagetek-accordion__title">{item.title}</span>
              <span className="stagetek-accordion__icon">
                {isExpanded ? '−' : '+'}
              </span>
            </button>
            <div
              className={`stagetek-accordion__content ${isExpanded ? 'expanded' : ''}`}
              id={`content-${item.id}`}
              aria-hidden={!isExpanded}
            >
              <div className="stagetek-accordion__body">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};