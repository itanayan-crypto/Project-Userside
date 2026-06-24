import { useState } from 'react';
import { ChevronDownIcon } from '../components/icons';
import faq from '../data/faq';

function HelpPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <h1>Help</h1>
      <div className="section-gap">
        {faq.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div className={`faq-item${isOpen ? ' open' : ''}`} key={item.q}>
              <button className="faq-q" onClick={() => setOpenIndex(isOpen ? -1 : index)}>
                {item.q}
                <ChevronDownIcon />
              </button>
              <div className="faq-a">{item.a}</div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default HelpPage;
