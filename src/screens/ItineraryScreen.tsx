import { motion } from 'motion/react';
import { itineraryData } from '../data/itineraryData';
import { Calendar, MapPin, Car, Home, Music, Camera, GlassWater } from 'lucide-react';

const getIcon = (type: string) => {
  switch (type) {
    case 'activity': return <Camera size={16} className="text-primary" />;
    case 'drive': return <Car size={16} className="text-primary" />;
    case 'stay': return <Home size={16} className="text-primary" />;
    case 'festival': return <Music size={16} className="text-primary" />;
    case 'celebration': return <GlassWater size={16} className="text-primary" />;
    default: return <MapPin size={16} className="text-primary" />;
  }
};

export default function ItineraryScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 pb-32 px-6 md:px-12 max-w-4xl mx-auto"
    >
      <header className="mb-16">
        <span className="font-label uppercase tracking-[0.3em] text-[10px] text-secondary mb-4 block">The Monograph Timeline</span>
        <h2 className="font-headline text-5xl md:text-7xl text-primary leading-tight italic">
          The Journey<br />Itinerary
        </h2>
      </header>

      <div className="space-y-24">
        {itineraryData.map((phase, phaseIdx) => (
          <section key={phaseIdx} className="relative">
            <div className="sticky top-24 z-10 bg-surface/90 backdrop-blur-sm py-4 mb-8 border-b border-primary/10">
              <h3 className="font-label uppercase tracking-[0.2em] text-xs text-primary font-bold">
                {phase.title}
              </h3>
            </div>

            <div className="space-y-16">
              {phase.days.map((day, dayIdx) => (
                <div key={dayIdx} className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-3">
                    <div className="sticky top-40">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar size={14} className="text-secondary" />
                        <span className="font-label uppercase tracking-widest text-[10px] text-secondary">
                          {day.date}
                        </span>
                      </div>
                      <h4 className="font-headline text-xl text-primary leading-snug italic">
                        {day.title}
                      </h4>
                    </div>
                  </div>

                  <div className="md:col-span-9 space-y-8 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-primary/5 -ml-4 hidden md:block"></div>
                    
                    {day.activities.map((activity, actIdx) => (
                      <div key={actIdx} className="group">
                        <div className="flex items-start gap-4">
                          <div className="mt-1 p-2 bg-surface-container-low rounded-full group-hover:bg-primary/5 transition-colors">
                            {getIcon(activity.type)}
                          </div>
                          <div>
                            <span className="font-label uppercase tracking-[0.15em] text-[9px] text-secondary/60 mb-1 block">
                              {activity.type}
                            </span>
                            <h5 className="font-body font-bold text-primary mb-2">
                              {activity.title}
                            </h5>
                            <p className="font-body text-secondary leading-relaxed text-sm italic">
                              {activity.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <footer className="mt-32 pt-12 border-t border-primary/10 text-center">
        <p className="font-label uppercase tracking-[0.2em] text-[10px] text-secondary/40">
          End of Monograph Timeline • Summer 2024
        </p>
      </footer>
    </motion.div>
  );
}
