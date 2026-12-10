import { motion, useReducedMotion } from "framer-motion";

type TokenKind = "kw" | "var" | "key" | "str" | "bool" | "punc";
type Line = { indent?: number; tokens: [string, TokenKind][] };

const lines: Line[] = [
  { tokens: [["const ", "kw"], ["theng", "var"], [" = {", "punc"]] },
  { indent: 1, tokens: [["role", "key"], [": ", "punc"], ['"Full-stack dev"', "str"], [",", "punc"]] },
  { indent: 1, tokens: [["based", "key"], [": ", "punc"], ['"Phnom Penh, KH"', "str"], [",", "punc"]] },
  { indent: 1, tokens: [["stack", "key"], [": [", "punc"], ['"React"', "str"], [", ", "punc"], ['"Next.js"', "str"], [",", "punc"]] },
  { indent: 2, tokens: [['"Supabase"', "str"], [", ", "punc"], ['"Python"', "str"], ["],", "punc"]] },
  { indent: 1, tokens: [["focus", "key"], [": ", "punc"], ['"Web apps + AI"', "str"], [",", "punc"]] },
  { indent: 1, tokens: [["openToWork", "key"], [": ", "punc"], ["true", "bool"], [",", "punc"]] },
  { tokens: [["};", "punc"]] },
];

const tokenClass: Record<TokenKind, string> = {
  kw: "text-[#8250df] dark:text-[#d2a8ff]",
  var: "text-foreground",
  key: "text-[#0550ae] dark:text-[#79c0ff]",
  str: "text-[#116329] dark:text-[#7ee787]",
  bool: "text-[#cf222e] dark:text-[#ff7b72]",
  punc: "text-muted-foreground",
};

const HeroCodeCard = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="surface w-full overflow-hidden text-left md:w-[18.5rem]"
      role="img"
      aria-label="Code snippet describing ThenG: full-stack developer based in Phnom Penh, working with React, Next.js, Supabase and Python, focused on web apps and AI, open to work."
    >
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-border bg-secondary/50 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="rounded-md bg-card px-2 py-0.5 font-mono text-xs text-muted-foreground">theng.ts</span>
      </div>

      {/* Code */}
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-[1.75]" aria-hidden>
        {lines.map((line, i) => (
          <motion.div
            key={i}
            className="flex"
            initial={reduceMotion ? false : { opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: 0.35 + i * 0.09, ease: "easeOut" }}
          >
            <span className="mr-4 w-4 shrink-0 select-none text-right text-muted-foreground/50">{i + 1}</span>
            <span style={{ paddingLeft: `${(line.indent ?? 0) * 1.25}rem` }}>
              {line.tokens.map(([text, kind], j) => (
                <span key={j} className={tokenClass[kind]}>
                  {text}
                </span>
              ))}
              {i === lines.length - 1 && <span className="cyber-cursor text-foreground">▍</span>}
            </span>
          </motion.div>
        ))}
      </pre>
    </div>
  );
};

export default HeroCodeCard;
