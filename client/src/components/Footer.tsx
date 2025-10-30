import { Link } from 'wouter';

export default function Footer() {
  return (
    <footer className="py-6 px-8 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto flex justify-center items-center">
        <Link href="/dev">
          <a className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-dev">
            /dev
          </a>
        </Link>
      </div>
    </footer>
  );
}
