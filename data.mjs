// Story content for 4 December 2026. One record per line keeps the file short and easy to audit.
// Every story here broke on 4 December; the Senate hearing of 3 December appears only as its 4 December fallout.
export const EDITION = {
  paper: "THE WORLD IN ONE DAY",
  date: "Friday 4 December 2026",
  ticker:
    "Kyiv buries its dead · Houthi missile debris hits Riyadh · Kim returns from China · Hormuz mine claims · November passes 2°C",
  strap: "23 stories · 6 continents · all times UTC",
  footer:
    "Sources: BBC · Reuters · AP · Al Jazeera · Guardian · SCMP · Japan Times · France 24 · Bloomberg · Copernicus · KCNA · UKMTO. Kyiv toll from Ukrainian officials; the Hormuz mine claim is Iran's and is unverified.",
  datecheck:
    "DATE CHECK · every one of these 23 stories was first reported on 4 December 2026 · unverified reports carry a CLAIM tag",
};

export const LEADS = [
  {
    n: "01",
    art: "kyiv",
    kicker: "UKRAINE · WAR",
    head: "Kyiv mourns after three days of strikes",
    deck: "At least 19 killed as drones hit a mall, the opera house and embassy streets. Zelensky presses for interceptors.",
    why: "Air-defence shortages leave cities exposed into winter.",
    sources: "BBC · AP · KYIV INDEPENDENT",
    status: "CONFIRMED",
    tag: "DAY OF MOURNING",
  },
  {
    n: "02",
    art: "riyadh",
    kicker: "SAUDI ARABIA · SECURITY",
    head: "Houthi missile debris hits central Riyadh",
    deck: "Air defences intercept a cruise missile at 01:59; falling debris hits an office tower, injuring four.",
    why: "The war with Iran is now landing in Saudi cities.",
    sources: "SBS · REUTERS · AL ARABIYA",
    status: "CONFIRMED",
    tag: "INTERCEPTED",
  },
  {
    n: "03",
    art: "train",
    kicker: "NORTH KOREA · DIPLOMACY",
    head: "Kim returns home after China visit",
    deck: "His armoured train reaches Pyongyang at dawn after three days of talks with Xi and a Tianjin port tour.",
    why: "Pyongyang is balancing Beijing against Moscow.",
    sources: "KCNA · SBS · ARIRANG",
    status: "CONFIRMED",
    tag: "DAWN RETURN",
  },
];

export const CARDS = [
  {
    n: "04",
    art: "hormuz",
    kicker: "IRAN · OIL & SHIPPING",
    head: "Tehran claims mines hit tankers",
    deck: "The Revolutionary Guards say a tanker burned in the strait. Crude settles 3% lower at $84.36.",
    src: "REUTERS · UKMTO",
    status: "CLAIM",
  },
  {
    n: "05",
    art: "hearingCard",
    kicker: "UNITED STATES · CHIPS",
    head: "Trump defends Huang as chip bills move",
    deck: "The president backs Nvidia's chief after his Senate grilling; Congress advances curbs on China sales.",
    src: "SCMP · PUNCHBOWL",
    status: "REPORTED",
  },
  {
    n: "06",
    art: "climate",
    kicker: "CLIMATE · COPERNICUS",
    head: "November is the first month above 2°C",
    deck: "The global average ran 2.05°C over pre-industrial levels; a supersized El Niño may last into 2027.",
    src: "COPERNICUS · WMO",
    status: "OFFICIAL",
  },
  {
    n: "07",
    art: "caracas",
    kicker: "VENEZUELA · POLITICS",
    head: "González returns after 27 months",
    deck: "The opposition leader comes home from exile as the dispute over the election drags on.",
    src: "BBC · FRANCE 24",
    status: "CONFIRMED",
  },
  {
    n: "08",
    art: "boat",
    kicker: "SENEGAL · MIGRATION",
    head: "Navy rescues 1,350 from nine boats",
    deck: "Patrols pick the migrants up off West Africa in one of the year's largest rescues.",
    src: "REUTERS · AFP",
    status: "OFFICIAL",
  },
  {
    n: "09",
    art: "heat",
    kicker: "AUSTRALIA · HEATWAVE",
    head: "Sydney swelters past 41°C",
    deck: "The first big heat of the bushfire season shuts schools and strains the grid.",
    src: "AL JAZEERA · BOM",
    status: "OFFICIAL",
  },
  {
    n: "10",
    art: "court",
    kicker: "HONG KONG · COURTS",
    head: "Abby Choi: ex-husband convicted",
    deck: "A jury finds the model's former husband and two former in-laws guilty of her murder.",
    src: "BBC · SCMP",
    status: "VERDICT",
  },
  {
    n: "11",
    art: "police",
    kicker: "SOUTH AFRICA · POLICE",
    head: "122 bodies found in Cape Town",
    deck: "Forensic and DNA teams are called in after the discovery at a site in the city.",
    src: "SAPA · AL JAZEERA",
    status: "POLICE",
  },
  {
    n: "12",
    art: "strike",
    kicker: "ITALY · LABOUR",
    head: "General strike halts trains and schools",
    deck: "Unions stop rail, local transport and classrooms for 24 hours over pay and budgets.",
    src: "ANSA · REUTERS",
    status: "UNIONS",
  },
  {
    n: "13",
    art: "gaza",
    kicker: "GAZA · HUMANITARIAN",
    head: "Floodwaters swamp families in tents",
    deck: "Thousands battle rising water as hospitals run short of fuel and patients wait to leave.",
    src: "AL JAZEERA · OCHA",
    status: "AID AGENCIES",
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
];

export const NUMBERS = [
  ["19", "killed in three days of strikes on Kyiv"],
  ["2.05°C", "November's rise above pre-industrial levels"],
  ["1,350", "migrants rescued by Senegal's navy"],
  ["$84.36", "WTI crude a barrel, down 3% on the day"],
];

// lon, lat, place for each numbered story that sits somewhere (06 is global and carries no pin).
export const PINS = [
  [1, 30.5, 50.4, "Kyiv"],
  [2, 46.7, 24.7, "Riyadh"],
  [3, 125.7, 39.0, "Pyongyang"],
  [4, 56.4, 26.6, "Hormuz"],
  [5, -77.0, 38.9, "Washington"],
  [7, -66.9, 10.5, "Caracas"],
  [8, -17.4, 14.7, "Dakar"],
  [9, 151.2, -33.9, "Sydney"],
  [10, 114.2, 22.3, "Hong Kong"],
  [11, 18.4, -33.9, "Cape Town"],
  [12, 12.5, 41.9, "Rome"],
  [13, 34.4, 31.4, "Gaza"],
];