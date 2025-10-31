
"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Expand } from "lucide-react";
import { Button } from "../ui/button";

const projects = [
  {
    id: 1,
    type: "video",
    url: "https://www.dropbox.com/scl/fi/62d1zv05c8l5id67uttpl/video-1761947853382.mp4?rlkey=vlk68m537u1om68a2vfms72ph&raw=1",
  },
  {
    id: 2,
    type: "video",
    url: "https://www.dropbox.com/scl/fi/05iw73w2md61w5lnrucp3/video-1760898626218.mp4?rlkey=texr7xapzefutkou9afqrf93b&raw=1",
  },
  {
    id: 3,
    type: "image",
    url: "https://i.postimg.cc/qB99MDNn/image-1761948282795.jpg",
    description: "AI Generated Image",
    imageHint: "abstract art",
  },
  {
    id: 4,
    type: "video",
    url: "https://www.dropbox.com/scl/fi/3hepc8m75ejizrspcd0v5/V-deo-do-WhatsApp-de-2025-10-19-s-13.33.00_d9eedd88.mp4?rlkey=e9q4h15nqpu5m7ljns5ni1cig&raw=1",
  },
  {
    id: 5,
    type: "image",
    url: "https://i.postimg.cc/TYcp2LRv/image-1761949950569.jpg",
    description: "AI Generated Image",
    imageHint: "abstract digital",
  },
  {
    id: 6,
    type: "image",
    url: "https://i.postimg.cc/sD3gLjp2/image-1761949749018.jpg",
    description: "AI Generated Image",
    imageHint: "futuristic city",
  },
];

const ProjectMedia = ({ project }: { project: (typeof projects)[0] }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg group">
      {project.type === "video" ? (
        <>
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={project.url}
            controls
            playsInline
            loop
            muted
            autoPlay
          >
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 hover:text-white"
              onClick={handleFullscreen}
            >
              <Expand className="h-8 w-8" />
            </Button>
          </div>
        </>
      ) : (
        <Image
          src={project.url}
          alt={project.description || `Project ${project.id}`}
          width={338}
          height={600}
          data-ai-hint={project.imageHint}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      )}
    </div>
  );
};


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
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className={'group overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/20'}>
              <CardContent className="p-4">
                <ProjectMedia project={project} />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
