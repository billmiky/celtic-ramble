import { motion } from 'motion/react';
import { WildlifeSighting, TidePoolObservation } from '../types';
import { Camera, Waves, Plus, Search, Filter } from 'lucide-react';

const wildlifeSightings: WildlifeSighting[] = [
  {
    id: 'w1',
    species: 'Red Fox',
    location: 'Isle of Skye (Coastal Edges)',
    date: 'July 31, 2024',
    notes: 'Spotted foraging at dusk near the Fairy Glen. Very cautious but stayed visible for several minutes.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLry7LkpjtGWSF-0_X5Tr7xahwuIIPVZfNC8Wzpgkmqp2Bd_ytCiRIKNbuPrg4kTxINyhDxH5Yp0tEol8AQeJyeKsJMjjlTDuEQ0DIvOBqxq4GeTogsm-q4UszVxVxBgaRcwifT7DGS1_auZf5DJ0flLausdjFDTaggck3NnsNCAN995Gj9VXyUpBU5MWhhwobHcQfNcXDorr9EaOto1Q2ZZsMBZ3lmhTDg0nExGUclhF-vdQy1bvSQ6nYUe2kBPZgUAUTUwHXeDc'
  },
  {
    id: 'w2',
    species: 'Grey Seals',
    location: 'Howth Cliff Path',
    date: 'July 21, 2024',
    notes: 'Three seals bobbing in the water below the cliffs. Cambrian quartzites provided a dramatic backdrop.',
  }
];

const tidePoolObservations: TidePoolObservation[] = [
  {
    id: 't1',
    location: 'Pollock Holes, Kilkee',
    tide: 'Low',
    species: ['Shore Crabs', 'Beadlet Anemones', 'Limpets'],
    notes: 'Massive, crystal-clear pools. The glacio-karst limestone creates perfect natural aquariums.'
  },
  {
    id: 't2',
    location: 'Traigh Beach, Arisaig',
    tide: 'Low',
    species: ['Hermit Crabs', 'Starfish', 'Sea Urchins'],
    notes: 'White sand made of crushed shells. Found a large colony of hermit crabs near the rock line.'
  }
];

export default function LogbookScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 pb-32 px-6 md:px-12 max-w-5xl mx-auto"
    >
      <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <span className="font-label uppercase tracking-[0.3em] text-[10px] text-secondary mb-4 block">Field Observations</span>
          <h2 className="font-headline text-5xl md:text-7xl text-primary leading-tight italic">
            The Naturalist's<br />Logbook
          </h2>
        </div>
        <div className="flex gap-4">
          <button className="p-3 bg-surface-container-low hover:bg-surface-container-high transition-colors text-primary rounded-full">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="p-3 bg-surface-container-low hover:bg-surface-container-high transition-colors text-primary rounded-full">
            <Filter size={20} strokeWidth={1.5} />
          </button>
          <button className="flex items-center gap-3 px-6 py-3 bg-primary text-on-primary font-label uppercase tracking-widest text-[10px] hover:opacity-90 transition-opacity">
            <Plus size={14} />
            New Entry
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Wildlife Section */}
        <section>
          <div className="flex items-center gap-3 mb-8 border-b border-primary/10 pb-4">
            <Camera size={20} className="text-primary" />
            <h3 className="font-label uppercase tracking-[0.2em] text-xs font-bold text-primary">Wildlife Sightings</h3>
          </div>
          <div className="space-y-12">
            {wildlifeSightings.map((sighting) => (
              <article key={sighting.id} className="group">
                {sighting.image && (
                  <div className="aspect-video overflow-hidden bg-surface-container-high mb-4 grayscale group-hover:grayscale-0 transition-all duration-700">
                    <img src={sighting.image} alt={sighting.species} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-headline text-2xl text-primary italic">{sighting.species}</h4>
                  <span className="font-label text-[9px] uppercase tracking-widest text-secondary/60">{sighting.date}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span className="font-label text-[10px] uppercase tracking-widest text-secondary">{sighting.location}</span>
                </div>
                <p className="font-body text-secondary leading-relaxed text-sm italic border-l-2 border-primary/5 pl-4">
                  "{sighting.notes}"
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Tide Pool Section */}
        <section>
          <div className="flex items-center gap-3 mb-8 border-b border-primary/10 pb-4">
            <Waves size={20} className="text-primary" />
            <h3 className="font-label uppercase tracking-[0.2em] text-xs font-bold text-primary">Tide Pool Tracker</h3>
          </div>
          <div className="space-y-12">
            {tidePoolObservations.map((obs) => (
              <article key={obs.id} className="p-6 bg-surface-container-low border border-primary/5 hover:border-primary/10 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-headline text-2xl text-primary italic">{obs.location}</h4>
                  <div className="px-2 py-1 bg-primary/5 rounded text-[9px] font-label uppercase tracking-widest text-primary">
                    {obs.tide} Tide
                  </div>
                </div>
                <div className="mb-4">
                  <span className="font-label text-[9px] uppercase tracking-widest text-secondary/60 mb-2 block">Observed Species</span>
                  <div className="flex flex-wrap gap-2">
                    {obs.species.map((s, i) => (
                      <span key={i} className="px-3 py-1 bg-surface-bright border border-primary/10 text-[10px] font-body italic text-secondary">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="font-body text-secondary leading-relaxed text-sm italic">
                  {obs.notes}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
