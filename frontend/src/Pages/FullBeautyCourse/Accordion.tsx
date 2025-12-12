import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const Accordion = () => {
    const AccordionItem = ({
  title,
  content,
}: {
  title: string;
  content: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-4 text-left"
      >
        <span className="text-base font-medium text-black">{title}</span>
        {isOpen ? (
          <FiChevronUp className="text-xl text-primary" />
        ) : (
          <FiChevronDown className="text-xl text-primary" />
        )}
      </button>
      {isOpen && (
        <div className="pb-4 text-sm text-black/70 leading-relaxed">
          {content}
        </div>
      )}
    </div>
  );
};
  return (
    <div>
        <div className="space-y-2">
                <AccordionItem
                  title="1. Introduction to Full Beauty"
                  content="Overview of beauty industry, course structure, tools and safety."
                />
                <AccordionItem
                  title="2. Skincare & Facial Techniques"
                  content="Cleansing, exfoliation, masks, massage, skin analysis."
                />
                <AccordionItem
                  title="3. Hair Styling Basics"
                  content="Blow drying, straightening, curling, basic updos."
                />
                <AccordionItem
                  title="4. Professional Makeup Techniques"
                  content="Foundation, contouring, bridal makeup, eye looks."
                />
              </div>
    </div>
  )
}

export default Accordion;