import { Plus, Minus, MapPin, Bookmark } from 'lucide-react';
import { motion } from 'motion/react';

const savedLocations = [
  {
    id: 's1',
    name: 'Quiraing Pass',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDU_HX05OKhMjIAFgtRxTbok1etdzRxX9WMZhBsKvBJ-A10dNniKK0DHuPeihEz1bj0p7tz-_NzJLG6PgSJtRU5BCRoDwL0l9Ey_awoGzcd2Zb0G9VZnIgU9Z72G_kB4jzlL6kYmqQDwiurpGGnvYGRnunDTT32SMeHNpmnsNwmZJIG8ENxmxMRP3a7Zn_gv-HRAMPlzN7S5icg08z7xWyWHatr_729Wc-0lLUa8O_QHchpVzVEB84nP2pQKkQt_TVSoT7jpfndM2g',
    alt: 'Rugged mountain peak in the Highlands'
  },
  {
    id: 's2',
    name: 'Loch Coruisk',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgGT5mYLFvKBHBFufFoybV4hzooOX427PbVPgK-NrOhMvtbBjcQHba-cnUWr7znwE-RbDrF9XKek8IWP7GtstolICD-jOm6MHMJp8U5zjhrNZCBOuifTPqcPGHLtL5BT4Ex69xWu_3zlJk2Azu8PnXRL-Izwp6Or43B5_su4xUHoUaZ7hCIBOGbztm6syL_EjZRig8G-yaTZNpR_HE8T_Kv716R0c0NylhnVxS0nWElW9Lpp0PJ_vwYu8oDIrZVtXbZkpjnX6yG6Q',
    alt: 'Mist rising over a calm Scottish loch'
  },
  {
    id: 's3',
    name: 'Dunvegan',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBoQQSQ65FKbv5YQop0BhhM6HQRlHzvrZVbKGnD2o-KOGefdtH1Hvsih0ho9iu21Wrw6RB-OhiAT-8EUaOEa_7wYlww6icxuqLtrP6nbGFEmPZI0zhXp0QOs8UxBc_G7HIVdjXw_tj0vy2s-JRz2bl2qePY7uvgnMuOJDdI0Wl5x60T78JHQeiORolPaVGkeVYOE5rG6K7u1JbiK5mzRjWxlc4wa0DziYuU9nPBbEJIDecczDOjzBVysVc0ecNKoMbNJCO44PbtXqg',
    alt: 'Ancient stone castle ruins on a cliff'
  },
  {
    id: 's4',
    name: 'Neist Point',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYYu2hll7fIMM8nWQWW9gOxfB8wbyES9lfDcK4XdlcV_a_pKZ7nlwEsQvH022_zm_UlmH9IH0GEy_tKh4p2NqmGYqdKJN78RmBEVx0akc1P7aLMoe9U_uXqOI-52HV_O2Fy9V4zbrPwbgoC3Vcjt2CObe2XHOFL41keiTTdnZgn-UkpYLak8UGTvRmE4A1Gjp_9YhIA_HoDLYFU4OTOe3V6KgNLwnwDWDVyvXncFkrmDMA6ciC8nbEgzjpueLJ_iyYvBV0osAVd78',
    alt: 'Dramatic white cliffs overlooking the ocean'
  },
  {
    id: 's5',
    name: 'Rock of Cashel',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuj8Pw6o7YINm0Oex6xX3S4TaexKExDiAnoClS_XihvYFqCvVHSTmJrGaE7r0qoG9iDOReaj5d9yrN2FMcb_IIsPEQMrAvK_gYH97WLFFbdofso3BzAWYVmkAxydNnCbiHOn6KDJ1tKpY3Cw_RmTppeVfd12uU8QOGOSCbWepoZio0jQLEOPfA0D7yg-LXSfyCvfKo_tY-NInOSWd6TbWi9eAG-Jc6rYN-xvSqFtX4kSYbSUKY5DsI3nCcrSei8CoogoGNm0ppKs0',
    alt: 'Ancient stone ruins on a limestone outcrop'
  },
  {
    id: 's6',
    name: 'Glencoe Caldera',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbl-SwpKAko05KXwPcdhnRSyXBMv6LNoydlAyZWQQtpAVuqt6yk5IWXqMJZ_-3YU9_jUy4CJHB301w4KZ2nLbR2hofdioO4lHMVfrHSHFdRDlUOQo35MOCIOdRQ08mU5PONHT4MFyY7cDO0X94u4VnCEPkwKWGTHBQ3yMBYrRwlZprU3raqY9IecTi1PHCf7m8tvJLOGtFkTxL6SMPjg9ybXTb38RBlxDUeK6SWnE3q5kqOCcIyXfIOEv5lxZxomlbEivh6v--gb8',
    alt: 'U-shaped valley in Glencoe'
  }
];

