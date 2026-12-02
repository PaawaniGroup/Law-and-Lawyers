/** Questions and answers as native <details>: keyboard accessible and works without JavaScript. */
export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-rule">
      {faqs.map((f) => (
        <details key={f.q} className="faq-item border-b border-rule">
          <summary>
            <span className="t-h3 !text-[1.15rem] !leading-snug sm:!text-[1.3rem]">{f.q}</span>
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <p className="t-body ink-2 max-w-[68ch] pb-6 pr-10">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
