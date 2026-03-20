import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { Chapter } from '../types';

const chapters: Chapter[] = [
  {
    id: 'c1',
    number: '01',
    title: 'Whisky Trails: The Liquid Gold',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0biII5r_92qfJODEySc4xQpH0iVCAF4BxIBwHd8qqLEhje7Sa_bSFoZuQdMloD0CT0yanY7h4fc43KMslS-RoOA2vYaw6gguLc8-0BHtafMZmz1OOWWZEfjDKbKItaBhuWfjk500hbKwciN2Dq9gtodopTobWKQErP7-TOZGDgOYAwT_YjT0yvCXm4bGfpWVGa4-QXF2GWBpFuFD-e2Z0iAzVDeQno0T17F7XE3uyNM1M4OZoGOjvhaqWq8cnNnAhqbpW_426KuM',
    alt: 'Antique whisky barrels in a dark cellar'
  },
  {
    id: 'c2',
    number: '02',
    title: 'Edge of the World: Coastal Routes',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1MayZ6PIXfbSgbzmruhZ5QI50XUOG1DdvgE9pkG80w1V5XWYDNql8Sz5r0eW_Vw7R7B9ZV4bKscTRZssmI0vu8b9U4MSxyXIei81LGRtuDYF8rC0tLkLUIDDj7CkcSPx1JVrW1TPPzXljXk_3diWHaVb2av2CMf3RCY2Yr4d644u_aUIeVILX_xt8QRWnPi1yTcazoRzN8KAqhbRJ3txI-Brq-pb74pAR8SWi4TLGmRzLwK55_k2Yjo9ojqBD17gzCoVJE3iWBmk',
    alt: 'Steep black sea cliffs with crashing waves'
  },
  {
    id: 'c3',
    number: '03',
    title: 'The Silent Echo: Highland Archives',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuj8Pw6o7YINm0Oex6xX3S4TaexKExDiAnoClS_XihvYFqCvVHSTmJrGaE7r0qoG9iDOReaj5d9yrN2FMcb_IIsPEQMrAvK_gYH97WLFFbdofso3BzAWYVmkAxydNnCbiHOn6KDJ1tKpY3Cw_RmTppeVfd12uU8QOGOSCbWepoZio0jQLEOPfA0D7yg-LXSfyCvfKo_tY-NInOSWd6TbWi9eAG-Jc6rYN-xvSqFtX4kSYbSUKY5DsI3nCcrSei8CoogoGNm0ppKs0',
    alt: 'Eilean Donan castle reflected in calm water'
  }
];

interface HomeScreenProps {
  onStart: () => void;
}

export default function HomeScreen({ onStart }: HomeScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-16 min-h-screen flex flex-col"
    >
      {/* Hero Section */}
      <section className="relative w-full px-6 md:px-12 pt-12 pb-24 md:pt-24 md:pb-32 flex flex-col items-center">
        <div className="mb-12 self-end md:self-center">
          <button className="flex items-center gap-3 px-4 py-2 bg-surface-container-low hover:bg-surface-container-high transition-colors text-secondary">
            <Download size={14} strokeWidth={1.5} />
            <span className="font-label uppercase tracking-[0.2em] text-[10px]">Add to Collection</span>
          </button>
        </div>

        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <div className="relative z-10">
              <span className="font-label uppercase tracking-[0.3em] text-[12px] text-secondary mb-4 block">Summer Edition 2024</span>
              <h2 className="font-headline text-6xl md:text-8xl lg:text-[10rem] text-primary leading-[0.85] tracking-tighter mb-8 italic md:-ml-8">
                The<br />Highlands
              </h2>
              <div className="max-w-md ml-auto md:ml-0">
                <p className="font-body text-xl md:text-2xl text-secondary leading-relaxed italic border-l border-primary/20 pl-6">
                  A curated journey through the mist-shrouded peaks and silent glens of Scotland's untamed north.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 order-1 md:order-2 relative">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-high">
              <img 
                alt="Misty Scottish valley" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbl-SwpKAko05KXwPcdhnRSyXBMv6LNoydlAyZWQQtpAVuqt6yk5IWXqMJZ_-3YU9_jUy4CJHB301w4KZ2nLbR2hofdioO4lHMVfrHSHFdRDlUOQo35MOCIOdRQ08mU5PONHT4MFyY7cDO0X94u4VnCEPkwKWGTHBQ3yMBYrRwlZprU3raqY9IecTi1PHCf7m8tvJLOGtFkTxL6SMPjg9ybXTb38RBlxDUeK6SWnE3q5kqOCcIyXfIOEv5lxZxomlbEivh6v--gb8"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/5 hidden md:block"></div>
          </div>
        </div>

        <div className="mt-20 md:mt-32 w-full flex flex-col items-center gap-8">
          <button 
            onClick={onStart}
            className="group relative px-12 py-6 bg-primary text-on-primary font-label uppercase tracking-[0.2em] text-sm flex items-center gap-4 hover:opacity-90 transition-all"
          >
            Start the Journey
            <ArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="font-label text-[10px] uppercase tracking-[0.1em] text-secondary/60">Estimated reading time: 14 minutes</p>
        </div>
      </section>

      {/* Chapters Section */}
      <section className="bg-surface-container-low py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <h3 className="font-headline text-4xl text-primary italic">Inside this Edition</h3>
            <div className="h-px flex-grow bg-primary/10 mx-8 mb-4 hidden md:block"></div>
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-secondary">Table of Contents</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {chapters.map((chapter, idx) => (
              <div key={chapter.id} className={`group cursor-pointer ${idx === 1 ? 'md:pt-12' : ''}`}>
                <div className="aspect-[2/3] mb-6 overflow-hidden">
                  <img 
                    alt={chapter.alt} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    src={chapter.image}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="font-label text-[10px] uppercase tracking-[0.1em] text-secondary">Chapter {chapter.number}</span>
                <h4 className="font-headline text-2xl text-primary mt-2 group-hover:italic transition-all">{chapter.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="py-32 px-6 flex justify-center items-center bg-surface">
        <div className="max-w-3xl flex items-start gap-8">
          <div className="w-px h-32 bg-primary/30 shrink-0"></div>
          <blockquote className="font-headline text-3xl md:text-5xl text-secondary leading-tight italic">
            "In the Highlands, time is not a line, but a layer of mist resting over ancient stone."
          </blockquote>
        </div>
      </section>
      
      <div className="h-20"></div>
    </motion.div>
  );
}
