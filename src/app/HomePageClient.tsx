"use client";

import { useCallback, useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SmoothScroll from "@/components/SmoothScroll";
import InkPreloader from "@/components/home/InkPreloader";
import SiteHeader from "@/components/home/SiteHeader";
import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import WorkSection from "@/components/home/WorkSection";
import MarqueeSection from "@/components/home/MarqueeSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import AboutSection from "@/components/home/AboutSection";
import WritingSection from "@/components/home/WritingSection";
import ConnectSection from "@/components/home/ConnectSection";
import type { BlogPostSummary, Experience, Project, SiteSettings } from "@/lib/content";

interface Props {
  settings: SiteSettings;
  experiences: Experience[];
  featuredProjects: Project[];
  posts: BlogPostSummary[];
}

export default function HomePageClient({ settings, experiences, featuredProjects, posts }: Props) {
  const [ready, setReady] = useState(false);
  const handleLoaded = useCallback(() => setReady(true), []);

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  const socials = [
    { label: "LinkedIn", href: settings.linkedIn },
    { label: "GitHub", href: settings.github },
    { label: "X", href: settings.twitter },
  ].filter((s) => s.href);

  return (
    <>
      {!ready && <InkPreloader name={settings.heroTitle} onComplete={handleLoaded} />}

      <SmoothScroll>
        <SiteHeader name={settings.heroTitle} email={settings.email} socials={socials} />

        <main>
          <HeroSection settings={settings} ready={ready} />
          <IntroSection text={settings.introText || settings.aboutText} />
          <WorkSection projects={featuredProjects} />
          <MarqueeSection />
          <ExperienceSection experiences={experiences} />
          <AboutSection settings={settings} current={experiences.find((e) => e.isCurrent)} />
          <WritingSection posts={posts} />
        </main>

        <ConnectSection settings={settings} />
      </SmoothScroll>
    </>
  );
}
