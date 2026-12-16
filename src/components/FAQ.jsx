import { useState } from "react";
import { getConfigData } from "../data/configReader";
import Reveal from "./Reveal";

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="size-4 shrink-0 text-label transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      <path
        d="m6 3.5 4.5 4.5L6 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const LINK_CLASS =
  "text-fg underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-fg";

export default function FAQ() {
  const configData = getConfigData();
  const isAvailable = configData.status === "on";
  const [openIndex, setOpenIndex] = useState(null);
  const bookingLabel = configData.hireMeLink.replace(/^https?:\/\//, "");

  const items = [
    {
      question: "What do you build?",
      answer:
        "B2B web software. That covers SaaS MVPs, scalable front ends and responsive interfaces, built with React, Next.js, TypeScript, Tailwind CSS and Node.js.",
    },
    {
      question: "How do we get started?",
      answer: (
        <>
          Book a call at{" "}
          <a
            href={configData.hireMeLink}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            {bookingLabel}
          </a>
          , or email me what you are building, what you need and your timeline.
          I will read the details and reply with the next steps.
        </>
      ),
    },
    {
      question: "Where can I see your work?",
      answer:
        "The selected work above links to live projects and their source code. You can also browse more on GitHub at github.com/MuhammadTanveerAbbas.",
    },
    {
      question: isAvailable
        ? "Are you available for new projects?"
        : "Are you taking on new projects right now?",
      answer: isAvailable
        ? `Yes. I am currently open to new projects. Email ${configData.email} or book a call to talk about yours.`
        : `I am not taking on new projects at the moment. You can still email ${configData.email} to share what you have in mind.`,
    },
    {
      question: "Where are you based?",
      answer:
        "Faisalabad, Pakistan. I work remotely with teams and founders wherever they are.",
    },
    {
      question: "How can I contact you?",
      answer:
        "Email is the best way to reach me. You can also connect on LinkedIn or X through the links at the top of the page.",
    },
  ];

  return (
    <section id="faq" aria-labelledby="faq-label" className="pb-6 min-[810px]:pb-9">
      <div className="shell flex flex-col">
        <Reveal as="h2" id="faq-label" className="section-label">
          FAQ
        </Reveal>

        <Reveal as="div" delay={80} className="mt-2 min-[810px]:mt-3">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div key={item.question} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-3 py-3 text-left text-[14px] leading-[1.55] text-fg min-[810px]:gap-4 min-[810px]:py-3.5 min-[810px]:text-body-copy"
                  >
                    <span className="min-w-0 text-pretty">{item.question}</span>
                    <span className={isOpen ? "rotate-90" : ""}>
                      <Chevron />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  {...(isOpen ? {} : { inert: "" })}
                  className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`pb-3 pr-6 text-[14px] leading-[1.6] text-label transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] min-[810px]:pb-3.5 min-[810px]:pr-8 min-[810px]:text-body-copy ${
                        isOpen
                          ? "translate-y-0 opacity-100"
                          : "translate-y-1.5 opacity-0"
                      }`}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>

        <Reveal as="p" delay={140} className="mt-4 text-[14px] leading-[1.6] text-body min-[810px]:mt-5 min-[810px]:text-body-copy">
          Still have a question?{" "}
          <a href={`mailto:${configData.email}`} className={LINK_CLASS}>
            Ask me directly.
          </a>
        </Reveal>
      </div>
    </section>
  );
}
