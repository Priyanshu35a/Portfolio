import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const events = [
  {
    date: "Feb 2026",
    title: "Hacktivate 2026",
    description:
      "Participant via GeeksforGeeks Student Chapter (GTBIT). Focused on collaborative software development.",
  },
  {
    date: "Jan 2026",
    title: "UIDAI Data Hackathon",
    description:
      "Conceptualized and developed a project idea named 'Aadhaar TrendLens'.",
  },
  {
    date: "Dec 2025",
    title: "EY Techathon 6.0",
    description:
      "Collaborated with Team NeuroNex to design and plan the 'PharmAgen' project.",
  },
];

const Experience = () => (
  <SectionWrapper id="experience" title="Hackathons & Experience">
    <div className="max-w-2xl mx-auto relative">
      {/* Vertical line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-primary/30 md:-translate-x-px" />

      {events.map((ev, i) => (
        <motion.div
          key={ev.title}
          initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
          className={`relative flex mb-12 ${
            i % 2 === 0 ? "md:justify-start" : "md:justify-end"
          }`}
        >
          {/* Dot */}
          <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full -translate-x-1.5 mt-2 animate-pulse-glow z-10" />

          <div className={`ml-12 md:ml-0 md:w-5/12 glass rounded-xl p-5 glow-border ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
            <span className="text-xs font-mono text-primary">{ev.date}</span>
            <h3 className="text-lg font-bold text-foreground mt-1">{ev.title}</h3>
            <p className="text-muted-foreground text-sm mt-2">{ev.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default Experience;
