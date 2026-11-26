import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Moaz Munawar | Full Stack Software Engineer",
    short_name: "Moaz Munawar",
    description:
      "Full Stack Software Engineer specializing in MERN Stack, Next.js, and TypeScript. Based in Lahore, Pakistan.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
