"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

const projectData = [
  {
    id: "project1",
    title: "E-commerce Platform",
    description: "Uma plataforma de e-commerce completa com carrinho de compras, checkout e painel de administração.",
  },
  {
    id: "project2",
    title: "Project Management Dashboard",
    description: "Um painel para gerenciamento de projetos com gráficos interativos e rastreamento de tarefas.",
  },
  {
    id: "project3",
    title: "Mobile Banking App",
    description: "Um aplicativo de banco móvel com foco em usabilidade e segurança para transações financeiras.",
  },
  {
    id: "project4",
    title: "SaaS Landing Page",
    description: "Uma landing page moderna e responsiva para um serviço de software como serviço (SaaS).",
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
          {projectData.map((project) => {
            const image = PlaceHolderImages.find((img) => img.id === project.id);
            return (
              <Card key={project.id} className="group overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/20">
                <CardHeader className="p-0">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={project.title}
                      width={600}
                      height={400}
                      data-ai-hint={image.imageHint}
                      className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="mb-2">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button asChild variant="outline">
                    <Link href="#">
                      Ver Projeto <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
