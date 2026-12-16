import medicalCentersData from "@/data/medical-centers.json";
import { centerAreas, NO_STREET_ADDRESS, cityProvince } from "@/data/center-areas";

export interface MedicalCenter {
  id: string;
  name: string;
  slug: string;
  country: string;
  city: string;
  addressLine1: string;
  addressLine2?: string;
  phone: string;
  email?: string;
  website?: string;
  rating?: number;
  workingHours?: string;
  source?: string;
}

export function getAllMedicalCenters(): MedicalCenter[] {
  return medicalCentersData as MedicalCenter[];
}

export function getMedicalCenterBySlug(slug: string): MedicalCenter | undefined {
  return getAllMedicalCenters().find((center) => center.slug === slug);
}

/**
 * Dynamically extract unique cities from the medical center dataset,
 * sort them alphabetically, and place "All Cities" as the first option.
 */
export function getAvailableCities(): string[] {
  const centers = getAllMedicalCenters();
  const citySet = new Set<string>();
  
  centers.forEach((center) => {
    if (center.city && center.city.trim() !== "") {
      citySet.add(center.city.trim());
    }
  });

  const sortedCities = Array.from(citySet).sort((a, b) => a.localeCompare(b));
  return ["All Cities", ...sortedCities];
}

/**
 * Filter medical centers by city dropdown selection and optional text search query
 */
export function filterMedicalCenters(selectedCity: string, searchQuery: string): MedicalCenter[] {
  let list = getAllMedicalCenters();

  if (selectedCity && selectedCity !== "All Cities") {
    list = list.filter(
      (center) => center.city.toLowerCase() === selectedCity.toLowerCase()
    );
  }

  if (searchQuery && searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(
      (center) =>
        center.name.toLowerCase().includes(q) ||
        center.city.toLowerCase().includes(q) ||
        center.addressLine1.toLowerCase().includes(q) ||
        (center.addressLine2 && center.addressLine2.toLowerCase().includes(q))
    );
  }

  return list;
}

/**
 * Convert a city name to a clean URL slug (e.g. "Lahore" -> "lahore", "D.G. Khan" -> "d-g-khan")
 */
