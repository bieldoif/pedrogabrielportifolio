"use client";

import { useRef, useEffect, useState } from "react";
import { Atom, Database, GitBranch, Wind, Triangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconHtml5, IconCss3, IconJavascript, IconTypescript, IconNodejs } from "@/components/icons";

const skills = [
  { name: "HTML5", icon: IconHtml5 },
  { name: "CSS3", icon: IconCss3 },
  { name: "JavaScript", icon: IconJavascript },
  { name: "TypeScript", icon: IconTypescript },
  { name: "React", icon: Atom },
  { name: "Next.js", icon: Triangle },
  { name: "Tailwind CSS", icon: Wind },
  { name: "Node.js", icon: IconNodejs },
  { name: "Firebase", icon: Database },
  { name: "Git", icon: GitBranch },
];

const SkillCard = ({ name, icon: Icon }: { name: string; icon: React.ElementType }) => (
  <div className="flex flex-col items-center justify-center gap-2 rounded-lg border bg-card p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-primary/20 hover:shadow-lg">
    <Icon className="h-10 w-10 text-primary" />
    <span className="text-sm font-medium text-muted-foreground">{name}</span>
  </div>
);

export function AboutSection() {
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
      id="about"
      ref={sectionRef}
      className={`py-20 md:py-32 bg-background/80 ${isVisible ? "animate-in fade-in-0 slide-in-from-bottom-10 duration-1000" : "opacity-0"}`}
    >
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Sobre Mim</h2>
            <p className="text-muted-foreground md:text-xl/relaxed">
              Sou Pedro Gabriel, editor de vídeos e designer especializado em criar soluções visuais que unem estética, estratégia e propósito. Minha missão é transformar ideias em projetos que comuniquem de forma clara, envolvente e memorável.
            </p>
            <p className="text-muted-foreground md:text-xl/relaxed">
              Com experiência em edição de vídeos, design gráfico e motion design, desenvolvo materiais que fortalecem marcas, destacam produtos e contam histórias de maneira autêntica. Cada trabalho é conduzido com atenção aos detalhes, coerência visual e compromisso com a qualidade e o resultado final.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Habilidades Técnicas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-5">
                {skills.map((skill) => (
                  <SkillCard key={skill.name} {...skill} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
