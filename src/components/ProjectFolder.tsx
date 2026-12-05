import { useNavigate } from "react-router";
import FolderFloat from "@/components/FolderFloat";
import { projects, type Category } from "@/data/projects";

const folders: { category: Category; label: string; back: string; front: string }[] = [
  { category: "Web", label: "Web", back: "#E58BB8", front: "#F7B6D8" },
  { category: "Mobile", label: "Mobile", back: "#5F8BCB", front: "#7FA6E0" },
  { category: "UI", label: "Figma", back: "#A9C95A", front: "#CFE87A" },
];

export function ProjectFolders() {
  const navigate = useNavigate();

  return (
    <div className="grid gap-x-8 gap-y-32 pt-28 sm:grid-cols-3 sm:gap-y-0">
      {folders.map((f) => {
        const list = projects
          .filter((p) => p.category === f.category)
          .map((p) => ({ label: p.title, value: p.slug }));

        // folder kosong tetap tampil, supaya tidak error
        const items = list.length > 0 ? list : [{ label: "Coming soon", value: "" }];

        return (
          <div key={f.category} className="flex justify-center">
            <FolderFloat
              items={items}
              label={f.label}
              sublabel={`${list.length} ${list.length === 1 ? "project" : "projects"}`}
              trigger="click"
              onSelect={(slug) => {
                if (slug) navigate(`/projects/${slug}`);
              }}
              folderColor={f.back}
              frontColor={f.front}
              paperColor="#ffffff"
              itemColor="#ffffff"
              itemTextColor="#0B0B0B"
              labelColor="#0B0B0B"
              width={280}
              height={200}
              radius={20}
              spread={160}
            />
          </div>
        );
      })}
    </div>
  );
}