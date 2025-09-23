
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';

export function MainNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-gray-200/50 dark:border-gray-800/50 bg-background/80 dark:bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
            <Link className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors" href="/">Home</Link>
            <Link className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors" href="/about">About</Link>
            <Link className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors" href="/#features">Services</Link>
            <Link className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors" href="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
          <Button variant="secondary" asChild className="bg-primary/20 dark:bg-primary/20 text-primary hover:bg-primary/30 dark:hover:bg-primary/30">
            <Link href="/login">Log In</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
