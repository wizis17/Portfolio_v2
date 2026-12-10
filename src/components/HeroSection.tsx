import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import HeroCodeCard from "./HeroCodeCard";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: "easeOut" },
});

const HeroSection = () => {
  return (
    <section className="page-container pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="flex flex-col items-start gap-10 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="max-w-2xl md:min-w-0 md:flex-1">
          <motion.h1
            {...fadeUp(0)}
            className="text-[2.5rem] font-bold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl md:text-[3.5rem]"
          >
             I'm ThenG.
            <br />
            I build reliable <br />
            software.
          </motion.h1>

          <motion.p {...fadeUp(0.08)} className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            IT Engineering student and full-stack developer focused on web applications,
            clean interfaces, and practical AI integrations.
          </motion.p>

          <motion.div {...fadeUp(0.16)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/projects" className="btn-primary">
              View Projects
            </Link>
            <Link to="/contact" className="btn-outline">
              Get in Touch
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="flex w-full flex-col items-start gap-4 md:w-auto md:items-center md:gap-5"
        >
          <HeroCodeCard />
          <span className="hud-badge">
            <span className="status-dot" />
            Open to opportunities
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
