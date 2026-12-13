import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
const steps = [
  [
    "See the whole picture",
    "We map how customers find you, how your team works and where progress slows down.",
  ],
  [
    "Find the unfair advantage",
    "We identify what you can offer that customers value and competitors struggle to replicate.",
  ],
  [
    "Build what matters",
    "We test the smallest useful version with the people who will use it.",
  ],
  [
    "Make it compound",
    "We leave your team with tools, training and a way to measure what improves.",
  ],
];
const questions = [
  [
    "What kind of organisations do you work with?",
    "We work with founders and leadership teams shaping a new offer, changing direction or scaling operations.",
  ],
  [
    "How do projects with The Managing Co. begin?",
    "Tell us about your challenge. We start with a conversation to agree on priorities, scope and timing.",
  ],
  [
    "Do you work on retainers or focused engagements?",
    "Both. A focused project suits a defined outcome. A retainer supports ongoing work with your team.",
  ],
  [
    "Where does AI fit into your approach?",
    "We look for repetitive tasks where automation saves time, then test the results with your team.",
  ],
  [
    "Can you work alongside our existing team?",
    "Yes. We work directly with your team and partners, sharing decisions and documentation as we go.",
  ],
];
export default function Rows({ faq = false }: { faq?: boolean }) {
  return (
    <Accordion
      type="single"
      collapsible
      className={"border-t " + (faq ? "border-white/15" : "border-black/15")}
    >
      {(faq ? questions : steps).map(([title, answer], i) => (
        <AccordionItem
          value={title}
          key={title}
          className={faq ? "border-white/15" : "border-black/15"}
        >
          <AccordionTrigger
            className={
              faq
                ? "gap-4 py-[max(20px,1.6vw)] text-[max(15px,1vw)] [&>svg]:text-signal"
                : "justify-start py-[max(24px,2vw)] text-[max(23px,3vw)] leading-tight tracking-[-.07em] [&>svg]:hidden"
            }
          >
            {!faq && <span className="meta mr-[4vw]">0{i + 1}</span>}
            {title}
            {!faq && <ArrowUpRight className="ml-auto !block shrink-0" />}
          </AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-7 text-base opacity-75">
            {answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
