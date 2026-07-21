export type Location = {
  slug: string;
  name: string;
  city: string;
  state: string;
  stateAbbr: string;
  address: string;
  zip: string;
  phone: string;
  email: string;
  lat: number;
  lng: number;
  pricingTier: ("foundations" | "elevate" | "unlimited")[];
  heroImage: string;
  studioImage: string;
  hours: string;
  manager: string;
  openYear: number;
  amenities: string[];
  introOffer: string;
};

const CITIES: Array<{
  city: string;
  state: string;
  stateAbbr: string;
  lat: number;
  lng: number;
  zip: string;
}> = [
  { city: "Charlotte", state: "North Carolina", stateAbbr: "NC", lat: 35.2271, lng: -80.8431, zip: "28202" },
  { city: "Raleigh", state: "North Carolina", stateAbbr: "NC", lat: 35.7796, lng: -78.6382, zip: "27601" },
  { city: "Durham", state: "North Carolina", stateAbbr: "NC", lat: 35.994, lng: -78.8986, zip: "27701" },
  { city: "Greensboro", state: "North Carolina", stateAbbr: "NC", lat: 36.0726, lng: -79.792, zip: "27401" },
  { city: "Asheville", state: "North Carolina", stateAbbr: "NC", lat: 35.5951, lng: -82.5515, zip: "28801" },
  { city: "Wilmington", state: "North Carolina", stateAbbr: "NC", lat: 34.2257, lng: -77.9447, zip: "28401" },
  { city: "Atlanta", state: "Georgia", stateAbbr: "GA", lat: 33.749, lng: -84.388, zip: "30303" },
  { city: "Buckhead", state: "Georgia", stateAbbr: "GA", lat: 33.839, lng: -84.379, zip: "30305" },
  { city: "Alpharetta", state: "Georgia", stateAbbr: "GA", lat: 34.0754, lng: -84.2941, zip: "30009" },
  { city: "Savannah", state: "Georgia", stateAbbr: "GA", lat: 32.0809, lng: -81.0912, zip: "31401" },
  { city: "Nashville", state: "Tennessee", stateAbbr: "TN", lat: 36.1627, lng: -86.7816, zip: "37203" },
  { city: "Franklin", state: "Tennessee", stateAbbr: "TN", lat: 35.9251, lng: -86.8689, zip: "37064" },
  { city: "Knoxville", state: "Tennessee", stateAbbr: "TN", lat: 35.9606, lng: -83.9207, zip: "37902" },
  { city: "Charleston", state: "South Carolina", stateAbbr: "SC", lat: 32.7765, lng: -79.9311, zip: "29401" },
  { city: "Greenville", state: "South Carolina", stateAbbr: "SC", lat: 34.8526, lng: -82.394, zip: "29601" },
  { city: "Columbia", state: "South Carolina", stateAbbr: "SC", lat: 34.0007, lng: -81.0348, zip: "29201" },
  { city: "Austin", state: "Texas", stateAbbr: "TX", lat: 30.2672, lng: -97.7431, zip: "78701" },
  { city: "Dallas", state: "Texas", stateAbbr: "TX", lat: 32.7767, lng: -96.797, zip: "75201" },
  { city: "Houston", state: "Texas", stateAbbr: "TX", lat: 29.7604, lng: -95.3698, zip: "77002" },
  { city: "San Antonio", state: "Texas", stateAbbr: "TX", lat: 29.4241, lng: -98.4936, zip: "78205" },
  { city: "Fort Worth", state: "Texas", stateAbbr: "TX", lat: 32.7555, lng: -97.3308, zip: "76102" },
  { city: "Plano", state: "Texas", stateAbbr: "TX", lat: 33.0198, lng: -96.6989, zip: "75074" },
  { city: "Denver", state: "Colorado", stateAbbr: "CO", lat: 39.7392, lng: -104.9903, zip: "80202" },
  { city: "Boulder", state: "Colorado", stateAbbr: "CO", lat: 40.015, lng: -105.2705, zip: "80302" },
  { city: "Colorado Springs", state: "Colorado", stateAbbr: "CO", lat: 38.8339, lng: -104.8214, zip: "80903" },
  { city: "Phoenix", state: "Arizona", stateAbbr: "AZ", lat: 33.4484, lng: -112.074, zip: "85004" },
  { city: "Scottsdale", state: "Arizona", stateAbbr: "AZ", lat: 33.4942, lng: -111.9261, zip: "85251" },
  { city: "Tempe", state: "Arizona", stateAbbr: "AZ", lat: 33.4255, lng: -111.94, zip: "85281" },
  { city: "Miami", state: "Florida", stateAbbr: "FL", lat: 25.7617, lng: -80.1918, zip: "33130" },
  { city: "Tampa", state: "Florida", stateAbbr: "FL", lat: 27.9506, lng: -82.4572, zip: "33602" },
  { city: "Orlando", state: "Florida", stateAbbr: "FL", lat: 28.5383, lng: -81.3792, zip: "32801" },
  { city: "Jacksonville", state: "Florida", stateAbbr: "FL", lat: 30.3322, lng: -81.6557, zip: "32202" },
  { city: "Fort Lauderdale", state: "Florida", stateAbbr: "FL", lat: 26.1224, lng: -80.1373, zip: "33301" },
  { city: "Chicago", state: "Illinois", stateAbbr: "IL", lat: 41.8781, lng: -87.6298, zip: "60601" },
  { city: "Naperville", state: "Illinois", stateAbbr: "IL", lat: 41.7508, lng: -88.1535, zip: "60540" },
  { city: "Columbus", state: "Ohio", stateAbbr: "OH", lat: 39.9612, lng: -82.9988, zip: "43215" },
  { city: "Cincinnati", state: "Ohio", stateAbbr: "OH", lat: 39.1031, lng: -84.512, zip: "45202" },
  { city: "Cleveland", state: "Ohio", stateAbbr: "OH", lat: 41.4993, lng: -81.6944, zip: "44114" },
  { city: "Indianapolis", state: "Indiana", stateAbbr: "IN", lat: 39.7684, lng: -86.1581, zip: "46204" },
  { city: "Louisville", state: "Kentucky", stateAbbr: "KY", lat: 38.2527, lng: -85.7585, zip: "40202" },
  { city: "Richmond", state: "Virginia", stateAbbr: "VA", lat: 37.5407, lng: -77.436, zip: "23219" },
  { city: "Virginia Beach", state: "Virginia", stateAbbr: "VA", lat: 36.8529, lng: -75.978, zip: "23451" },
  { city: "Arlington", state: "Virginia", stateAbbr: "VA", lat: 38.8816, lng: -77.091, zip: "22201" },
  { city: "Washington", state: "District of Columbia", stateAbbr: "DC", lat: 38.9072, lng: -77.0369, zip: "20001" },
  { city: "Baltimore", state: "Maryland", stateAbbr: "MD", lat: 39.2904, lng: -76.6122, zip: "21201" },
  { city: "Bethesda", state: "Maryland", stateAbbr: "MD", lat: 38.9847, lng: -77.0947, zip: "20814" },
  { city: "Philadelphia", state: "Pennsylvania", stateAbbr: "PA", lat: 39.9526, lng: -75.1652, zip: "19102" },
  { city: "Pittsburgh", state: "Pennsylvania", stateAbbr: "PA", lat: 40.4406, lng: -79.9959, zip: "15222" },
  { city: "Boston", state: "Massachusetts", stateAbbr: "MA", lat: 42.3601, lng: -71.0589, zip: "02108" },
  { city: "Cambridge", state: "Massachusetts", stateAbbr: "MA", lat: 42.3736, lng: -71.1097, zip: "02139" },
  { city: "New York", state: "New York", stateAbbr: "NY", lat: 40.7128, lng: -74.006, zip: "10001" },
  { city: "Brooklyn", state: "New York", stateAbbr: "NY", lat: 40.6782, lng: -73.9442, zip: "11201" },
  { city: "Jersey City", state: "New Jersey", stateAbbr: "NJ", lat: 40.7178, lng: -74.0431, zip: "07302" },
  { city: "Seattle", state: "Washington", stateAbbr: "WA", lat: 47.6062, lng: -122.3321, zip: "98101" },
  { city: "Bellevue", state: "Washington", stateAbbr: "WA", lat: 47.6101, lng: -122.2015, zip: "98004" },
  { city: "Portland", state: "Oregon", stateAbbr: "OR", lat: 45.5152, lng: -122.6784, zip: "97201" },
  { city: "Los Angeles", state: "California", stateAbbr: "CA", lat: 34.0522, lng: -118.2437, zip: "90012" },
  { city: "San Diego", state: "California", stateAbbr: "CA", lat: 32.7157, lng: -117.1611, zip: "92101" },
  { city: "Irvine", state: "California", stateAbbr: "CA", lat: 33.6846, lng: -117.8265, zip: "92602" },
  { city: "San Francisco", state: "California", stateAbbr: "CA", lat: 37.7749, lng: -122.4194, zip: "94102" },
  { city: "Sacramento", state: "California", stateAbbr: "CA", lat: 38.5816, lng: -121.4944, zip: "95814" },
  { city: "Minneapolis", state: "Minnesota", stateAbbr: "MN", lat: 44.9778, lng: -93.265, zip: "55401" },
  { city: "Kansas City", state: "Missouri", stateAbbr: "MO", lat: 39.0997, lng: -94.5786, zip: "64105" },
  { city: "St. Louis", state: "Missouri", stateAbbr: "MO", lat: 38.627, lng: -90.1994, zip: "63101" },
];

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=2000&q=80",
];

