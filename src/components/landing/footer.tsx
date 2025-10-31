import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 px-4 py-8 sm:flex-row md:px-6">
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Pedro Gabriel. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
