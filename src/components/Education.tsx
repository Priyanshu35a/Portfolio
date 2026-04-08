import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { GraduationCap, Award } from "lucide-react";

const certs = [
  "AI-Machine Learning Engineer Certificate",
  "The Ultimate Job Ready Data Science Course",
  "Python Bootcamp",
  "Full Stack Web Development (MERN)",
];

const Education = () => (
  <SectionWrapper id="education" title="Education & Certifications">
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-xl p-6 glow-border"
      >
        <div className="flex items-center gap-3 mb-4">
          <GraduationCap className="h-6 w-6 text-primary" />
          <h3 className="text-lg font-bold text-foreground">Education</h3>
        </div>
        <p className="text-foreground font-medium">Bachelor of Technology in Computer Science</p>
        <p className="text-muted-foreground text-sm mt-1">
          Guru Tegh Bahadur Institute Of Technology (GGSIPU)
        </p>
        <p className="text-muted-foreground text-xs mt-1">Aug 2023 – June 2027</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="glass rounded-xl p-6 glow-border"
      >
        <div className="flex items-center gap-3 mb-4">
          <Award className="h-6 w-6 text-primary" />
          <h3 className="text-lg font-bold text-foreground">Certifications</h3>
        </div>
        <ul className="space-y-2">
          {certs.map((c) => (
            <li key={c} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              {c}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </SectionWrapper>
);

export default Education;
