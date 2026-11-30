import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Moaz Munawar | Full Stack Software Engineer",
    short_name: "Moaz Munawar",
    description:
      "Full Stack Software Engineer specializing in MERN Stack, Next.js, and TypeScript. Based in Lahore, Pakistan.",
    start_url: "/",
    display: "standalone",
    background_color: "#e9e9e6",
    theme_color: "#e9e9e6",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
