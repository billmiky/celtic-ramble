import { motion } from 'motion/react';
import { Destination } from '../types';

const destinations: Destination[] = [
  {
    id: 'edinburgh',
    name: 'Edinburgh',
    country: 'Scotland',
    description: 'Ancient stones tell stories in the shadows of the castle. A city where the medieval Old Town meets the neoclassical New Town in a dramatic silhouette.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDo79gHhX5-xCpobUA00RLv8ZjXzqYtnmvVWIMgsopYr-lmWy2qWPz-XWcQ_MrcHJ-pu4VGd20QmtKK0-aOTDxe4yv3aDsdfC9R-ZFbzw9jwNs41LwZwne_Cf3sbOX9p9EI7yBvSUKv2LyRKevDaBBhT_OYWg7I3B-nFclX0s0nI3RsHYo6BsB75VXf71wIchN7sNmjOGGbAYZfkAK_it8Qz0WUYl1MAtXBdIN4jkI2X817joZBO8HEHS6I17SIAWN-skVtMcehz5w',
    alt: 'Gothic architecture and historic stone streets of Edinburgh',
    linkText: 'Explore District'
  },
  {
    id: 'skye',
    name: 'Isle of Skye',
    country: 'Scotland',
    description: 'A celestial landscape of rugged cliffs and ethereal mists. The Old Man of Storr stands guard over a land that feels untouched by the passage of centuries.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLry7LkpjtGWSF-0_X5Tr7xahwuIIPVZfNC8Wzpgkmqp2Bd_ytCiRIKNbuPrg4kTxINyhDxH5Yp0tEol8AQeJyeKsJMjjlTDuEQ0DIvOBqxq4GeTogsm-q4UszVxVxBgaRcwifT7DGS1_auZf5DJ0flLausdjFDTaggck3NnsNCAN995Gj9VXyUpBU5MWhhwobHcQfNcXDorr9EaOto1Q2ZZsMBZ3lmhTDg0nExGUclhF-vdQy1bvSQ6nYUe2kBPZgUAUTUwHXeDc',
    alt: 'Rugged misty cliffs and green hills of Isle of Skye',
    linkText: 'View Route'
  },
  {
    id: 'galway',
    name: 'Galway',
    country: 'Ireland',
    description: 'The cultural heart of the West, where the Salt Hill breeze carries the sounds of traditional fiddles. A harbor city defined by its vibrant energy.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGKDGDBuAy119y9zztQe6ErxUTPsJEepRW7L7x-WeIzN3L_X2wTAIyNTJ0bxtlrZItmjK2gm0Q-VN1nbJiFEd9t2v0A1CgSsYmNrw8XTsUQZY4COOLRVZ0AU4OZgRGtlOisJzVyErQu3k_Jhtnv9jc3c0DgOZcU93eBTh0IKALtpfeyzHPPNKvG1r_REJ6AFGgQRM4ROkVzlyvvNLblGweybLZ6OAwdq4ShDPBMuxZaBCBa2MY7XaNxnv3fQB9Jr8pkiEUUyZ_I7c',
    alt: 'Colorful storefronts and harbor of Galway Ireland',
    linkText: 'Local Guide'
  },
  {
    id: 'dublin',
    name: 'Dublin',
    country: 'Ireland',
    description: 'A city of letters and light. From the hallowed halls of Trinity College to the spirited pubs of Temple Bar, Dublin is a masterclass in conversation.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfAllK3v3L2cz4ik3iPTsMWPVN6HHhFLb-KDZVuhucWWOC7SzF0s5lokv6_tvX_El8T2swUoKdJDuEyLE8P2KbRCNdyfiRhzafpNGFSOmVeUoitS0NY74wC3VGkQYMYRATbn2-MGR1TNYKRledOmgZN8hMJ3o2ypfQW246esMa5hM_P4YI3hH3nSLRSDf7fCbjeNiKvzrckqGRPHWW7G874FNv-J1FHqaS02ehe_U-TOdDh45Px_gSRz6Y4qGOb2FRdrpPzETMxZU',
    alt: 'Classic Georgian architecture and bridges in Dublin',
    linkText: 'City Archives'
  },
  {
    id: 'glencoe',
    name: 'Glencoe',
    country: 'Scotland',
    description: 'A collapsed super-volcano turned glacial masterpiece. The U-shaped valleys and dramatic peaks offer a masterclass in geological history.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbl-SwpKAko05KXwPcdhnRSyXBMv6LNoydlAyZWQQtpAVuqt6yk5IWXqMJZ_-3YU9_jUy4CJHB301w4KZ2nLbR2hofdioO4lHMVfrHSHFdRDlUOQo35MOCIOdRQ08mU5PONHT4MFyY7cDO0X94u4VnCEPkwKWGTHBQ3yMBYrRwlZprU3raqY9IecTi1PHCf7m8tvJLOGtFkTxL6SMPjg9ybXTb38RBlxDUeK6SWnE3q5kqOCcIyXfIOEv5lxZxomlbEivh6v--gb8',
    alt: 'Misty mountains of Glencoe Scotland',
    linkText: 'Volcanic Study'
  },
  {
    id: 'killarney',
    name: 'Killarney',
    country: 'Ireland',
    description: 'The Golden Vale meets the magmatic complex. From the Rock of Cashel to the Torc Mountain boardwalk, it is a land of ancient limestone and lush glens.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuj8Pw6o7YINm0Oex6xX3S4TaexKExDiAnoClS_XihvYFqCvVHSTmJrGaE7r0qoG9iDOReaj5d9yrN2FMcb_IIsPEQMrAvK_gYH97WLFFbdofso3BzAWYVmkAxydNnCbiHOn6KDJ1tKpY3Cw_RmTppeVfd12uU8QOGOSCbWepoZio0jQLEOPfA0D7yg-LXSfyCvfKo_tY-NInOSWd6TbWi9eAG-Jc6rYN-xvSqFtX4kSYbSUKY5DsI3nCcrSei8CoogoGNm0ppKs0',
    alt: 'Lush green landscape of Killarney Ireland',
    linkText: 'Magmatic Complex'
  }
];

