import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { faqdata } from "../../constants/FAQData";
import PageHero from "../../components/PageHero/PageHero";
import { CloudyImg } from "../../constants/images";

type AccordionItemProps = {
  question: string;
  answer: string;
};

const AccordionItem = ({ question, answer }: AccordionItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-full flex justify-between items-center py-4 text-left"
      >
        <span className="text-base font-medium text-black">{question}</span>
        {isOpen ? (
          <FiChevronUp className="text-xl text-primary" />
        ) : (
          <FiChevronDown className="text-xl text-primary" />
        )}
      </button>
      {isOpen && (
        <div className="pb-4 text-sm text-black/70 leading-relaxed">{answer}</div>
      )}
    </div>
  );
};

const FAQ = () => {
  return (
    <>
    <PageHero   
        title="Frequently Asked"
        subtitle="Questions"
        backgroundImage={CloudyImg}
      />
    <section className="py-20 bg-gray-50 max-w-3xl mx-auto px-6">
      <h2 className="text-4xl font-extrabold text-secondary mb-12 text-center">
        Frequently Asked Questions
      </h2>
      <div className="space-y-2">
        {faqdata.map(({ question, answer }, idx) => (
          <AccordionItem key={idx} question={question} answer={answer} />
        ))}
      </div>
    </section>
    </>
  );
};

export default FAQ;
