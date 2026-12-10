
import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedText } from "@/components/AnimatedText";
import { BookOpen, BriefcaseBusiness, HandHeart } from "lucide-react";
import EducationCard from "@/components/EducationCard";
import CertificationCard from "@/components/CertificationCard";

const Academics = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Course");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const education = [
    {
      id: 1,
      institution: "Royal University of Phnom Penh",
      degree: "Bachelor of Information Technology Engineering (ITE)",
      field: "Computer Science & Engineering (Specialization in AI & ML)",
      duration: "2024 - Present",
      location: "Phnom Penh, Cambodia",
      cgpa: "In Progress",
      details: [
        "Specializing in Software & Web Development",
        "Key courses include Data Structures and Algorithms, Machine Learning",
        "Actively participating in research projects related to Machine Learning and AI"
      ]
    },
    {
      id: 3,
      institution: "Kompong Speu High School",
      degree: "High School",
      field: "Science",
      duration: "2020 - 2023",
      location: "Kompong Speu, Cambodia",
      grade: "C",
      details: [
        "Strong foundation in Science",
        "Studied foundations of Mathematics"
      ]
    }
  ];

  const certifications = [
    {
      id: 1,
      name: "Python Programming",
      issuer: "IT Center",
      date: "2024",
      description: "Comprehensive course covering Coding & Programming by Python.",
      category: "Course"
    },
    {
      id: 2,
      name: "C & C++ Programming",
      issuer: "Addbook",
      date: "2024",
      description: "In-depth course on C and C++ programming languages, focusing on concepts (OOP).",
      category: "Course"
    },
    {
      id: 3,
      name: "ASEAN Data Science Explorers",
      issuer: "ASEAN Foundation",
      date: "2025",
      description: "Enablement Session - SAP Analytics Cloud training Session .",
      category: "Course"
    },
    {
      id: 4,
      name: "Cambodia Robotics Olympiad",
      issuer: "STEM",
      date: "2025",
      description: "",
      category: "Volunteer"
    },
    {
      id: 5,
      name: "Prompt Engineering Guide",
      issuer: "OpenAI",
      date: "2025",
      description: "The Prompt Engineering Guide is a project by DAIR.AI. It aims to educate researchers and practitioners about prompt engineering, context engineering, RAG, and AI Agents.",
      category: "Course"
    },
    {
      id: 6,
      name: "EU-Manpower",
      issuer: "Team2",
      date: "2025",
      description: "",
      category: "volunteer"
    },
    {
      id: 7,
      name: "CamSTEMFest",
      issuer: "STEM",
      date: "2026",
      description: "",
      category: "volunteer"
    },
    {
      id: 8,
      name: "ICIA",
      issuer: "STEM",
      date: "2026",
      description: "",
      category: "volunteer"
    },
    {
      id: 9,
      name: "Software Developer Intern",
      issuer: "Startup company",
      date: "July 2026 – Present",
      description:
        "Contributing to an HR management system: payroll workflows, salary setup, monthly incentives, payroll history, and dashboard/navigation improvements, collaborating through Git branches and pull requests.",
      category: "Job"
    },
  ];

  const categories = ["Course", "Job", "Volunteer"];

  const categoryIcons = {
    Course: BookOpen,
    Job: BriefcaseBusiness,
    Volunteer: HandHeart,
  };

  const filteredCertifications = certifications.filter(
    cert => cert.category.toLowerCase() === selectedCategory.toLowerCase()
  );

  const courseHighlights = [
    "Data Structures and Algorithms",
    "Machine Learning",
    "Artificial Intelligence",
    "Database Management Systems",
    "Computer Networks",
    "Operating Systems",
    "Web Technologies",
    "Software Engineering",
  ];

  return (
    <Layout>
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-8 leading-relaxed">
              Education{""}
              <span className="inline-block rounded-lg border border-border bg-card text-foreground px-3 py-1">Background</span>{" "}
            </h1>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-muted-foreground">
                My academic journey, courses, and educational achievements that have shaped my technical expertise.
              </p>
            </div>
          </motion.div>

          {/* Education Cards */}
          <div className="mb-24">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl font-bold mb-12 text-center"
            >
              Education
            </motion.h2>

            <ol className="relative mx-auto max-w-3xl space-y-6 border-l border-border pl-6 md:pl-8">
              {education.map((edu) => (
                <li key={edu.id} className="relative">
                  <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-background bg-foreground/70 md:-left-[39px]" />
                  <EducationCard
                    institution={edu.institution}
                    degree={edu.degree}
                    field={edu.field}
                    duration={edu.duration}
                    location={edu.location}
                    cgpa={edu.cgpa}
                    grade={edu.grade}
                    details={edu.details}
                  />
                </li>
              ))}
            </ol>
          </div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-center">Certifications</h2>
            
            {/* Filter Buttons */}
            <div className="flex justify-center mb-12">
              <div className="inline-flex flex-wrap gap-3 rounded-lg bg-card border border-border p-2">
                {categories.map((category) => (
                  (() => {
                    const Icon = categoryIcons[category as keyof typeof categoryIcons];
                    return (
                      <motion.button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`inline-flex items-center gap-2 px-6 py-2 text-sm font-medium transition-all ${
                          selectedCategory === category
                            ? "rounded-lg bg-secondary text-foreground border border-border"
                            : "text-muted-foreground rounded-lg border border-border hover:text-foreground hover:border-foreground/30 hover:bg-card"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{category}</span>
                      </motion.button>
                    );
                  })()
                ))}
              </div>
            </div>
            
            <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
            {selectedCategory === "Volunteer" ? (
              <ul className="mx-auto max-w-2xl divide-y divide-border rounded-2xl border border-border bg-card">
                {[...filteredCertifications]
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .map((cert) => (
                    <li key={cert.id} className="flex items-center gap-4 px-5 py-4">
                      <div className="shrink-0 rounded-lg border border-border bg-secondary p-2">
                        <HandHeart className="h-4 w-4 text-foreground" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-foreground">{cert.name}</h3>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      </div>
                      {cert.date && (
                        <span className="shrink-0 rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
                          {cert.date}
                        </span>
                      )}
                    </li>
                  ))}
              </ul>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredCertifications.map((cert, index) => (
                  <CertificationCard 
                    key={cert.id}
                    name={cert.name}
                    issuer={cert.issuer}
                    date={cert.date}
                    description={cert.description}
                    index={index}
                  />
                ))}
              </div>
            )}
            
            {filteredCertifications.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No certifications found in this category.
              </div>
            )}
            </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Academics;
