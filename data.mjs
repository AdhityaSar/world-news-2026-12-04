// Story content for 4 December 2026. One record per line keeps the file short and easy to audit.
export const EDITION = {
  paper: "THE WORLD IN ONE DAY",
  date: "Friday 4 December 2026",
  ticker:
    "Kyiv holds a day of mourning · Iran claims Hormuz mine hits · Kim returns from China · Huang grilled over chips · November passes 2°C",
  strap: "23 stories · 6 continents · all times UTC",
  footer:
    "Sources: BBC · Reuters · AP · Al Jazeera · Guardian · SCMP · Japan Times · France 24 · Bloomberg · Copernicus · WMO. Kill tolls from Ukrainian officials; the Hormuz mine claim is Iran's and is unverified.",
};

export const LEADS = [
  {
    n: "01",
    art: "hearing",
    kicker: "UNITED STATES · CHIPS & POWER",
    head: "Huang grilled over chips smuggled to China",
    deck: "Nvidia's chief tells senators that advanced chips reached Beijing and admits an affair with a woman alleged to be a Chinese agent. Trump defends him as Congress moves to tighten export curbs.",
    why: "Chip controls are now a domestic scandal as well as a trade war.",
    sources: "SCMP · GUARDIAN · PBS",
    tag: "SENATE HEARING",
  },
  {
    n: "02",
    art: "hormuz",
    kicker: "IRAN · OIL & SHIPPING",
    head: "Tehran claims mines hit tankers in Hormuz",
    deck: "The Revolutionary Guards say a tanker burned after striking a sea mine, a claim monitors have not confirmed. Crude settles 3% lower at $84.36 as American stockpiles swell.",
    why: "A fifth of the world's oil moves through the strait.",
    sources: "REUTERS · AL JAZEERA · UKMTO",
    tag: "MINE CLAIM",
  },
  {
    n: "03",
    art: "kyiv",
    kicker: "UKRAINE · WAR",
    head: "Kyiv mourns after three days of strikes",
    deck: "At least 19 people are killed as drones and missiles hit a shopping mall, the opera house and embassy streets. Zelensky presses allies for interceptors and new sanctions.",
    why: "Air-defence shortages leave cities exposed into winter.",
    sources: "BBC · AP · KYIV INDEPENDENT",
    tag: "DAY OF MOURNING",
  },
];

export const CARDS = [
  {
    n: "04",
    art: "train",
    kicker: "NORTH KOREA · DIPLOMACY",
    head: "Kim returns home after China visit",
    deck: "His armoured train reaches Pyongyang at dawn after Xi talks and a Tianjin port tour.",
  },
  {
    n: "05",
    art: "climate",
    kicker: "CLIMATE · COPERNICUS",
    head: "November is the first month above 2°C",
    deck: "The global average ran 2.05°C over pre-industrial levels; a supersized El Niño may last into 2027.",
  },
  {
    n: "06",
    art: "caracas",
    kicker: "VENEZUELA · POLITICS",
    head: "González returns after 27 months",
    deck: "The opposition leader comes home from exile as the dispute over the election drags on.",
  },
  {
    n: "07",
    art: "boat",
    kicker: "SENEGAL · MIGRATION",
    head: "Navy rescues 1,350 from nine boats",
    deck: "Patrols pick the migrants up off West Africa in one of the year's largest rescues.",
  },
  {
    n: "08",
    art: "heat",
    kicker: "AUSTRALIA · HEATWAVE",
    head: "Sydney swelters past 41°C",
    deck: "The first big heat of the bushfire season shuts schools and strains the grid.",
  },
  {
    n: "09",
    art: "court",
    kicker: "HONG KONG · COURTS",
    head: "Abby Choi: ex-husband convicted",
    deck: "A jury finds the model's former husband and two former in-laws guilty of her murder.",
  },
  {
    n: "10",
    art: "police",
    kicker: "SOUTH AFRICA · POLICE",
    head: "122 bodies found in Cape Town",
    deck: "Forensic and DNA teams are called in after the discovery at a site in the city.",
  },
  {
    n: "11",
    art: "strike",
    kicker: "ITALY · LABOUR",
    head: "General strike halts trains and schools",
    deck: "Unions stop rail, local transport and classrooms for 24 hours over pay and budgets.",
  },
  {
    n: "12",
    art: "riyadh",
    kicker: "SAUDI ARABIA · SECURITY",
    head: "Houthi missile debris hits Riyadh",
    deck: "Debris from an intercepted cruise missile strikes an office tower and injures four.",
  },
  {
    n: "13",
    art: "gaza",
    kicker: "GAZA · HUMANITARIAN",
    head: "Floodwaters swamp families in tents",
    deck: "Thousands battle rising water as hospitals run short of fuel and patients wait to leave.",
  },
];

export const WIRE = [
  ["ISRAEL", "Eisenkot nears a coalition deal to oust Netanyahu"],
  ["BRUSSELS", "Meta warned over scam ads in a first DSA action"],
  ["CANADA", "Bombardier jet flies at Mach 1.03, fastest since Concorde"],
  ["FRANCE", "Remains from a Paris 'human zoo' returned after 134 years"],
  ["INDIA", "Rupee at a record high before the RBI's rate call"],
  ["BRITAIN", "Flu puts 3,834 patients in English hospitals each day"],
  ["WASHINGTON", "Jobless claims fall to 181,000, lowest since 1969"],
  ["CHINA", "DeepSeek may keep its strongest models closed-source"],
  ["NORWAY", "Ruling party ousts the Nobel peace committee's chair"],
  ["BRAZIL", "Crime groups tighten their grip on the Amazon, report says"],
  ["HAITI", "Troops breach a gang port with boats and helicopters"],
  ["MEXICO", "Baja California floods force hundreds to evacuate"],
  ["SUDAN", "UN chief condemns a drone strike on an aid site"],
  ["JAPAN", "Prosecutors seek the death penalty for a deadly arson"],
  ["NIGERIA", "Dangote set for a $1.24bn payout after refinery IPO"],
  ["GUATEMALA", "Two royal Maya tombs found with more than 100 remains"],
];

export const NUMBERS = [
  ["19", "killed in three days of strikes on Kyiv"],
  ["2.05°C", "November's rise above pre-industrial levels"],
  ["1,350", "migrants rescued by Senegal's navy"],
  ["$84.36", "WTI crude a barrel, down 3% on the day"],
];

// lon, lat, place for each numbered story that sits somewhere (05 is global and carries no pin).
export const PINS = [
  [1, -77.0, 38.9, "Washington"],
  [2, 56.4, 26.6, "Hormuz"],
  [3, 30.5, 50.4, "Kyiv"],
  [4, 125.7, 39.0, "Pyongyang"],
  [6, -66.9, 10.5, "Caracas"],
  [7, -17.4, 14.7, "Dakar"],
  [8, 151.2, -33.9, "Sydney"],
  [9, 114.2, 22.3, "Hong Kong"],
  [10, 18.4, -33.9, "Cape Town"],
  [11, 12.5, 41.9, "Rome"],
  [12, 46.7, 24.7, "Riyadh"],
  [13, 34.4, 31.4, "Gaza"],
];