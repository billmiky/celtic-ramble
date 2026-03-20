import { motion } from 'motion/react';

export default function CocktailScreen() {
  const ingredients = [
    { name: 'Single Malt Scotch', amount: '2.0 oz' },
    { name: 'Highland Wildflower Honey', amount: '0.5 oz' },
    { name: 'Pressed Lemon Juice', amount: '0.75 oz' },
    { name: 'Aromatic Bitters', amount: '2 Dashes' },
    { name: 'Fresh Rosemary Sprig', amount: 'Garnish' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto pb-32"
    >
      <section className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-start">
        <div className="md:col-span-5 pt-8">
          <p className="font-label uppercase tracking-[0.2em] text-[10px] text-secondary mb-6">Volume 01 • Archive 04</p>
          <h2 className="font-headline text-5xl md:text-7xl lg:text-8xl text-primary leading-[0.9] tracking-tighter mb-8">
            Batch <br /><span className="serif-italic">Cocktail</span> <br />of the Day.
          </h2>
          <div className="w-12 h-[1px] bg-primary mb-8"></div>
          <p className="font-body text-xl lg:text-2xl text-on-surface-variant leading-relaxed mb-12">
            A restorative blend designed for the golden hour, where the peat of the north meets the wild honey of the glens.
          </p>
        </div>
        <div className="md:col-span-7 relative">
          <div className="aspect-[4/5] w-full overflow-hidden bg-surface-container shadow-2xl">
            <img 
              alt="Classic scotch cocktail" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKpDcC1rj6YxjcOXR_NFMyAq87MePuHuu1hZ6TU9ppC629Ud1YuVfEId3Ognr7ZIv91zsRY9NgLpm3AdoqByD-DbUAyqZ1iNRdktnWhfHdccqIiHvILRXx8JWiahRQEQwNih2EiVvXMcQ_K9eqibEz0cqSOJ5LwC-MjsWtdka9BHTLbEa68DCugveR42tgoFR_ln3avt4TpczjbzbyvTtj5WIAzj1ra4PbAvQ87o4vyF0wKPD-_1G-qyKmh58LZPHKtvkYiFc15jc"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 md:-left-20 bg-surface p-10 hidden md:block max-w-sm">
            <div className="border-l-[0.5px] border-primary pl-6">
              <p className="font-headline text-2xl text-secondary leading-tight">
                "The amber hue captures the exact moment the sun dips behind the Cuillin Ridge."
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-32 grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-24">
        <div className="md:col-span-4 bg-surface-container-low p-12">
          <h3 className="font-label uppercase tracking-[0.15em] text-xs text-secondary mb-10">The Components</h3>
          <ul className="space-y-8">
            {ingredients.map((ing) => (
              <li key={ing.name} className="flex justify-between items-baseline group">
                <span className="font-body text-lg text-primary">{ing.name}</span>
                <div className="flex-grow border-b border-outline-variant/30 mx-4"></div>
                <span className="font-label text-xs uppercase tracking-widest text-secondary">{ing.amount}</span>
              </li>
            ))}
          </ul>
          <button className="mt-16 w-full py-5 bg-primary text-on-primary font-label uppercase tracking-widest text-xs hover:opacity-90 transition-opacity">
            Add to Collection
          </button>
        </div>

        <div className="md:col-span-8 pt-4">
          <h3 className="font-headline text-3xl md:text-4xl text-primary mb-12">The Method of Service</h3>
          <div className="space-y-16">
            {[
              { 
                num: '01', 
                title: 'Preparation of the Vessel', 
                desc: 'Chill a heavy-bottomed rocks glass in the freezer for ten minutes. The contrast between the cold glass and the tempered spirit is essential for the first sip.' 
              },
              { 
                num: '02', 
                title: 'The Emulsion', 
                desc: 'Combine the wildflower honey and lemon juice in a mixing glass first. Stir gently until the honey has integrated into the citrus before adding the spirit.' 
              },
              { 
                num: '03', 
                title: 'The Highland Pour', 
                desc: 'Add a single large cube of clear ice to the rocks glass. Pour the mixture over the ice and finish with two drops of bitters directly onto the cube.' 
              }
            ].map((step) => (
              <div key={step.num} className="flex gap-10">
                <span className="font-label text-secondary opacity-30 text-4xl leading-none">{step.num}</span>
                <div>
                  <h4 className="font-headline text-xl text-primary mb-3">{step.title}</h4>
                  <p className="font-body text-lg text-on-surface-variant leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-40 border-t border-primary/10 pt-20">
        <h2 className="font-headline text-6xl md:text-8xl text-primary mb-12 serif-italic tracking-tighter">The Spirit of the Highlands.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          <p className="font-body text-xl text-on-surface-variant leading-relaxed">
            To understand this cocktail is to understand the geography of the Isle of Skye. The salinity of the scotch reflects the Atlantic spray, while the honey recalls the blooming heather that blankets the valleys in late August.
          </p>
          <div className="flex flex-col gap-6">
            <div className="aspect-video w-full overflow-hidden bg-surface-container">
              <img 
                alt="Mist over a highland valley" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUACPGgRYuPQa38W1iHb9wtXWlrWAnpLaxuAx3LsLt37_eTago5rqHjPNcglvzTiNgpq0NFgoJIS4s-qdJD5nIz8gtQvOeGt94HvGoCF3Oqnv3zDJ4qhCgVYYWag8lCu9qbTqlPhZgbK7VLX0RW5UZ3YwEQnO1SSX16yRpUbdjGcgF9xBgJv8fkb1CkEZipge23gpO0zOWXG8bCgTvk4OWCZ9E57n6cEhtxZtDRax9AEKjy3pfw9tO13Ha6upuCX2j58fR9Xc9MVw"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-secondary">Photo by Marcus Thorne • Glencoe, Scotland</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
