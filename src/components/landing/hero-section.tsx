"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TypingEffect } from "./typing-effect";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowDown, FileText, Send } from "lucide-react";

export function HeroSection() {
  const avatar = PlaceHolderImages.find((img) => img.id === "avatar");

  return (
    <section id="hero" className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="container relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-center gap-8 px-4 text-center md:px-6">
        {avatar && (
          <Image
            src={avatar.imageUrl}
            alt={avatar.description}
            width={150}
            height={150}
            priority
            data-ai-hint={avatar.imageHint}
            className="h-36 w-36 rounded-full border-4 border-primary object-cover shadow-lg"
          />
        )}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block text-2xl font-medium text-muted-foreground sm:text-3xl">
              Olá, eu sou
            </span>
            <TypingEffect text="Pedro Gabriel" className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary" />
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            editor de videos & desinger
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href="#projects">
              <FileText className="mr-2 h-4 w-4" /> Ver Projetos
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="#contact">
              <Send className="mr-2 h-4 w-4" /> Contato
            </Link>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-10 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
}