export function slugifyCity(cityName: string): string {
  return cityName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/**
 * Return all city objects with original name and URL slug
 */
export function getAllCitySlugs(): { city: string; slug: string }[] {
  const cities = getAvailableCities().filter((c) => c !== "All Cities");
  return cities.map((city) => ({
    city,
    slug: slugifyCity(city),
  }));
}

/**
 * Find city name by its slug
 */
export function getCityBySlug(slug: string): string | undefined {
  const cityObj = getAllCitySlugs().find((item) => item.slug === slug);
  return cityObj ? cityObj.city : undefined;
}

/**
 * Return tailored 100-200 word unique guide for each Pakistani city
 */
export function getCityGuide(cityName: string): {
  overview: string;
  districts: string;
  bookingNote: string;
} {
  const centers = getAllMedicalCenters().filter(
    (c) => c.city.toLowerCase() === cityName.toLowerCase()
  );
  const count = centers.length;

  const cityGuides: Record<string, { overview: string; districts: string; bookingNote: string }> = {
    Lahore: {
      overview: `Lahore has ${count} Wafid approved GAMCA medical centres, the longest list in Punjab. Candidates from Sheikhupura, Kasur and Okara usually travel to Lahore for their test.`,
      districts: `Most of the centres sit in Johar Town and Allama Iqbal Town, with others in Faisal Town, Old Muslim Town and Quaid-e-Azam Town, so check which side of the city your slip names before you travel.`,
      bookingNote: `When you book a token for Lahore, Wafid assigns one of these ${count} centres. You cannot pick the exact clinic, but your slip shows its name and address before you travel. Bring your original passport, CNIC, photos and the printed slip.`,
    },
    Karachi: {
      overview: `Karachi has ${count} Wafid approved GAMCA medical centres, serving candidates from across Sindh and Balochistan.`,
      districts: `Most are in PECHS Block 6 and along Shahrah-e-Faisal, with a second group in DHA Phase II Extension and single centres on Korangi Road and Shaheed-e-Millat Road.`,
      bookingNote: `Your Wafid token assigns the centre, and the slip names it. Check whether it is in PECHS or DHA before you leave, since the two are a long drive apart in traffic.`,
    },
    Islamabad: {
      overview: `Islamabad has ${count} Wafid approved GAMCA medical centres, used by candidates from the capital, northern Punjab and Azad Kashmir.`,
      districts: `They are spread across sectors: G-8, G-9 and G-10, I-11, Blue Area and H-8, with one in Soan Gardens near the expressway. Parking in G-8 and Blue Area fills early, so public transport or a ride service is often quicker.`,
      bookingNote: `Wafid assigns your centre when the token is booked, and the slip shows its sector and address. Candidates who live in Rawalpindi can book in either city.`,
    },
    Rawalpindi: {
      overview: `Rawalpindi has ${count} Wafid approved GAMCA medical centres, serving Rawalpindi division, Attock, Chakwal, Jhelum and Azad Kashmir.`,
      districts: `More than half are in Satellite Town, with others on Murree Road, Peshawar Road, IJP Road, Shakrial, Rawal Town and in the Cantonment. Because so many centres share Satellite Town, read the full address on your slip, not just the name.`,
      bookingNote: `Express Medical Centre in Rawalpindi (Dhok Dalal) is a different clinic from Express Medical Center in Peshawar. Living between the twin cities? You can also book in Islamabad.`,
    },
    Peshawar: {
      overview: `Peshawar has ${count} Wafid approved GAMCA medical centres, the largest list in Pakistan, serving candidates from across Khyber Pakhtunkhwa including Mardan, Charsadda and the merged districts.`,
      districts: `The centres run along University Road, Ring Road and in Hayatabad, with others on GT Road, Saddar Road and in Sufaid Dheri.`,
      bookingNote: `With ${count} centres, the one on your slip may be far from where you stay, so check the address the evening before. Candidates from Swat and Dir can also book in Chakdara.`,
    },
    Multan: {
      overview: `Multan serves as the major Gulf medical examination destination for South Punjab, housing ${count} certified Wafid centers. It accommodates candidates from Khanewal, Muzaffargarh, Lodhran, and Vehari.`,
      districts: `Centers are strategically located around Abdali Road, Nishtar Road, and Bosan Road, close to medical institutions and major city highways.`,
      bookingNote: `Wafid system rules designate an authorized Multan medical center automatically upon booking. Candidates must attend their appointed clinic in Multan for laboratory and physical evaluations.`,
    },
    Gujranwala: {
      overview: `Gujranwala features ${count} official Wafid medical examination clinics, catering to expatriates from the industrial Golden Triangle including Hafizabad and surrounding rural zones.`,
      districts: `Accredited clinics are located along the main GT Road, Model Town, and Civil Lines areas, making arrival simple from nearby towns.`,
      bookingNote: `Your GAMCA appointment slip will identify the exact Gujranwala clinic assigned to you. Prepare your original passport, CNIC, and fee confirmation before your visit.`,
    },
    Faisalabad: {
      overview: `Faisalabad provides ${count} authorized Wafid diagnostic centers servicing the industrial workforce and candidates from Jhang, Toba Tek Singh, and Chiniot.`,
      districts: `The approved centers are positioned in central commercial zones including Civil Lines and Jaranwala Road, close to district healthcare hubs.`,
      bookingNote: `Applicants choosing Faisalabad as their examination city receive an automated assignment to an approved clinic. Test results are uploaded digitally to the Wafid portal.`,
    },
    Chakdara: {
      overview: `Chakdara hosts ${count} accredited Wafid medical centers in Lower Dir, providing an essential local testing facility for workers from Malakand, Swat, Dir, and northern KPK regions.`,
      districts: `Centers are located along the main GT Road and University Road corridor, saving northern candidates long travel times to Peshawar or Islamabad.`,
      bookingNote: `When applying for your token, select Chakdara as your examination city to receive an appointment at one of Lower Dir's certified Wafid clinics.`,
    },
    Sialkot: {
      overview: `Sialkot has ${count} Wafid-approved diagnostic clinics designed to serve expatriates and overseas professionals from Sialkot, Daska, Pasrur, and Narowal.`,
      districts: `The clinics are situated near Paris Road and Kashmir Road, easily reachable from the city center and Sambrial dry port corridors.`,
      bookingNote: `Select Sialkot during online token application to receive your Wafid appointment slip for medical and laboratory examinations.`,
    },
    Bahawalpur: {
      overview: `Bahawalpur houses ${count} certified Wafid centers serving overseas candidates from Bahawalpur division, Lodhran, and Rahim Yar Khan districts.`,
      districts: `The centers are located in accessible urban sectors including Model Town A and Circular Road near the central commercial hub.`,
      bookingNote: `Your Wafid appointment token will specify your designated Bahawalpur center. Ensure you bring all mandatory documents on your test day.`,
    },
  };

  if (cityGuides[cityName]) {
    return cityGuides[cityName];
  }

  return {
    overview: `${cityName} offers ${count} official Wafid-approved medical examination centers providing pre-departure health screenings for Pakistani candidates traveling to GCC countries.`,
    districts: `Centers in ${cityName} are equipped with standard diagnostic laboratories meeting Gulf Health Council (GHC) specifications.`,
    bookingNote: `Under Wafid regulations, your appointment center is assigned automatically when booking your token online. Carry your original passport and CNIC on the appointment date.`,
  };
}

/**
 * Return nearby cities for contextual cross-linking
 */
export function getNearbyCities(cityName: string): { city: string; slug: string }[] {
  const nearbyMap: Record<string, string[]> = {
    Lahore: ["Gujranwala", "Faisalabad", "Sialkot"],
    Karachi: ["Multan", "Lahore", "Rawalpindi"],
    Islamabad: ["Rawalpindi", "Peshawar", "Gujranwala"],
    Rawalpindi: ["Islamabad", "Peshawar", "Gujranwala"],
    Peshawar: ["Rawalpindi", "Islamabad", "Chakdara"],
    Multan: ["Bahawalpur", "Faisalabad", "Lahore"],
    Gujranwala: ["Sialkot", "Lahore", "Faisalabad"],
    Faisalabad: ["Lahore", "Gujranwala", "Multan"],
    Chakdara: ["Peshawar", "Islamabad", "Rawalpindi"],
    Sialkot: ["Gujranwala", "Lahore", "Faisalabad"],
    Bahawalpur: ["Multan", "Faisalabad", "Lahore"],
  };

  const targets = nearbyMap[cityName] || ["Lahore", "Karachi", "Islamabad"];
  return targets.map((c) => ({
    city: c,
    slug: slugifyCity(c),
  }));
}

// ---------------------------------------------------------------------------
// Per-centre details for the centre pages. Everything here is worked out from
// the Wafid directory record itself (address, contact fields, city), so no
// timings, fees or other facts are added that the record does not hold.
// ---------------------------------------------------------------------------


const ADMIN_SEGMENT =
  /(\b(tehsil|district|division)\s*$|^\s*(khyber pakhtunkhwa|punjab|sindh|pakistan|islamabad capital territory|zone 1)\s*\.?\s*$|^\s*\d{5}\s*$)/i;

/** Remove geocoder filler (tehsil, district, postcode) and phone/fax lines from an address. */
export function getCleanAddress(center: MedicalCenter): string {
  const lines = [center.addressLine1, center.addressLine2]
    .filter((l): l is string => Boolean(l && l.trim() && l.trim() !== "-"))
    .filter((l) => !/phone|fax/i.test(l));
  const unique = lines.filter((l, i) => lines.indexOf(l) === i);
  const parts = unique
    .join(", ")
    .split(",")
    .map((p) => p.trim().replace(/^[-–]\s*/, ""))
    .filter((p) => p && !ADMIN_SEGMENT.test(p));
  const seen = new Set<string>();
  const deduped = parts.filter((p) => {
    const key = p.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return deduped.join(", ");
}

export function getCenterArea(center: MedicalCenter): string | undefined {
  const area = centerAreas[center.id];
  if (!area || area.toLowerCase() === center.city.toLowerCase()) return undefined;
  return area;
}

export function getCityProvince(city: string): string | undefined {
  return cityProvince[city];
}

/** True when the record has no street-level address, so the page stays out of Google. */
export function isCenterNoIndex(center: MedicalCenter): boolean {
  return NO_STREET_ADDRESS.has(center.id);
}

const GENERIC_NAME_WORDS = new Set([
  "al", "diagnostic", "diagnostics", "center", "centre", "medical", "clinic", "clinical",
  "services", "service", "health", "healthcare", "lab", "labs", "laboratory", "and",
  "complex", "medcare", "care",
]);

function nameKey(name: string): string {
  const words = name
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .split(/\s+/)
    .filter((w) => w && !GENERIC_NAME_WORDS.has(w));
  return words[0] ?? "";
}

/** Other centres whose name starts the same way (e.g. Express Medical Center vs Centre). */
export function getSimilarNamedCenters(center: MedicalCenter): MedicalCenter[] {
  const key = nameKey(center.name);
  if (key.length < 3) return [];
  return getAllMedicalCenters().filter(
    (c) => c.id !== center.id && nameKey(c.name) === key
  );
}

/** Centres in the same city: same area first, then the rest of the city. */
export function getNearbyCenters(
  center: MedicalCenter,
  limit = 6
): { sameArea: MedicalCenter[]; others: MedicalCenter[]; cityTotal: number } {
  const area = centerAreas[center.id];
  const inCity = getAllMedicalCenters().filter(
    (c) => c.city === center.city && c.id !== center.id
  );
  const sameArea = area ? inCity.filter((c) => centerAreas[c.id] === area) : [];
  const others = inCity.filter((c) => !sameArea.includes(c));
  const shownSame = sameArea.slice(0, limit);
  const shownOthers = others.slice(0, Math.max(0, limit - shownSame.length));
  return { sameArea: shownSame, others: shownOthers, cityTotal: inCity.length + 1 };
}

/** How many centres in the city share this centre's area (including itself). */
export function getAreaCount(center: MedicalCenter): number {
  const area = centerAreas[center.id];
  if (!area) return 1;
  return getAllMedicalCenters().filter(
    (c) => c.city === center.city && centerAreas[c.id] === area
  ).length;
}
