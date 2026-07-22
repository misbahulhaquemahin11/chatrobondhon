"use client";

import { useViewStore } from "@/lib/ui-store";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Stats } from "@/components/site/stats";
import { Causes } from "@/components/site/causes";
import { Events } from "@/components/site/events";
import { BlogPreview } from "@/components/site/blog-preview";
import { Advisers } from "@/components/site/advisers";
import { Gallery } from "@/components/site/gallery";
import { Contact } from "@/components/site/contact";
import { ModalsHost } from "@/components/modals/modals-host";
import { AdminPanel } from "@/components/admin/admin-panel";

export default function Home() {
  const view = useViewStore((s) => s.view);

  if (view === "admin") return <AdminPanel />;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Causes />
        <Events />
        <BlogPreview />
        <Advisers />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <ModalsHost />
    </div>
  );
}
