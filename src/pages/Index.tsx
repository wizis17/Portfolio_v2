import { useEffect } from "react";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Code, GraduationCap, Github, Globe, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const focusAreas = [
  {
    title: "Web Development",
    description:
      "Skilled in building responsive and user-friendly web applications using modern frameworks and technologies.",
    icon: Globe,
  },
  {
    title: "Computer Science",
    description: "Strong foundation in data structures and algorithms, and programming principles.",
    icon: GraduationCap,
  },
  {
    title: "Backend Development",
    description: "Experienced in building modern, responsive web applications-backend using Laravel & PHP.",
    icon: Code,
  },
];

const featuredProjects = [
  {
    title: "DepGuard Scanner",
    description:
      "A web-based dependency vulnerability scanner for Node.js projects. Upload package.json and package-lock.json, and DepGuard resolves every direct and transitive dependency, checks it against the OSV vulnerability database, and shows prioritized findings with severity, affected ranges, and fixed versions.",
    image: "/uploads/project_11.svg",
    tags: ["React", "TypeScript", "Express", "PostgreSQL"],
    link: "/projects",
    code: "https://github.com/wizis17/DepGuard-scanner",
  },
  {
    title: "Flux. Store",
    description:
      "A full-stack e-commerce storefront and admin dashboard for a football jersey brand, built with Next.js 14, TypeScript, and Supabase. Ships with dual payments — Stripe for cards and Bakong KHQR for Cambodian QR payments — plus Telegram order notifications and a size × color variant matrix.",
    image: "/uploads/project_1.png",
    tags: ["TypeScript", "PLpgSQL"],
    link: "/projects",
    code: "https://github.com/wizis17/MY-STORE_v2",
  },
  {
    title: "Bobbie-Classroom",
    description:
      "A comprehensive classroom management platform that empowers educators and students with intuitive tools for teaching, learning, and collaboration. Built with React, TypeScript, Tailwind CSS, and Supabase.",
    image: "/uploads/project_7.png",
    tags: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    link: "/projects",
    code: "https://github.com/wizis17/Bobbie-Classroom",
  },
];

const experience = [
  { title: "IT Engineering (ITE)", meta: "Royal University of Phnom Penh · 2024 – Present" },
  { title: "Full-stack Developer", meta: "Internship · Jul 2026 – Present" },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45, delay, ease: "easeOut" },
});

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <HeroSection />

      {/* About Section */}
      <section className="page-container py-12 md:py-14">
        <motion.div {...reveal()} className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Who I Am</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            I'm a IT Engineering student specializing Software development. Passionate about programming, AI
            integration, web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {focusAreas.map(({ title, description, icon: Icon }, index) => (
            <motion.div key={title} {...reveal(0.06 * (index + 1))} className="surface p-6">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary">
                <Icon className="h-5 w-5 text-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div {...reveal(0.2)} className="mt-8">
          <Link to="/about" className="btn-primary">
            More About Me
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section className="page-container py-12 md:py-14" id="projects">
        <motion.div {...reveal()} className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Featured Projects</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              A selection of my recent web development and programming projects.
            </p>
          </div>
          <Link to="/projects" className="btn-outline group">
            View All Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              {...reveal(index * 0.06)}
              className="surface surface-hover group flex flex-col overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-border bg-secondary">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
                <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between pt-5 text-sm font-medium">
                  <Link
                    to={project.link}
                    className="inline-flex items-center gap-1 text-foreground underline-offset-4 hover:underline"
                  >
                    View Details
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Github className="h-4 w-4" />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* About · Experience · Contact */}
      <section className="page-container py-12 md:py-14" id="contact">
        <div className="grid grid-cols-1 gap-12 border-t border-border pt-14 md:grid-cols-3 md:gap-10">
          <motion.div {...reveal()}>
            <h2 className="section-title mb-5">About</h2>
            <div className="flex items-start gap-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                I'm an IT Engineering student at the Royal University of Phnom Penh, specializing in
                software development. I enjoy building web apps end to end, from the database to the
                last pixel, and exploring how AI can make them more useful.
              </p>
              <img
                src="/uploads/me.jpg"
                alt=""
                className="h-14 w-14 shrink-0 rounded-full border border-border object-cover"
              />
            </div>
            <Link
              to="/about"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              More about me
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div {...reveal(0.06)}>
            <h2 className="section-title mb-5">Experience</h2>
            <ol className="relative space-y-6 border-l border-border pl-6">
              {experience.map((item) => (
                <li key={item.title} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-muted-foreground/60" />
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{item.meta}</p>
                </li>
              ))}
            </ol>
          </motion.div>

          <motion.div {...reveal(0.12)}>
            <h2 className="section-title mb-5">Contact</h2>
            <p className="text-2xl font-semibold leading-tight tracking-tight text-foreground">
              Let's build
              <br />
              something useful.
            </p>
            <Link to="/contact" className="btn-primary mt-5 w-full">
              <Mail className="h-4 w-4" />
              Contact
            </Link>
            <a
              href="https://github.com/wizis17/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
