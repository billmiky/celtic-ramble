import { ArrowLeft, Users, Clock, Cloud } from 'lucide-react';
import { motion } from 'motion/react';

interface DetailScreenProps {
  onBack: () => void;
}

export default function DetailScreen({ onBack }: DetailScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-32"
    >
      {/* Top Bar Spacer */}
      <div className="h-16"></div>

      {/* Hero Section */}
      <section className="relative h-[795px] w-full overflow-hidden bg-surface-container">
        <img 
          alt="The Old Man of Storr" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo0GMh2GCiaS7LvfQ6cHsDOOUQhe-6gck-APe3NGNTsrOI9PqM0M_G510tZ0Kn23-7AbkKYq6I7EuR1mrpBPjrv_q0MCdClBfyaM-rjqoszj9Y4PRBJRGoQSe85j46ebGxhD_f5m-9aG20U4KLGvGhHvh3hH_EjoPvxMiT_uv2AuMo5mmnxbgkE-cfpxq9EgP8-UUYUWk9oApbbFZo4QcWZGjXJeqd0DFO6xNeQW1Hia5CMKJbJduDvePLNkqPiw4-FmGd3HJbsmQ"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
        <div className="absolute bottom-16 left-0 w-full px-6 md:px-12 max-w-7xl mx-auto">
          <div className="mb-4">
            <span className="font-label text-xs uppercase tracking-[0.2em] text-surface-container-lowest">VOLUME 01 • ISSUE 04</span>
          </div>
          <h2 className="font-headline text-5xl md:text-8xl text-surface-container-lowest leading-none tracking-tighter italic">
            The Old Man <br />of Storr
          </h2>
          <div className="mt-8 flex items-center gap-4">
            <div className="h-[1px] w-24 bg-surface-container-lowest/30"></div>
            <p className="font-label text-xs uppercase tracking-[0.15em] text-surface-container-lowest">Isle of Skye, Scotland</p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <p className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary mb-6">Introduction</p>
            <h3 className="font-headline text-3xl text-primary leading-tight mb-8">A monolith standing guard over the Sound of Raasay.</h3>
            <div className="bg-primary h-[0.5px] w-full opacity-10"></div>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-xl md:text-2xl text-secondary font-body leading-relaxed mb-8 italic">
              The Storr is a prime example of the Trotternish landslip, the longest such feature in Great Britain. This landscape was formed by a series of ancient volcanic eruptions and subsequent landslides, leaving behind the jagged pinnacle we see today.
            </p>
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <span className="font-label text-[10px] uppercase tracking-widest text-outline">Altitude</span>
                <p className="font-headline text-xl text-primary mt-1">719 Meters</p>
              </div>
              <div>
                <span className="font-label text-[10px] uppercase tracking-widest text-outline">Terrain</span>
                <p className="font-headline text-xl text-primary mt-1">Rugged Basalt</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Context */}
      <section className="mt-32 overflow-hidden">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-full md:w-3/5">
            <img 
              alt="Highland Landscape" 
              className="w-full aspect-[4/5] object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqnQvjSnsV_sg0CmsgwM6eGRhEMIjUNl0Ot_6ovYpEHeismbN7VkiuWz4boIuJrALSWEWlJGwEhNNgwSXiiKxwjdB7Ek-Q9al3CaKU_VRGGAm5WQzPGaQ3_1aP_iwra9w4SU9crRCUyC_bJG6IPoB1cXVqts19OCLsZeShwLTKtJmo_2UI5NkqGj7uZ_wCA0EjznHOGUF1QwPIfBOFHKOwA0eTnt4K9lIyxXBZYS6W5PSjwJ1XAPtgwgx7Kl9zVXBj17AD6MLWXUg"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="px-6 md:px-12 md:w-2/5">
            <div className="max-w-md">
              <span className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary block mb-6">Historical Context</span>
              <h4 className="font-headline text-4xl text-primary mb-8">A Storied History</h4>
              <div className="border-l border-primary/20 pl-8 space-y-6">
                <p className="text-lg leading-relaxed text-on-surface/80">
                  Legend speaks of a giant who resided on the Trotternish Ridge. When he was laid to rest, his thumb remained visible above the earth—the "Old Man" itself.
                </p>
                <p className="text-lg leading-relaxed text-on-surface/80">
                  Beyond folklore, the area serves as a vital geological record, showcasing layers of Jurassic sedimentary rocks capped by thick sequences of Paleogene lavas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Traveler's Notes */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-32">
        <h4 className="font-headline text-4xl text-primary mb-16 text-center italic">Traveler's Notes</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          <div className="bg-surface-container-high p-12 flex flex-col justify-between aspect-square">
            <Users size={40} className="text-primary" strokeWidth={1} />
            <div>
              <h6 className="font-headline text-xl text-primary mb-4">For the Family of 4</h6>
              <p className="text-secondary leading-relaxed">The main path is accessible for children aged 6+, though the final scramble to the base requires caution.</p>
            </div>
          </div>
          <div className="bg-primary text-surface p-12 flex flex-col justify-between aspect-square">
            <Clock size={40} className="text-surface-container-low" strokeWidth={1} />
            <div>
              <h6 className="font-headline text-xl text-surface-container-low mb-4">Timing & Light</h6>
              <p className="text-surface-container-low/80 leading-relaxed">Arrive at dawn to capture the first light hitting the face of the pinnacles. Allow 2-3 hours for a round trip.</p>
            </div>
          </div>
          <div className="bg-surface-container-highest p-12 flex flex-col justify-between aspect-square">
            <Cloud size={40} className="text-secondary" strokeWidth={1} />
            <div>
              <h6 className="font-headline text-xl text-primary mb-4">The Elements</h6>
              <p className="text-secondary leading-relaxed">Skye's weather is notoriously fickle. Waterproof gear and sturdy boots are non-negotiable, even on clear days.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="relative pl-12 border-l-[0.5px] border-primary">
          <p className="font-headline text-3xl md:text-5xl text-secondary leading-tight">
            "There are places in this world where the silence speaks louder than words. The Storr is one of them."
          </p>
          <cite className="block mt-8 font-label text-xs uppercase tracking-[0.2em] text-outline">— Editorial Team, Issue 04</cite>
        </div>
      </section>
    </motion.div>
  );
}
