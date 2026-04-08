import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import HeroScene from "./HeroScene";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D background */}
      <div className="absolute inset-0 opacity-60">
        <HeroScene />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-primary font-mono text-sm mb-4 tracking-widest uppercase"
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-5xl md:text-7xl font-extrabold mb-4 glow-text gradient-text"
        >
          Priyanshu Yadav
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-3"
        >
          Computer Science Engineering Student | Data Science Enthusiast | Full Stack Developer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-sm md:text-base text-muted-foreground/80 max-w-xl mx-auto mb-8"
        >
          Passionate about leveraging the MERN stack, Machine Learning, and Data Analytics to build intelligent, data-driven solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 glow-border font-semibold"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            <ArrowDown className="mr-2 h-4 w-4" /> View My Work
          </Button>
          <a
            href="mailto:priyanshuyadav56a@gmail.com"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-primary/40 text-primary hover:bg-primary/10")}
          >
            <Mail className="mr-2 h-4 w-4" /> Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
