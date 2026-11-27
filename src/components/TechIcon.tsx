"use client";

import { createElement } from "react";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiAngular,
  SiRedux,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiDotnet,
  SiSharp,
  SiGraphql,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiPrisma,
  SiGit,
  SiGithub,
  SiPostman,
  SiFigma,
  SiDocker,
  SiVercel,
  SiLinux,
  SiElectron,
  SiPython,
  SiVite,
  SiSqlite,
  SiSocketdotio,
  SiMongoose,
  SiJsonwebtokens,
  SiOpenapiinitiative,
  SiQt,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { DiMsqlServer } from "react-icons/di";
import {
  LuLock,
  LuShieldCheck,
  LuRepeat,
  LuDatabase,
  LuLayers,
} from "react-icons/lu";

const ICONS: Record<string, IconType> = {
  "react.js": SiReact,
  react: SiReact,
  "next.js": SiNextdotjs,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  "javascript es6+": SiJavascript,
  "javascript (es6+)": SiJavascript,
  html5: SiHtml5,
  html: SiHtml5,
  css3: SiCss,
  css: SiCss,
  "tailwind css": SiTailwindcss,
  tailwind: SiTailwindcss,
  angular: SiAngular,
  redux: SiRedux,
  "redux toolkit": SiRedux,
  "framer motion": SiFramer,
  framer: SiFramer,
  "node.js": SiNodedotjs,
  node: SiNodedotjs,
  "express.js": SiExpress,
  express: SiExpress,
  ".net core": SiDotnet,
  ".net": SiDotnet,
  "asp.net": SiDotnet,
  "c#": SiSharp,
  "rest apis": SiOpenapiinitiative,
  "rest api": SiOpenapiinitiative,
  "api integration": SiOpenapiinitiative,
  graphql: SiGraphql,
  authentication: LuLock,
  jwt: SiJsonwebtokens,
  rbac: LuShieldCheck,
  websockets: SiSocketdotio,
  mongodb: SiMongodb,
  "sql server": DiMsqlServer,
  postgresql: SiPostgresql,
  postgres: SiPostgresql,
  mysql: SiMysql,
  mongoose: SiMongoose,
  prisma: SiPrisma,
  sqlite: SiSqlite,
  git: SiGit,
  github: SiGithub,
  "vs code": VscVscode,
  vscode: VscVscode,
  postman: SiPostman,
  figma: SiFigma,
  "agile/scrum": LuRepeat,
  agile: LuRepeat,
  scrum: LuRepeat,
  docker: SiDocker,
  vercel: SiVercel,
  linux: SiLinux,
  electron: SiElectron,
  python: SiPython,
  vite: SiVite,
  pyside6: SiQt,
  pyside: SiQt,
  "mern stack": SiMongodb,
  "yt-dlp": LuDatabase,
};

function normalize(name: string): string {
  return name.toLowerCase().replace(/\s+/g, " ").trim();
}

export function getTechIcon(name: string): IconType {
  const key = normalize(name);
  return ICONS[key] ?? ICONS[key.replace(/[()]/g, "").trim()] ?? LuLayers;
}

export function TechIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return createElement(getTechIcon(name), {
    className,
    "aria-hidden": true,
    title: name,
  });
}

export const marqueeTechnologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "Express",
  "Tailwind CSS",
  "Git",
  "REST APIs",
  "SQL Server",
  "Angular",
  ".NET",
] as const;
