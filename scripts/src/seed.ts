import { db, products } from "@workspace/db";

const productSeed = [
  {
    id: "life-os",
    name: "Notion Life OS",
    description:
      "The ultimate all-in-one life management system. Track goals, projects, tasks, and resources in one connected workspace.",
    price: 49,
    tool: "Notion",
    image: "/images/products/life-os.png",
    accentRgb: "139,92,246",
    features: ["PARA Method integration", "Daily & Weekly reviews", "Project management", "Resource library"],
    active: true,
  },
  {
    id: "habit-tracker",
    name: "Habit Tracker Pro",
    description:
      "A wildly powerful Google Sheets tracker with automated analytics, streak calculation, and beautiful heatmap charts.",
    price: 29,
    tool: "Google Sheets",
    image: "/images/products/habit-tracker.png",
    accentRgb: "16,185,129",
    features: ["Automated dashboards", "Heatmap visualizations", "Mobile-friendly input", "Yearly overview"],
    active: true,
  },
  {
    id: "mood-journal",
    name: "Mood & Energy Journal",
    description:
      "Understand your mental state. A daily journal with guided reflection prompts and energy level correlation.",
    price: 24,
    tool: "Notion",
    image: "/images/products/mood-journal.png",
    accentRgb: "245,158,11",
    features: ["Daily prompts", "Energy vs Mood charts", "Trigger tracking", "Weekly summaries"],
    active: true,
  },
  {
    id: "focus-dashboard",
    name: "Focus Dashboard",
    description:
      "Your productivity command center. Time blocking, priority matrix, and deep work timers built right in.",
    price: 39,
    tool: "Notion",
    image: "/images/products/focus-dashboard.png",
    accentRgb: "244,63,94",
    features: ["Eisenhower matrix", "Pomodoro tracker", "Time blocking schedule", "Distraction log"],
    active: true,
  },
  {
    id: "bundle",
    name: "The Master Bundle",
    description: "All 4 templates at a steep discount. Everything you need to organize your life and do deep work.",
    price: 99,
    tool: "Notion + Google Sheets",
    image: "/images/products/life-os.png",
    accentRgb: "139,92,246",
    features: [
      "Notion Life OS ($49 value)",
      "Habit Tracker Pro ($29 value)",
      "Focus Dashboard ($39 value)",
      "Mood & Energy Journal ($24 value)",
      "Discord community access",
      "Lifetime updates",
      "Priority support",
    ],
    active: true,
  },
];

async function seed() {
  console.log("Seeding products...");
  for (const product of productSeed) {
    await db
      .insert(products)
      .values(product)
      .onConflictDoUpdate({
        target: products.id,
        set: {
          name: product.name,
          description: product.description,
          price: product.price,
          tool: product.tool,
          image: product.image,
          accentRgb: product.accentRgb,
          features: product.features,
          active: product.active,
        },
      });
    console.log(`  ✓ ${product.name}`);
  }
  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
