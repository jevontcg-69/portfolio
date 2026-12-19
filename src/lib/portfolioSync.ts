import { createClient } from "@/lib/supabase/client";
import {
  QUEST_PROJECTS,
  JOURNEY_NODES,
  TROPHY_ITEMS,
  QuestProject,
  JourneyNode,
  TrophyItem,
} from "@/data/portfolioData";

const IGNORED_LEGACY_JOURNEY_IDS = new Set([
  "78e3301e-c941-4a96-b9ca-d73e554967b7", // Merged into Foundation & Cambridge IGCSE chapter
]);

export async function fetchSyncedProjects(): Promise<QuestProject[]> {
  try {
    const supabase = createClient();
    if (!supabase?.from) return QUEST_PROJECTS;

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("display_order", { ascending: true });

    if (error || !Array.isArray(data) || data.length === 0) {
      return QUEST_PROJECTS;
    }

    const knownSupabaseIds = new Set(
      QUEST_PROJECTS.map((p) => p.supabaseId).filter(Boolean)
    );

    const extraProjects: QuestProject[] = data
      .filter((row: any) => !knownSupabaseIds.has(row.id))
      .map((row: any) => ({
        id: row.id,
        supabaseId: row.id,
        title: row.title || "Untitled Project",
        rpgQuestName: `Custom Quest: ${row.title || "New Deployment"}`,
        questType: "Guild Contract",
        rank: "A-RANK",
        category:
          row.category === "Data Analysis"
            ? "R&D & Data Science"
            : row.category === "Automation"
            ? "Enterprise Systems"
            : "Web & Full-Stack",
        clientOrOrg: row.category || "Project Delivery",
        period: row.created_at
          ? new Date(row.created_at).getFullYear().toString()
          : "Recent",
        status: row.demo_link ? "LIVE" : "OPEN SOURCE",
        summary: row.description || "",
        description: row.description || "",
        challenge: "Custom project managed via live Supabase Admin Dashboard.",
        architecture: row.tech_stack || [],
        impactLoot: ["Live Database Synced"],
        tech_stack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
        image_url: row.image_url || null,
        visualTheme: "portfolio",
        demo_link: row.demo_link || null,
        github_link: row.github_link || null,
        featured: true,
      }));

    return [...QUEST_PROJECTS, ...extraProjects];
  } catch {
    return QUEST_PROJECTS;
  }
}

export async function fetchSyncedJourney(): Promise<JourneyNode[]> {
  try {
    const supabase = createClient();
    if (!supabase?.from) return JOURNEY_NODES;

    const { data, error } = await supabase
      .from("journey")
      .select("*")
      .order("order", { ascending: false });

    if (error || !Array.isArray(data) || data.length === 0) {
      return JOURNEY_NODES;
    }

    const knownIds = new Set([
      ...JOURNEY_NODES.map((j) => j.supabaseId).filter(Boolean),
      ...IGNORED_LEGACY_JOURNEY_IDS,
    ]);

    const extraNodes: JourneyNode[] = data
      .filter((row: any) => !knownIds.has(row.id))
      .map((row: any, idx: number) => ({
        id: row.id,
        supabaseId: row.id,
        eraType: "career",
        rpgChapter: `BONUS CHAPTER • MILESTONE`,
        title: row.title,
        organization: row.subtitle,
        location: "",
        year: row.year,
        status: String(row.year).toLowerCase().includes("present")
          ? "ACTIVE"
          : "COMPLETED",
        summary: `${row.title} at ${row.subtitle}.`,
        highlights: [],
        loot: [row.year],
        order: row.order ?? 10 + idx,
      }));

    return [...extraNodes, ...JOURNEY_NODES];
  } catch {
    return JOURNEY_NODES;
  }
}

export async function fetchSyncedTrophies(): Promise<TrophyItem[]> {
  try {
    const supabase = createClient();
    if (!supabase?.from) return TROPHY_ITEMS;

    const { data, error } = await supabase
      .from("achievements")
      .select("*")
      .order("date", { ascending: false });

    if (error || !Array.isArray(data) || data.length === 0) {
      return TROPHY_ITEMS;
    }

    const knownIds = new Set(
      TROPHY_ITEMS.map((t) => t.supabaseId).filter(Boolean)
    );

    const extraTrophies: TrophyItem[] = data
      .filter((row: any) => !knownIds.has(row.id))
      .map((row: any) => ({
        id: row.id,
        supabaseId: row.id,
        title: row.title,
        rpgTitle: row.title,
        rarity: "Epic",
        issuer: "Verified Milestone",
        date: row.date || new Date().toISOString(),
        displayDate: row.date
          ? new Date(row.date).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })
          : "Recent",
        type: row.type || "award",
        description: row.description || "",
        image_url: row.image_url || null,
      }));

    return [...TROPHY_ITEMS, ...extraTrophies];
  } catch {
    return TROPHY_ITEMS;
  }
}
