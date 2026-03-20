import { Home, Compass, Martini, Grid, Calendar, BookOpen, Briefcase } from 'lucide-react';
import { Screen } from '../types';

interface BottomNavBarProps {
  currentScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export default function BottomNavBar({ currentScreen, onScreenChange }: BottomNavBarProps) {
  const navItems: { id: Screen; label: string; icon: any }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'itinerary', label: 'Itinerary', icon: Calendar },
    { id: 'logbook', label: 'Logbook', icon: BookOpen },
    { id: 'logistics', label: 'Logistics', icon: Briefcase },
    { id: 'cocktail', label: 'Cocktails', icon: Martini },
    { id: 'map', label: 'Route', icon: Grid },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-8 pb-safe h-20 bg-surface/80 backdrop-blur-xl border-t-[0.5px] border-primary/10">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onScreenChange(item.id)}
            className={`flex flex-col items-center justify-center pt-2 transition-all duration-200 ${
              isActive 
                ? 'text-primary border-t-2 border-primary scale-95' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            <Icon size={20} strokeWidth={isActive ? 2 : 1.5} />
            <span className="font-label uppercase tracking-[0.1em] text-[10px] mt-1">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
