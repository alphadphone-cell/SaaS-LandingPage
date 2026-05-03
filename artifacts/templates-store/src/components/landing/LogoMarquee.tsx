import { motion } from "framer-motion";

const tools = [
  "Notion",
  "•",
  "Google Sheets",
  "•",
  "Obsidian",
  "•",
  "Airtable",
  "•",
  "ClickUp",
  "•",
  "Linear",
  "•",
  "Figma",
  "•",
  "Cron"
];

export function LogoMarquee() {
  return (
    <div className="py-8 border-y border-border/40 bg-muted/20 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
      
      <div className="flex items-center gap-4 text-center max-w-7xl mx-auto mb-6">
        <div className="h-[1px] flex-1 bg-border/50"></div>
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest px-4">
          Works seamlessly with your stack
        </span>
        <div className="h-[1px] flex-1 bg-border/50"></div>
      </div>

      <div className="flex w-[200%] animate-marquee">
        <div className="flex w-1/2 justify-around items-center">
          {tools.map((tool, i) => (
            <span 
              key={i} 
              className={`text-xl md:text-2xl font-display font-medium ${
                tool === "•" ? "text-primary/40" : "text-foreground/70"
              }`}
            >
              {tool}
            </span>
          ))}
        </div>
        <div className="flex w-1/2 justify-around items-center">
          {tools.map((tool, i) => (
            <span 
              key={`dup-${i}`} 
              className={`text-xl md:text-2xl font-display font-medium ${
                tool === "•" ? "text-primary/40" : "text-foreground/70"
              }`}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
