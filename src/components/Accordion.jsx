import { useState } from 'preact/hooks';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div class="accordion">
      {items.map((item, i) => (
        <div class="accordion-item" key={item.title}>
          <button
            class="accordion-header"
            aria-expanded={openIndex === i}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span class="marker">{openIndex === i ? '−' : '+'}</span>
            {item.title}
          </button>
          {openIndex === i && (
            <div class="accordion-body">{item.body}</div>
          )}
        </div>
      ))}
    </div>
  );
}