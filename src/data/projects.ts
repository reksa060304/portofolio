export type Category = "Web" | "Mobile" | "UI";

export type Project = {
  id: number;
  slug: string;
  title: string;
  year: number;
  category: Category;
  color: string;
  summary: string;
  tech: string[];
};

const placeholder =
  "Deskripsi singkat proyek. Ganti dengan ceritamu: masalah yang dipecahkan, peranmu, dan hasilnya.";

export const projects: Project[] = [
  { id: 1, slug: "project-1", title: "Project 1", year: 2026, category: "Web", color: "#F7B6D8", summary: placeholder, tech: ["React", "Tailwind"] },
  { id: 2, slug: "project-2", title: "Project 2", year: 2026, category: "Mobile", color: "#7FA6E0", summary: placeholder, tech: ["React Native"] },
  { id: 3, slug: "project-3", title: "Project 3", year: 2026, category: "UI", color: "#CFE87A", summary: placeholder, tech: ["Figma"] },
  { id: 4, slug: "project-4", title: "Project 4", year: 2025, category: "Web", color: "#E7B98A", summary: placeholder, tech: ["React", "GSAP"] },
  { id: 5, slug: "project-5", title: "Project 5", year: 2025, category: "UI", color: "#DDD3F5", summary: placeholder, tech: ["Figma"] },
  { id: 6, slug: "project-6", title: "Project 6", year: 2025, category: "Web", color: "#F5E6A8", summary: placeholder, tech: ["React", "Supabase"] },
];