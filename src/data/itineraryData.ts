import { ItineraryPhase } from '../types';

export const itineraryData: ItineraryPhase[] = [
  {
    title: "Phase 1: The Emerald Isle",
    days: [
      {
        date: "July 20–21",
        title: "Dublin Arrival & Coastal Geology",
        activities: [
          {
            type: 'plan',
            title: "The Plan",
            description: "Land in Dublin, skip the rental car for now, and use the DART."
          },
          {
            type: 'activity',
            title: "Howth Cliff Path",
            description: "Walk the Howth Cliff Path to check out the Cambrian-aged quartzites and look for seals in the water below."
          },
          {
            type: 'activity',
            title: "The Dead Zoo",
            description: "The Victorian-era 'Dead Zoo' (Natural History Museum) in the city center is a fascinating, old-school stop."
          }
        ]
      },
      {
        date: "July 22–23",
        title: "The Golden Vale & Killarney",
        activities: [
          {
            type: 'drive',
            title: "The Drive",
            description: "Pick up the rental car in Dublin and drive south."
          },
          {
            type: 'activity',
            title: "Rock of Cashel",
            description: "Stop at the Rock of Cashel to explore the Carboniferous limestone outcrop, and let the kids run wild in the ruins of Hore Abbey down in the field."
          },
          {
            type: 'activity',
            title: "Torc Mountain",
            description: "Hike the upper boardwalk of Torc Mountain for a great overview of the Killarney magmatic complex without the mud."
          },
          {
            type: 'stay',
            title: "Farmyard Lane Glamping",
            description: "A great base here, with plenty of safe green space."
          }
        ]
      },
      {
        date: "July 24–26",
        title: "Galway, The Burren & The Arts Festival",
        activities: [
          {
            type: 'drive',
            title: "The Drive",
            description: "Head north toward Galway."
          },
          {
            type: 'activity',
            title: "Pollock Holes, Kilkee",
            description: "Detour to the coast at Kilkee to explore the Pollock Holes. The glacio-karst limestone here creates massive, crystal-clear tidal pools packed with shore crabs and anemones."
          },
          {
            type: 'activity',
            title: "The Burren",
            description: "Continue through the 'clints and grikes' of The Burren."
          },
          {
            type: 'festival',
            title: "Galway International Arts Festival",
            description: "Arrive in Galway right at the peak of the festival. Kate and the kids can enjoy the giant street theatre puppets, live music, and incredible energy in the Latin Quarter."
          }
        ]
      },
      {
        date: "July 27",
        title: "The Jump to Scotland (Turn 44)",
        activities: [
          {
            type: 'plan',
            title: "The Plan",
            description: "Sleep in, grab breakfast, and take the easy M6 motorway straight across to Dublin Airport. Catch a quick, 1-hour flight from Dublin to Edinburgh."
          },
          {
            type: 'celebration',
            title: "Hey Palu, Edinburgh",
            description: "Drop the bags at the hotel and head out into the city. Edinburgh’s cocktail scene is phenomenal; a spot like Hey Palu is perfect for tracking down a bespoke Negroni variation mixed with a great blanc vermouth or quinquina to ring in 44."
          }
        ]
      }
    ]
  },
  {
    title: "Phase 2: The Highlands & Lowlands",
    days: [
      {
        date: "July 28–29",
        title: "Glencoe & The Caldera",
        activities: [
          {
            type: 'drive',
            title: "The Drive",
            description: "Pick up a fresh Scottish rental car at the airport and drive into the Highlands."
          },
          {
            type: 'activity',
            title: "Glencoe Microlodges",
            description: "Sleeping in the microlodges at Glencoe puts you right inside a collapsed super-volcano. The U-shaped valleys here are textbook examples of glacial carving, perfect for capturing high-res photos for the digital textbook."
          }
        ]
      },
      {
        date: "July 30–31",
        title: "The West Coast & Isle of Skye",
        activities: [
          {
            type: 'drive',
            title: "Traigh Beach",
            description: "On the drive toward the Skye bridge, pull off at Traigh Beach near Arisaig. The white 'sand' is actually crushed shells, and low tide reveals hundreds of tiny pools teeming with marine life."
          },
          {
            type: 'activity',
            title: "Fairy Glen, Uig",
            description: "On Skye, explore the miniature, bizarre landscape of the Fairy Glen in Uig."
          },
          {
            type: 'wildlife',
            title: "Red Foxes",
            description: "Dusk is the perfect time to spot red foxes foraging along the quieter edges of the island."
          }
        ]
      },
      {
        date: "August 1–2",
        title: "Inverness & The Cairngorms",
        activities: [
          {
            type: 'drive',
            title: "The Drive",
            description: "Drive east toward Beauly and Inverness."
          },
          {
            type: 'festival',
            title: "Belladrum Tartan Heart Festival",
            description: "A fantastic, family-friendly mix of folk and world music with dedicated kids' areas and a highly welcoming atmosphere."
          },
          {
            type: 'activity',
            title: "Highland Folk Museum",
            description: "Spend an afternoon at the Highland Folk Museum to run around the old turf houses."
          }
        ]
      },
      {
        date: "August 3–4",
        title: "Edinburgh & The Extinct Volcano",
        activities: [
          {
            type: 'drive',
            title: "The Drive",
            description: "Head south to Edinburgh and drop the rental car."
          },
          {
            type: 'activity',
            title: "Arthur’s Seat",
            description: "Hike Arthur’s Seat, taking the grassy path from Dunsapie Loch for an easier ascent to the top of the Carboniferous volcanic plug."
          },
          {
            type: 'activity',
            title: "Dynamic Earth",
            description: "Spend a few hours at Dynamic Earth, right at the foot of the hill, to check out their interactive exhibits on plate tectonics and glaciation."
          }
        ]
      },
      {
        date: "August 5",
        title: "The Return Journey",
        activities: [
          {
            type: 'plan',
            title: "Step 1: Edinburgh to Dublin",
            description: "Catch the early 7:20 AM Ryanair flight from Edinburgh to Dublin."
          },
          {
            type: 'plan',
            title: "Step 2: Dublin Buffer",
            description: "This leaves a massive 5-to-8 hour buffer in Dublin to collect bags, grab a relaxed lunch, and pass through US Customs and Border Protection pre-clearance."
          },
          {
            type: 'plan',
            title: "Step 3: Transatlantic Flight",
            description: "Board the afternoon Aer Lingus transatlantic flight home, landing in New York as domestic passengers with no customs lines to wait in."
          }
        ]
      }
    ]
  }
];
