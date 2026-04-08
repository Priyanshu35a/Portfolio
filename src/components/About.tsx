import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const About = () => (
  <SectionWrapper id="about" title="About Me">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto glass rounded-xl p-8 md:p-12 glow-border"
    >
      <p className="text-foreground/90 leading-relaxed text-base md:text-lg">
        I am an engineering student with a strong interest in Data Science and problem-solving. I enjoy working with data to extract meaningful insights and build data-driven solutions. I actively practice Data Structures and Algorithms in C++, which has strengthened my logical thinking. Additionally, my experience with the MERN stack allows me to develop and deploy complete, full-stack applications. I am continuously learning new tools in Data Science and Machine Learning to grow as a technical professional.
      </p>
    </motion.div>
  </SectionWrapper>
);

export default About;