interface ExploreScreenProps {
  onSelectDestination: (id: string) => void;
}

export default function ExploreScreen({ onSelectDestination }: ExploreScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 pb-32 px-6 max-w-screen-xl mx-auto"
    >
      <section className="mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="font-label uppercase tracking-[0.1em] text-[10px] text-secondary mb-4 block">Selected Itinerary</span>
            <h2 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-primary">The Destinations.</h2>
            <p className="mt-6 text-xl text-secondary max-w-lg leading-relaxed italic">
              A curated journey through the rugged peaks of Scotland and the verdant shores of Ireland.
            </p>
          </div>
          <div className="flex gap-2 font-label text-[10px] uppercase tracking-widest">
            <button className="px-6 py-2 bg-primary text-on-primary border border-primary transition-colors">All</button>
            <button className="px-6 py-2 border border-outline-variant text-secondary hover:bg-surface-container-high transition-colors">Ireland</button>
            <button className="px-6 py-2 border border-outline-variant text-secondary hover:bg-surface-container-high transition-colors">Scotland</button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {destinations.map((dest, idx) => (
          <article 
            key={dest.id} 
            className={`group cursor-pointer ${idx % 2 !== 0 ? 'md:mt-24' : ''}`}
            onClick={() => onSelectDestination(dest.id)}
          >
            <div className="aspect-[4/5] bg-surface-container overflow-hidden mb-6 relative">
              <img 
                alt={dest.alt} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                src={dest.image}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1 text-[10px] font-label uppercase tracking-tighter text-primary">
                {dest.country}
              </div>
            </div>
            <h3 className="font-headline text-3xl font-bold text-primary mb-3">{dest.name}</h3>
            <p className="text-secondary leading-relaxed mb-6">{dest.description}</p>
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-primary border-b border-primary/20 pb-1 hover:border-primary transition-all">
              {dest.linkText}
            </span>
          </article>
        ))}

        <article className="group md:col-span-2 lg:max-w-4xl mx-auto text-center mt-12">
          <div className="aspect-[21/9] bg-surface-container overflow-hidden mb-8 relative">
            <img 
              alt="Highlands mountains" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB5oWaoSgwIk91m4HkKnTs698oDq4PLvMKzW-6_iMjNGEeSqGwY1Wo-bfTiuB06M5_2YN2dZn8GTn-tTYAHQulQRJwEwzQWSwTSG3ht1ICmBif7p7SX-fJaJQ35wvMSzvEAK9xeCxDHKQTv9GUN_0Y7MS5LbuxxCUKtpvszSkX5jFhwHMZmv1bVPgPiG0rv20WzOAkursqn1udSGEhsR3dlIT4kFJueW3WCDgI8zW3-7MXk3wCJS6CwyiwlnYBFELS3z8vqNARB2w"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-surface px-12 py-4 font-headline italic text-2xl shadow-xl">The Grand Finale</span>
            </div>
          </div>
          <div className="max-w-xl mx-auto">
            <h3 className="font-headline text-4xl font-bold text-primary mb-4">Highlands</h3>
            <p className="text-secondary leading-relaxed mb-8">
              The ultimate escape. A vast wilderness of deep lochs and soaring peaks that command silence and respect.
            </p>
            <button className="bg-primary text-on-primary px-10 py-4 font-label uppercase tracking-widest text-[10px] hover:opacity-90 transition-opacity">
              Begin The Expedition
            </button>
          </div>
        </article>
      </div>
    </motion.div>
  );
}
