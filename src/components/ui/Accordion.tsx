import React from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  q: string;
  a: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openItems, setOpenItems] = React.useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={index} className="bg-white border border-gray-200 rounded-lg">
          <button
            className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors"
            onClick={() => toggleItem(index)}
          >
            <span className="font-semibold text-gray-900">{item.q}</span>
            <ChevronDown 
              className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                openItems.has(index) ? 'transform rotate-180' : ''
              }`} 
            />
          </button>
          {openItems.has(index) && (
            <div className="px-6 pb-4 text-gray-600">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;