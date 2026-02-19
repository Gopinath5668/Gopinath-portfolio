import { Github, Linkedin, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const lastUpdated = new Date(document.lastModified).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <footer aria-label="Site footer" className="mt-20 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-sm">
            <Mail className="h-4 w-4" />
            <a
              href="mailto:gopinathgatakala@gmail.com"
              className="underline-offset-4 hover:underline"
              aria-label="Send email to Gopinath Gatakala"
            >
              gopinathgatakala@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-2" aria-label="Social profiles">
            <a
              href="https://github.com/Gopinath5668"
              className="p-2 rounded-md hover:bg-muted/50 transition-colors"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/gopinath-gatakala-003852166"
              className="p-2 rounded-md hover:bg-muted/50 transition-colors"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>Bengaluru, India</span>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">© {year} Gopinath Gatakala</p>
          <p className="text-xs text-muted-foreground">Last updated: {lastUpdated}</p>
        </div>
      </div>
    </footer>
  );
}
