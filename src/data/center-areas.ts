/**
 * Neighbourhood or road for each medical centre, taken only from the
 * address in the Wafid directory record (medical-centers.json).
 * Centres in the same city with the same area are listed as "nearby".
 *
 * Centres whose record has no street-level address are listed in
 * NO_STREET_ADDRESS: their pages are kept out of Google (noindex) until a
 * real address is added.
 */
export const centerAreas: Record<string, string> = {
  // Karachi
  "mc-001": "PECHS Block 6, Shahrah-e-Faisal",
  "mc-012": "PECHS Block 6, Shahrah-e-Faisal",
  "mc-015": "PECHS Block 6, Shahrah-e-Faisal",
  "mc-081": "PECHS Block 6, Shahrah-e-Faisal",
  "mc-082": "PECHS Block 6, Shahrah-e-Faisal",
  "mc-119": "PECHS Block 6, Shahrah-e-Faisal",
  "mc-128": "PECHS Block 6, Shahrah-e-Faisal",
  "mc-129": "PECHS Block 6, Shahrah-e-Faisal",
  "mc-142": "PECHS Block 6, Shahrah-e-Faisal",
  "mc-016": "Shaheed-e-Millat Road",
  "mc-070": "Shaheed-e-Millat Road",
  "mc-017": "DHA Phase II Extension",
  "mc-059": "DHA Phase II Extension",
  "mc-116": "DHA Phase II Extension",
  "mc-068": "Tipu Sultan Road",
  "mc-084": "Korangi Road",

  // Peshawar
  "mc-002": "University Road",
  "mc-026": "University Road",
  "mc-028": "University Road",
  "mc-047": "University Road",
  "mc-009": "GT Road",
  "mc-080": "GT Road",
  "mc-085": "GT Road",
  "mc-136": "GT Road",
  "mc-013": "Saddar and Cantt",
  "mc-033": "Saddar and Cantt",
  "mc-107": "Saddar and Cantt",
  "mc-122": "Saddar and Cantt",
  "mc-018": "Ring Road, Hayatabad side",
  "mc-035": "Ring Road, Hayatabad side",
  "mc-039": "Ring Road, Hayatabad side",
  "mc-073": "Ring Road, Hayatabad side",
  "mc-027": "Ring Road, Dalazak side",
  "mc-078": "Ring Road, Dalazak side",
  "mc-041": "Ring Road",
  "mc-050": "Ring Road",
  "mc-053": "Ring Road",
  "mc-056": "Ring Road",
  "mc-065": "Ring Road",
  "mc-071": "Ring Road",
  "mc-072": "Ring Road",
  "mc-088": "Ring Road",
  "mc-121": "Ring Road",
  "mc-021": "Sufaid Dheri",
  "mc-140": "Peshawar",

  // Lahore
  "mc-008": "Johar Town",
  "mc-029": "Johar Town",
  "mc-040": "Johar Town",
  "mc-062": "Johar Town",
  "mc-064": "Johar Town",
  "mc-066": "Johar Town",
  "mc-067": "Johar Town",
  "mc-090": "Johar Town",
  "mc-098": "Johar Town",
  "mc-112": "Johar Town",
  "mc-130": "Johar Town",
  "mc-003": "Allama Iqbal Town",
  "mc-024": "Allama Iqbal Town",
  "mc-031": "Muslim Town",
  "mc-139": "Muslim Town",
  "mc-101": "Garden Town",
  "mc-108": "Garden Town",
  "mc-025": "Quaid-e-Azam Town",
  "mc-044": "Faisal Town",
  "mc-079": "Valencia Town",
  "mc-093": "Model Town",

  // Rawalpindi
  "mc-007": "Satellite Town",
  "mc-014": "Satellite Town",
  "mc-046": "Satellite Town",
  "mc-051": "Satellite Town",
  "mc-074": "Satellite Town",
  "mc-076": "Satellite Town",
  "mc-111": "Satellite Town",
  "mc-117": "Satellite Town",
  "mc-134": "Satellite Town",
  "mc-069": "Saddar and Cantt",
  "mc-125": "Saddar and Cantt",
  "mc-097": "IJP Road",
  "mc-131": "IJP Road",
  "mc-030": "Peshawar Road",
  "mc-042": "Dhok Dalal, Rawal Town",
  "mc-054": "Shakrial",
  "mc-106": "Murree Road",
  "mc-133": "Rawal Road",

  // Islamabad
  "mc-037": "G-8",
  "mc-110": "G-8",
  "mc-127": "G-8",
  "mc-114": "G-9",
  "mc-049": "G-10",
  "mc-077": "G-10",
  "mc-109": "G-10",
  "mc-087": "I-11",
  "mc-115": "I-11",
  "mc-135": "I-11",
  "mc-063": "Blue Area",
  "mc-120": "H-8",
  "mc-089": "Soan Gardens",
  "mc-103": "Expressway, Khanna",

  // Multan
  "mc-006": "Khanewal Road",
  "mc-045": "Khanewal Road",
  "mc-061": "Khanewal Road",
  "mc-086": "Khanewal Road",
  "mc-141": "Khanewal Road",
  "mc-057": "MA Jinnah Road",
  "mc-100": "MA Jinnah Road",
  "mc-124": "MA Jinnah Road",
  "mc-011": "General Bus Stand Road",
  "mc-052": "Qazzafi Chowk",
  "mc-058": "MPS Road",
  "mc-060": "Chowk Kumharanwala",
  "mc-104": "Kekar Stop",

  // Gujranwala
  "mc-022": "Sialkot Bypass",
  "mc-023": "Sialkot Bypass",
  "mc-055": "Sialkot Bypass",
  "mc-099": "Sialkot Bypass",
  "mc-004": "DC Road",
  "mc-034": "DC Road",
  "mc-083": "GT Road",
  "mc-092": "GT Road",
  "mc-010": "Sialkot Road",
  "mc-032": "Muneer Chowk",
  "mc-043": "Kashmir Road",
  "mc-113": "Sui Gas Road",

  // Chakdara
  "mc-005": "University Road",
  "mc-019": "University Road",
  "mc-105": "University Road",
  "mc-095": "Nowshera-Chitral Road",
  "mc-102": "Nowshera-Chitral Road",
  "mc-132": "Nowshera-Chitral Road",
  "mc-036": "Dir-Chakdara Road",
  "mc-096": "Agriculture Bank area",
  "mc-118": "Pul Chowki",
  "mc-020": "Chakdara",

  // Faisalabad
  "mc-075": "Samundari Road",
  "mc-091": "Satiana Road",
  "mc-126": "Susan Road",
  "mc-137": "Sheikhupura Road",

  // Bahawalpur
  "mc-038": "Model Town A",
  "mc-138": "Ghaznavi Road",

  // Sialkot
  "mc-048": "Wazirabad Road",
  "mc-094": "Khadim Ali Road",
};

/** Records with no street-level address: kept out of Google for now. */
export const NO_STREET_ADDRESS = new Set<string>(["mc-020", "mc-140"]);

/** Province of each city, used in schema and copy. */
export const cityProvince: Record<string, string> = {
  Karachi: "Sindh",
  Lahore: "Punjab",
  Rawalpindi: "Punjab",
  Multan: "Punjab",
  Gujranwala: "Punjab",
  Faisalabad: "Punjab",
  Bahawalpur: "Punjab",
  Sialkot: "Punjab",
  Peshawar: "Khyber Pakhtunkhwa",
  Chakdara: "Khyber Pakhtunkhwa",
  Islamabad: "Islamabad Capital Territory",
};