export default function MapScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative w-full h-screen bg-surface-container overflow-hidden"
    >
      {/* Top Bar Spacer */}
      <div className="h-16"></div>

      {/* Status Bar */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-40">
        <div className="bg-primary/90 backdrop-blur-md px-4 py-1.5 flex items-center gap-2 shadow-lg">
          <span className="w-1.5 h-1.5 bg-tertiary-fixed rounded-full animate-pulse"></span>
          <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-primary">Offline Mode</span>
        </div>
      </div>

      {/* Simulated Map Background */}
      <div className="absolute inset-0 z-0 opacity-40 select-none pointer-events-none grayscale contrast-[0.9] brightness-[1.05]">
        <div className="w-full h-full bg-[radial-gradient(#061b0e_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>

      {/* Offline Cache Indicator */}
      <div className="absolute bottom-64 left-6 z-40 bg-surface-bright/80 backdrop-blur-sm p-3 max-w-[200px] shadow-sm">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[9px] uppercase tracking-widest text-secondary">Cache Status</span>
          <span className="font-headline italic text-sm text-primary">Highland Region Loaded</span>
          <div className="w-full h-[1px] bg-outline-variant/30 mt-1">
            <div className="w-full h-full bg-primary"></div>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4">
        <button className="w-12 h-12 bg-surface-bright flex items-center justify-center shadow-md hover:bg-surface-container-high transition-colors border border-outline-variant/10">
          <Plus size={20} strokeWidth={1.5} />
        </button>
        <button className="w-12 h-12 bg-surface-bright flex items-center justify-center shadow-md hover:bg-surface-container-high transition-colors border border-outline-variant/10">
          <Minus size={20} strokeWidth={1.5} />
        </button>
        <div className="h-4"></div>
        <button className="w-12 h-12 bg-primary text-on-primary flex items-center justify-center shadow-xl active:scale-95 transition-transform">
          <MapPin size={20} fill="currentColor" />
        </button>
      </div>

      {/* Map Marker */}
      <div className="absolute top-1/3 left-1/4 z-10 flex flex-col items-center">
        <MapPin size={40} className="text-primary" fill="currentColor" />
        <div className="bg-surface-bright px-3 py-1 shadow-lg mt-1 whitespace-nowrap">
          <span className="font-headline italic text-xs">Old Man of Storr</span>
        </div>
      </div>

      {/* Bottom Drawer */}
      <section className="absolute bottom-20 left-0 w-full z-50 bg-surface border-t-[0.5px] border-primary/10">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Bookmark size={20} className="text-secondary" />
              <h2 className="font-headline text-lg italic text-primary">Saved Locations</h2>
            </div>
            <button className="font-label text-[10px] uppercase tracking-widest text-secondary hover:text-primary transition-colors">
              View All (12)
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {savedLocations.map((loc) => (
              <div key={loc.id} className="group cursor-pointer">
                <div className="aspect-[4/5] bg-surface-container-high overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img 
                    alt={loc.alt} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                    src={loc.image}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-primary/60 to-transparent">
                    <span className="font-headline text-xs text-white">{loc.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
