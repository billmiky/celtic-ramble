import { Menu, Search } from 'lucide-react';

interface TopAppBarProps {
  title: string;
}

export default function TopAppBar({ title }: TopAppBarProps) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 h-16 bg-surface shadow-[0px_4px_40px_rgba(6,27,14,0.04)]">
      <button className="flex items-center justify-center w-10 h-10 hover:opacity-70 transition-opacity duration-300 active:translate-y-px text-primary">
        <Menu size={20} strokeWidth={1.5} />
      </button>
      <h1 className="font-headline tracking-tight leading-tight text-xl font-bold italic text-primary">
        {title}
      </h1>
      <button className="flex items-center justify-center w-10 h-10 hover:opacity-70 transition-opacity duration-300 active:translate-y-px text-primary">
        <Search size={20} strokeWidth={1.5} />
      </button>
    </header>
  );
}