const STUDIO_IMAGES = [
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1593079831268-3381b0db4a04?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1600&q=80",
];

const MANAGERS = [
  "Jordan Hale",
  "Casey Rivera",
  "Morgan Blake",
  "Alex Quinn",
  "Taylor Brooks",
  "Riley Chen",
  "Sam Ortiz",
  "Jamie Knox",
];

const AMENITY_SETS = [
  ["Small group training", "Recovery zone", "Member lounge", "Private showers"],
  ["Performance floor", "Mobility studio", "Hydration bar", "Lockers"],
  ["Open floor", "Turf sprint lane", "Sauna access", "Retail wall"],
];

function slugify(city: string, stateAbbr: string) {
  return `${city.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${stateAbbr.toLowerCase()}`;
}

export const locations: Location[] = CITIES.map((c, i) => {
  const streetNum = 100 + ((i * 37) % 800);
  const streets = ["Main St", "Market St", "Trade St", "Park Ave", "Oak Blvd", "Fitness Way"];
  const street = streets[i % streets.length];
  const tiers: Location["pricingTier"] =
    i % 5 === 0
      ? ["foundations", "elevate", "unlimited"]
      : i % 3 === 0
        ? ["elevate", "unlimited"]
        : ["foundations", "elevate", "unlimited"];

  return {
    slug: slugify(c.city, c.stateAbbr),
    name: `ISI® ${c.city}`,
    city: c.city,
    state: c.state,
    stateAbbr: c.stateAbbr,
    address: `${streetNum} ${street}`,
    zip: c.zip,
    phone: `704555${String(1000 + i).slice(-4)}`,
    email: `${c.city.toLowerCase().replace(/[^a-z]/g, "")}@isielite.demo`,
    lat: c.lat,
    lng: c.lng,
    pricingTier: tiers,
    heroImage: HERO_IMAGES[i % HERO_IMAGES.length],
    studioImage: STUDIO_IMAGES[i % STUDIO_IMAGES.length],
    hours: "Mon–Fri 5:00a–8:00p · Sat 7:00a–1:00p · Sun closed",
    manager: MANAGERS[i % MANAGERS.length],
    openYear: 2018 + (i % 7),
    amenities: AMENITY_SETS[i % AMENITY_SETS.length],
    introOffer: i % 2 === 0 ? "$49 Intro Week" : "$79 2-Week Unlock",
  };
});

export function getLocationBySlug(slug: string) {
  return locations.find((l) => l.slug === slug);
}

export function getLocationsByState() {
  const map = new Map<string, Location[]>();
  for (const loc of locations) {
    const key = loc.state;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(loc);
  }
  return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
}

export function searchLocations(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return locations;
  return locations.filter(
    (l) =>
      l.city.toLowerCase().includes(q) ||
      l.state.toLowerCase().includes(q) ||
      l.stateAbbr.toLowerCase().includes(q) ||
      l.zip.includes(q) ||
      l.name.toLowerCase().includes(q)
  );
}
