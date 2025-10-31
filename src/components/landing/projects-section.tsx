
"use client";

import { useRef, useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

const projects = [
  {
    id: 1,
    videoUrl: "https://www.dropbox.com/scl/fi/62d1zv05c8l5id67uttpl/video-1761947853382.mp4?rlkey=vlk68m537u1om68a2vfms72ph&raw=1",
  },
  {
    id: 2,
    videoUrl: "https://www.dropbox.com/scl/fi/05iw73w2md61w5lnrucp3/video-1760898626218.mp4?rlkey=texr7xapzefutkou9afqrf93b&raw=1",
  },
];

export function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(element);
      }
    }, { threshold: 0.1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`py-20 md:py-32 ${isVisible ? "animate-in fade-in-0 slide-in-from-bottom-10 duration-1000" : "opacity-0"}`}
    >
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Meus Projetos</h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
            Aqui estão alguns dos projetos em que trabalhei.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.id} className="group overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/20">
              <CardContent className="p-4">
                <div className="aspect-video w-full overflow-hidden rounded-lg">
                  <video
                    className="h-full w-full object-cover"
                    src={project.videoUrl}
                    controls
                    playsInline
                    loop
                    muted
                    autoPlay
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
