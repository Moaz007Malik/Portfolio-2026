"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-8 px-6 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-muted text-sm">
          © {currentYear ?? ""} Moaz Munawar. All rights reserved.
        </div>

        <div className="flex items-center gap-6 text-sm text-muted">
          <a
            href="https://www.linkedin.com/in/moaz-munawar/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Moaz007Malik"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            GitHub
          </a>
          <a
            href="mailto:moaz007malik@gmail.com"
            className="hover:text-accent transition-colors"
          >
            Email
          </a>
        </div>

        <div className="text-muted/40 text-xs">
          Designed & Built with passion
        </div>
      </div>
    </footer>
  );
}
