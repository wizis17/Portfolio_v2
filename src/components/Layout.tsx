import { ReactNode } from "react";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import ScrollToTop from "./ScrollToTop";

interface LayoutProps {
  children: ReactNode;
}

const socials = [
  { href: "https://github.com/wizis17/", label: "GitHub", icon: Github },
  { href: "https://t.me/xiaochen_17", label: "Telegram", icon: Send },
  { href: "https://www.linkedin.com/in/tang-kavtheng-3a6b30362/", label: "LinkedIn", icon: Linkedin },
  { href: "mailto:tangkavtheng@gmail.com", label: "Email", icon: Mail },
];

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-grow">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </main>

      <footer className="mt-16">
        <div className="page-container">
          <div className="flex flex-col items-start justify-between gap-6 border-t border-border py-8 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} KavThenG. Built with care.
            </p>
            <div className="flex items-center gap-1">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
      <ScrollToTop />
    </div>
  );
};

export default Layout;
