import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const categories = [
  {
    title: "Languages",
    skills: ["Python", "C", "C++", "Java", "R"],
  },
  {
    title: "Web Development",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "Full Stack (MERN)"],
  },
  {
    title: "Data & AI",
    skills: ["Machine Learning", "Data Analysis", "Matplotlib"],
  },
  {
    title: "Core Fundamentals",
    skills: ["Data Structures and Algorithms"],
  },
];

const Skills = () => (
  <SectionWrapper id="skills" title="Technical Skills">
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="glass rounded-xl p-6 glow-border"
        >
          <h3 className="text-primary font-semibold text-lg mb-4">{cat.title}</h3>
          <div className="flex flex-wrap gap-2">
            {cat.skills.map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-medium cursor-default animate-float"
                style={{ animationDelay: `${Math.random() * 2}s` }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default Skills;
