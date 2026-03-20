import { motion } from 'motion/react';
import { HotelInfo, TravelInfo } from '../types';
import { Plane, Car, Train, Home, Plus, Search, Filter, MapPin, Calendar, ClipboardCheck } from 'lucide-react';

const hotelInfo: HotelInfo[] = [
  {
    id: 'h1',
    name: 'Farmyard Lane Glamping',
    location: 'Killarney, Ireland',
    dates: 'July 22–23, 2024',
    confirmation: 'FLG-12345-IRE',
    address: 'Farmyard Lane, Killarney, Co. Kerry, Ireland'
  },
  {
    id: 'h2',
    name: 'Glencoe Microlodges',
    location: 'Glencoe, Scotland',
    dates: 'July 28–29, 2024',
    confirmation: 'GML-67890-SCO',
    address: 'Glencoe, Ballachulish, PH49 4HX, Scotland'
  }
];

const travelInfo: TravelInfo[] = [
  {
    type: 'Flight',
    details: 'Dublin (DUB) to Edinburgh (EDI)',
    confirmation: 'EI-123-DUB-EDI',
    time: 'July 27, 2024 • 11:30 AM'
  },
  {
    type: 'Car Rental',
    details: 'Dublin Airport Pickup (Enterprise)',
    confirmation: 'ENT-98765-IRE',
    time: 'July 22, 2024 • 09:00 AM'
  },
  {
    type: 'Flight',
    details: 'Edinburgh (EDI) to Dublin (DUB)',
    confirmation: 'FR-456-EDI-DUB',
    time: 'August 5, 2024 • 07:20 AM'
  }
];

export default function LogisticsScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 pb-32 px-6 md:px-12 max-w-5xl mx-auto"
    >
      <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <span className="font-label uppercase tracking-[0.3em] text-[10px] text-secondary mb-4 block">Travel Logistics</span>
          <h2 className="font-headline text-5xl md:text-7xl text-primary leading-tight italic">
            The Explorer's<br />Briefcase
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
            Add Entry
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Travel Section */}
        <section>
          <div className="flex items-center gap-3 mb-8 border-b border-primary/10 pb-4">
            <Plane size={20} className="text-primary" />
            <h3 className="font-label uppercase tracking-[0.2em] text-xs font-bold text-primary">Travel Info</h3>
          </div>
          <div className="space-y-6">
            {travelInfo.map((travel, idx) => (
              <article key={idx} className="p-6 bg-surface-container-low border border-primary/5 hover:border-primary/10 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    {travel.type === 'Flight' ? <Plane size={16} className="text-primary" /> : <Car size={16} className="text-primary" />}
                    <h4 className="font-label uppercase tracking-widest text-[10px] font-bold text-primary">{travel.type}</h4>
                  </div>
                  {travel.confirmation && (
                    <div className="px-2 py-1 bg-primary/5 rounded text-[8px] font-label uppercase tracking-widest text-primary">
                      Conf: {travel.confirmation}
                    </div>
                  )}
                </div>
                <h5 className="font-headline text-xl text-primary italic mb-2">{travel.details}</h5>
                {travel.time && (
                  <div className="flex items-center gap-2 text-secondary">
                    <Calendar size={12} />
                    <span className="font-body text-xs italic">{travel.time}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Hotel Section */}
        <section>
          <div className="flex items-center gap-3 mb-8 border-b border-primary/10 pb-4">
            <Home size={20} className="text-primary" />
            <h3 className="font-label uppercase tracking-[0.2em] text-xs font-bold text-primary">Hotel & Stay</h3>
          </div>
          <div className="space-y-6">
            {hotelInfo.map((hotel) => (
              <article key={hotel.id} className="p-6 bg-surface-container-low border border-primary/5 hover:border-primary/10 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <Home size={16} className="text-primary" />
                    <h4 className="font-label uppercase tracking-widest text-[10px] font-bold text-primary">{hotel.location}</h4>
                  </div>
                  <div className="px-2 py-1 bg-primary/5 rounded text-[8px] font-label uppercase tracking-widest text-primary">
                    Conf: {hotel.confirmation}
                  </div>
                </div>
                <h5 className="font-headline text-xl text-primary italic mb-2">{hotel.name}</h5>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-secondary">
                    <Calendar size={12} />
                    <span className="font-body text-xs italic">{hotel.dates}</span>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <MapPin size={12} />
                    <span className="font-body text-xs italic">{hotel.address}</span>
                  </div>
                </div>
                <button className="mt-6 flex items-center gap-2 text-primary font-label uppercase tracking-widest text-[9px] hover:opacity-80 transition-opacity">
                  <ClipboardCheck size={12} />
                  Check-in Details
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
