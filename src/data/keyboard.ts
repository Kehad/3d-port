import {
  siJavascript,
  siTypescript,
  siHtml5,
  siCss3,
  siReact,
  siVuedotjs,
  siNextdotjs,
  siTailwindcss,
  siNodedotjs,
  siExpress,
  siGraphql,
  siWordpress,
  siGit,
  siGithub,
  siDocker,
  siNpm,
  siAmazonaws,
  siNginx,
  siLinux,
} from "simple-icons";
export type Keycap = {
  id: string;
  label: string;
  color: string;
  icon?: string;
  colSpan?: number;
  accent?: boolean;
  empty?: boolean;
};
export const keyboardGrid: Keycap[][] = [
  [
    { id: "js", label: "JS", icon: "javascript", color: "f7df1e" },
    { id: "ts", label: "TS", icon: "typescript", color: "3178c6" },
    { id: "html", label: "H5", icon: "html5", color: "e34f26" },
    { id: "css", label: "C3", icon: "css3", color: "1572b6" },
    { id: "react", label: "Re", icon: "react", color: "61dafb" },
    { id: "vue", label: "Vu", icon: "vuedotjs", color: "4fc08d" },
  ],
  [
    { id: "next", label: "Nx", icon: "nextdotjs", color: "ffffff" },
    { id: "tailwind", label: "Tw", icon: "tailwindcss", color: "06b6d4" },
    { id: "node", label: "No", icon: "nodedotjs", color: "339933" },
    { id: "express", label: "Ex", icon: "express", color: "ffffff" },
    { id: "graphql", label: "GQ", icon: "graphql", color: "e10098" },
    { id: "wp", label: "WP", icon: "wordpress", color: "21759b" },
  ],
  [
    { id: "git", label: "Git", icon: "git", color: "f05032" },
    { id: "github", label: "GH", icon: "github", color: "ffffff" },
    { id: "docker", label: "Dk", icon: "docker", color: "2496ed" },
    { id: "npm", label: "npm", icon: "npm", color: "cb3837" },
    { id: "aws", label: "AWS", icon: "amazonaws", color: "ff9900" },
    { id: "nginx", label: "Ngx", icon: "nginx", color: "009639" },
  ],
  [
    { id: "empty1", label: "", color: "111827", empty: true },
    { id: "linux", label: "Lx", icon: "linux", color: "fcc624" },
    { id: "space", label: "SPACE", color: "ffffff", colSpan: 2 },
    { id: "enter", label: "ENT", color: "ffffff", colSpan: 2, accent: true },
  ],
];
export const logos = Object.fromEntries(
  [
    siJavascript,
    siTypescript,
    siHtml5,
    siCss3,
    siReact,
    siVuedotjs,
    siNextdotjs,
    siTailwindcss,
    siNodedotjs,
    siExpress,
    siGraphql,
    siWordpress,
    siGit,
    siGithub,
    siDocker,
    siNpm,
    siAmazonaws,
    siNginx,
    siLinux,
  ].map((icon) => [icon.slug, icon]),
);
