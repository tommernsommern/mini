/**
 * Generates a large bank of Fermi-style estimation questions.
 * Answers are drawn from well-documented public statistics and physical facts.
 * Run: node scripts/generate-questions.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "..", "src", "data", "questions.json");

/** @typedef {{ id: string, category: string, prompt: string, answer: number, unit: string, napkin: string, source: string }} Q */

/** @type {Q[]} */
const questions = [];
let seq = 0;

function add(q) {
  seq += 1;
  questions.push({
    id: `q-${String(seq).padStart(5, "0")}`,
    ...q,
  });
}

const COUNTRIES = [
  ["China", 1412000000],
  ["India", 1428000000],
  ["United States", 333000000],
  ["Indonesia", 277000000],
  ["Pakistan", 240000000],
  ["Brazil", 216000000],
  ["Nigeria", 223000000],
  ["Bangladesh", 173000000],
  ["Russia", 144000000],
  ["Mexico", 129000000],
  ["Japan", 125000000],
  ["Ethiopia", 126000000],
  ["Philippines", 117000000],
  ["Egypt", 112000000],
  ["Vietnam", 99000000],
  ["DR Congo", 102000000],
  ["Turkey", 86000000],
  ["Iran", 89000000],
  ["Germany", 84000000],
  ["Thailand", 72000000],
  ["United Kingdom", 68000000],
  ["France", 68000000],
  ["Italy", 59000000],
  ["South Africa", 60000000],
  ["South Korea", 52000000],
  ["Spain", 48000000],
  ["Argentina", 46000000],
  ["Canada", 40000000],
  ["Poland", 38000000],
  ["Australia", 27000000],
  ["Malaysia", 34000000],
  ["Peru", 34000000],
  ["Saudi Arabia", 37000000],
  ["Uzbekistan", 36000000],
  ["Ghana", 34000000],
  ["Nepal", 31000000],
  ["Venezuela", 28000000],
  ["Yemen", 34000000],
  ["North Korea", 26000000],
  ["Taiwan", 23000000],
  ["Sri Lanka", 22000000],
  ["Romania", 19000000],
  ["Chile", 20000000],
  ["Netherlands", 18000000],
  ["Belgium", 12000000],
  ["Sweden", 10000000],
  ["Portugal", 10000000],
  ["Greece", 10000000],
  ["Czechia", 11000000],
  ["Hungary", 9700000],
  ["Israel", 9700000],
  ["Austria", 9100000],
  ["Switzerland", 8900000],
  ["Denmark", 5900000],
  ["Finland", 5600000],
  ["Norway", 5500000],
  ["Ireland", 5100000],
  ["New Zealand", 5200000],
  ["Singapore", 5900000],
  ["Uruguay", 3400000],
  ["Croatia", 3900000],
  ["Georgia", 3700000],
  ["Mongolia", 3400000],
  ["Armenia", 2800000],
  ["Qatar", 2700000],
  ["Lithuania", 2800000],
  ["Jamaica", 2800000],
  ["Albania", 2800000],
  ["Latvia", 1900000],
  ["Estonia", 1300000],
  ["Cyprus", 1300000],
  ["Luxembourg", 660000],
  ["Malta", 540000],
  ["Iceland", 380000],
  ["Belize", 410000],
  ["Barbados", 280000],
  ["Monaco", 39000],
  ["San Marino", 34000],
  ["Liechtenstein", 39000],
  ["Vatican City", 800],
];

const CITIES = [
  ["Tokyo metro area", 37000000],
  ["Delhi metro area", 32000000],
  ["Shanghai", 29000000],
  ["São Paulo metro area", 22000000],
  ["Mexico City metro area", 22000000],
  ["Cairo metro area", 22000000],
  ["Mumbai metro area", 21000000],
  ["Beijing", 22000000],
  ["Dhaka metro area", 23000000],
  ["Osaka metro area", 19000000],
  ["New York City metro area", 19000000],
  ["Karachi", 17000000],
  ["Buenos Aires metro area", 15000000],
  ["Chongqing", 32000000],
  ["Istanbul", 16000000],
  ["Lagos metro area", 21000000],
  ["Manila metro area", 14000000],
  ["Guangzhou", 19000000],
  ["Rio de Janeiro metro area", 13000000],
  ["Los Angeles metro area", 13000000],
  ["Moscow", 13000000],
  ["Paris metro area", 12000000],
  ["Jakarta metro area", 34000000],
  ["Seoul metro area", 26000000],
  ["London metro area", 14000000],
  ["Bangkok metro area", 17000000],
  ["Lima metro area", 11000000],
  ["Chicago metro area", 9500000],
  ["Tehran", 9500000],
  ["Shenzhen", 18000000],
  ["Hong Kong", 7500000],
  ["Singapore city-state", 5900000],
  ["Berlin", 3700000],
  ["Madrid", 3300000],
  ["Toronto metro area", 6300000],
  ["Sydney metro area", 5300000],
  ["Melbourne metro area", 5100000],
  ["Cape Town metro area", 4800000],
  ["Nairobi", 4400000],
  ["Barcelona metro area", 5600000],
  ["Rome", 2800000],
  ["Stockholm metro area", 2400000],
  ["Vienna", 2000000],
  ["Oslo metro area", 1400000],
  ["Reykjavik metro area", 240000],
  ["Nuuk", 19000],
];

const RIVERS = [
  ["Nile", 6650],
  ["Amazon", 6400],
  ["Yangtze", 6300],
  ["Mississippi-Missouri", 6275],
  ["Yenisei-Angara", 5539],
  ["Yellow River", 5464],
  ["Ob-Irtysh", 5410],
  ["Congo", 4700],
  ["Amur", 4444],
  ["Lena", 4294],
  ["Mekong", 4350],
  ["Niger", 4180],
  ["Murray-Darling", 3672],
  ["Volga", 3531],
  ["Indus", 3180],
  ["Danube", 2850],
  ["Ganges", 2525],
  ["Brahmaputra", 3848],
  ["Zambezi", 2574],
  ["Rhine", 1230],
  ["Seine", 777],
  ["Thames", 346],
  ["Hudson", 507],
  ["Colorado River", 2334],
  ["Rio Grande", 3051],
];

const MOUNTAINS = [
  ["Mount Everest", 8849],
  ["K2", 8611],
  ["Kangchenjunga", 8586],
  ["Lhotse", 8516],
  ["Makalu", 8485],
  ["Cho Oyu", 8188],
  ["Dhaulagiri", 8167],
  ["Manaslu", 8163],
  ["Nanga Parbat", 8126],
  ["Annapurna I", 8091],
  ["Gasherbrum I", 8080],
  ["Broad Peak", 8051],
  ["Gasherbrum II", 8035],
  ["Shishapangma", 8027],
  ["Gyachung Kang", 7952],
  ["Denali", 6190],
  ["Aconcagua", 6961],
  ["Kilimanjaro", 5895],
  ["Elbrus", 5642],
  ["Vinson Massif", 4892],
  ["Puncak Jaya", 4884],
  ["Mont Blanc", 4809],
  ["Mount Whitney", 4421],
  ["Mount Fuji", 3776],
  ["Matterhorn", 4478],
  ["Mount Rainier", 4392],
  ["Mount Cook", 3724],
  ["Mount Etna", 3357],
  ["Mauna Kea", 4207],
  ["Olympus Mons (Mars)", 21900],
];

const BUILDINGS = [
  ["Burj Khalifa", 828],
  ["Merdeka 118", 678.9],
  ["Shanghai Tower", 632],
  ["Abraj Al Bait Clock Tower", 601],
  ["Ping An Finance Center", 599],
  ["Lotte World Tower", 555],
  ["One World Trade Center", 541],
  ["Guangzhou CTF Finance Centre", 530],
  ["Tianjin CTF Finance Centre", 530],
  ["CITIC Tower", 528],
  ["Taipei 101", 508],
  ["Shanghai World Financial Center", 492],
  ["International Commerce Centre", 484],
  ["Petronas Towers", 452],
  ["The Shard", 310],
  ["Empire State Building", 443],
  ["Willis Tower", 442],
  ["Eiffel Tower", 330],
  ["CN Tower", 553],
  ["Tokyo Skytree", 634],
  ["Chrysler Building", 319],
  ["Bank of China Tower", 367],
  ["Jin Mao Tower", 421],
  ["Two International Finance Centre", 415],
  ["Trump International Hotel & Tower Chicago", 423],
];

const BRIDGES = [
  ["Danyang–Kunshan Grand Bridge", 164800],
  ["Changhua–Kaohsiung Viaduct", 157317],
  ["Tianjin Grand Bridge", 113700],
  ["Weinan Weihe Grand Bridge", 79732],
  ["Bang Na Expressway", 54000],
  ["Beijing Grand Bridge", 48153],
  ["Lake Pontchartrain Causeway", 38442],
  ["Manchac Swamp Bridge", 36710],
  ["Hangzhou Bay Bridge", 36000],
  ["Runyang Yangtze River Bridge", 35660],
  ["Donghai Bridge", 32500],
  ["Shanghai Yangtze River Bridge", 26530],
  ["Qingdao Haiwan Bridge", 26200],
  ["Golden Gate Bridge main span", 1280],
  ["Brooklyn Bridge", 1825],
  ["Tower Bridge", 244],
  ["Akashi Kaikyō Bridge main span", 1991],
  ["Great Belt Bridge main span", 1624],
  ["Millau Viaduct", 2460],
  ["Sydney Harbour Bridge", 1149],
];

const LAKES = [
  ["Caspian Sea", 371000],
  ["Superior", 82100],
  ["Victoria", 68800],
  ["Huron", 59600],
  ["Michigan", 58000],
  ["Tanganyika", 32900],
  ["Baikal", 31700],
  ["Great Bear Lake", 31153],
  ["Malawi", 29600],
  ["Great Slave Lake", 27338],
  ["Erie", 25700],
  ["Winnipeg", 24514],
  ["Ontario", 18960],
  ["Ladoga", 17700],
  ["Balkhash", 16400],
  ["Onega", 9700],
  ["Titicaca", 8372],
  ["Nicaragua", 8264],
  ["Athabasca", 7850],
  ["Reindeer Lake", 6650],
  ["Issyk-Kul", 6236],
  ["Urmia", 5200],
  ["Vänern", 5650],
  ["Winnipegosis", 5374],
  ["Dead Sea", 605],
];

const PLANETS = [
  ["Mercury average distance from Sun", 57900000, "km"],
  ["Venus average distance from Sun", 108200000, "km"],
  ["Earth average distance from Sun", 149600000, "km"],
  ["Mars average distance from Sun", 227900000, "km"],
  ["Jupiter average distance from Sun", 778500000, "km"],
  ["Saturn average distance from Sun", 1434000000, "km"],
  ["Uranus average distance from Sun", 2871000000, "km"],
  ["Neptune average distance from Sun", 4495000000, "km"],
  ["Mercury diameter", 4879, "km"],
  ["Venus diameter", 12104, "km"],
  ["Earth diameter", 12742, "km"],
  ["Mars diameter", 6779, "km"],
  ["Jupiter diameter", 139820, "km"],
  ["Saturn diameter", 116460, "km"],
  ["Uranus diameter", 50724, "km"],
  ["Neptune diameter", 49244, "km"],
  ["Moon diameter", 3474, "km"],
  ["Moon average distance from Earth", 384400, "km"],
  ["Sun diameter", 1392700, "km"],
];

const STADIUMS = [
  ["Rungrado 1st of May Stadium", 114000],
  ["Michigan Stadium", 107601],
  ["Beaver Stadium", 106572],
  ["Ohio Stadium", 102780],
  ["Kyle Field", 102733],
  ["Tiger Stadium (LSU)", 102321],
  ["Neyland Stadium", 101915],
  ["Darrell K Royal–Texas Memorial Stadium", 100119],
  ["Bryant–Denny Stadium", 100077],
  ["Melbourne Cricket Ground", 100024],
  ["Camp Nou", 99354],
  ["FNB Stadium", 94736],
  ["Rose Bowl", 92542],
  ["Wembley Stadium", 90000],
  ["Estadio Azteca", 87523],
  ["Bukit Jalil National Stadium", 87411],
  ["Borg El Arab Stadium", 86000],
  ["Salt Lake Stadium", 85000],
  ["MetLife Stadium", 82500],
  ["AT&T Stadium", 80000],
  ["Old Trafford", 74310],
  ["Allianz Arena", 75024],
  ["San Siro", 75817],
  ["Signal Iduna Park", 81365],
  ["Maracanã", 78838],
  ["Olympiastadion Berlin", 74475],
  ["Stade de France", 80698],
  ["Anfield", 61276],
  ["Emirates Stadium", 60704],
  ["Tottenham Hotspur Stadium", 62850],
];

const FOOD = [
  ["calories in a medium banana", 105, "calories"],
  ["calories in a large egg", 72, "calories"],
  ["calories in 100 g of cooked white rice", 130, "calories"],
  ["calories in 100 g of avocado", 160, "calories"],
  ["calories in a glazed doughnut", 240, "calories"],
  ["milligrams of caffeine in a typical espresso shot", 63, "mg"],
  ["milligrams of caffeine in a typical 8 oz brewed coffee", 95, "mg"],
  ["grams of sugar in a 12 oz can of Coca-Cola", 39, "g"],
  ["milliliters in a US cup", 240, "ml"],
  ["milliliters in a US tablespoon", 15, "ml"],
  ["grams in a US cup of all-purpose flour", 120, "g"],
  ["grams in a US stick of butter", 113, "g"],
  ["degrees Celsius for water boiling at sea level", 100, "°C"],
  ["degrees Celsius for water freezing", 0, "°C"],
  ["kilocalories recommended daily for an average adult man (approx.)", 2500, "kcal"],
  ["kilocalories recommended daily for an average adult woman (approx.)", 2000, "kcal"],
  ["liters of milk produced by a high-yield dairy cow per year (approx.)", 10000, "liters"],
  ["grams of protein in 100 g of chicken breast", 31, "g"],
  ["grams of protein in 100 g of firm tofu", 17, "g"],
  ["milligrams of sodium in a teaspoon of salt", 2300, "mg"],
];

const TECH = [
  ["approximate number of iPhones sold cumulatively by Apple (through 2023)", 2300000000, "iPhones"],
  ["approximate number of Android smartphones sold worldwide in 2023", 970000000, "phones"],
  ["approximate number of active Facebook/Meta monthly users (2024)", 3000000000, "users"],
  ["approximate number of YouTube monthly users (2024)", 2500000000, "users"],
  ["approximate number of WhatsApp monthly users (2024)", 2000000000, "users"],
  ["approximate number of TikTok monthly users (2024)", 1500000000, "users"],
  ["approximate number of Instagram monthly users (2024)", 2000000000, "users"],
  ["approximate number of Netflix paid memberships (2024)", 280000000, "memberships"],
  ["approximate number of Spotify monthly active users (2024)", 600000000, "users"],
  ["bits in a byte", 8, "bits"],
  ["bytes in a kibibyte (KiB)", 1024, "bytes"],
  ["bytes in a mebibyte (MiB)", 1048576, "bytes"],
  ["bytes in a gibibyte (GiB)", 1073741824, "bytes"],
  ["approximate number of websites on the internet (2024)", 1100000000, "websites"],
  ["approximate number of Google searches per day (2024)", 8500000000, "searches"],
  ["year the first iPhone was released", 2007, "year"],
  ["year the World Wide Web was invented by Tim Berners-Lee", 1989, "year"],
  ["year ARPANET sent its first message", 1969, "year"],
  ["approximate transistors in an Apple M2 chip", 20000000000, "transistors"],
  ["approximate transistors in an NVIDIA H100 GPU", 80000000000, "transistors"],
];

const SCIENCE = [
  ["speed of light in vacuum", 299792458, "m/s"],
  ["approximate Avogadro's number", 6.022e23, "molecules/mol"],
  ["approximate age of the universe in years", 13800000000, "years"],
  ["approximate age of Earth in years", 4540000000, "years"],
  ["approximate number of stars in the Milky Way", 100000000000, "stars"],
  ["approximate number of galaxies in the observable universe", 2000000000000, "galaxies"],
  ["Earth's average orbital speed around the Sun", 29780, "m/s"],
  ["Earth's equatorial circumference", 40075, "km"],
  ["Earth's polar circumference", 40008, "km"],
  ["standard gravity acceleration", 9.80665, "m/s²"],
  ["atmospheric pressure at sea level in pascals", 101325, "Pa"],
  ["boiling point of nitrogen at 1 atm in °C", -196, "°C"],
  ["melting point of iron in °C", 1538, "°C"],
  ["atomic number of carbon", 6, ""],
  ["atomic number of gold", 79, ""],
  ["atomic number of uranium", 92, ""],
  ["number of elements on the periodic table (recognized)", 118, "elements"],
  ["approximate mass of Earth in kilograms", 5.972e24, "kg"],
  ["approximate mass of the Sun in kilograms", 1.989e30, "kg"],
  ["approximate number of atoms in 12 grams of carbon-12", 6.022e23, "atoms"],
  ["half-life of carbon-14 in years", 5730, "years"],
  ["wavelength of green light (approx.) in nanometers", 550, "nm"],
  ["human body average temperature in °C", 37, "°C"],
  ["number of chromosomes in a typical human cell", 46, "chromosomes"],
  ["approximate number of bones in an adult human", 206, "bones"],
  ["approximate number of muscles in the human body", 600, "muscles"],
  ["approximate resting heart rate beats per minute for adults", 70, "bpm"],
  ["approximate blood volume in an adult human in liters", 5, "liters"],
  ["approximate number of taste buds on a human tongue", 10000, "taste buds"],
  ["approximate number of hairs on a human scalp", 100000, "hairs"],
];

const MONEY = [
  ["US federal minimum wage in USD per hour (2024)", 7.25, "USD"],
  ["approximate US GDP in USD (2023)", 27360000000000, "USD"],
  ["approximate China GDP in USD (2023)", 17790000000000, "USD"],
  ["approximate Germany GDP in USD (2023)", 4456000000000, "USD"],
  ["approximate Japan GDP in USD (2023)", 4213000000000, "USD"],
  ["approximate India GDP in USD (2023)", 3570000000000, "USD"],
  ["approximate UK GDP in USD (2023)", 3340000000000, "USD"],
  ["approximate France GDP in USD (2023)", 3030000000000, "USD"],
  ["approximate Apple market capitalization peak 2024 USD", 3500000000000, "USD"],
  ["approximate Microsoft market capitalization 2024 USD", 3000000000000, "USD"],
  ["approximate NVIDIA market capitalization peak 2024 USD", 3000000000000, "USD"],
  ["grams of gold in a troy ounce", 31.1035, "g"],
  ["number of cents in a US dollar", 100, "cents"],
  ["number of pennies needed to make $100", 10000, "pennies"],
  ["approximate Bitcoin supply cap", 21000000, "BTC"],
  ["year the euro coins and notes entered circulation", 2002, "year"],
  ["year the US dollar was established by the Coinage Act", 1792, "year"],
];

const SPORTS = [
  ["meters in an Olympic swimming pool length", 50, "m"],
  ["lanes in an Olympic swimming pool", 10, "lanes"],
  ["meters in a marathon", 42195, "m"],
  ["kilometers in a marathon", 42.195, "km"],
  ["players on a soccer/football team on the field", 11, "players"],
  ["players on a basketball team on the court", 5, "players"],
  ["players on an American football team on the field", 11, "players"],
  ["innings in a regulation MLB baseball game", 9, "innings"],
  ["sets needed to win a men's Grand Slam tennis match (best of)", 3, "sets"],
  ["points needed to win a standard badminton game", 21, "points"],
  ["holes on a standard golf course", 18, "holes"],
  ["yards between bases in baseball", 90, "yards"],
  ["feet of a basketball hoop from the floor", 10, "ft"],
  ["diameter of a basketball hoop in inches", 18, "inches"],
  ["grams of an official FIFA World Cup match ball (approx.)", 430, "g"],
  ["seconds in a NBA shot clock", 24, "seconds"],
  ["minutes in a regulation NHL period", 20, "minutes"],
  ["periods in a regulation NHL game", 3, "periods"],
  ["World Cup wins by Brazil (men's)", 5, "titles"],
  ["Olympic Games hosted by Tokyo (count of Summer Games)", 2, "Games"],
];

const HISTORY = [
  ["year the Declaration of Independence was signed", 1776, "year"],
  ["year World War I began", 1914, "year"],
  ["year World War II ended in Europe (VE Day year)", 1945, "year"],
  ["year the Berlin Wall fell", 1989, "year"],
  ["year Neil Armstrong walked on the Moon", 1969, "year"],
  ["year the Titanic sank", 1912, "year"],
  ["year the printing press was invented by Gutenberg (approx.)", 1440, "year"],
  ["year Columbus reached the Americas", 1492, "year"],
  ["year the Magna Carta was sealed", 1215, "year"],
  ["year the French Revolution began", 1789, "year"],
  ["year the American Civil War began", 1861, "year"],
  ["year the Wright brothers' first flight", 1903, "year"],
  ["year the first human went to space (Yuri Gagarin)", 1961, "year"],
  ["year the Chernobyl disaster occurred", 1986, "year"],
  ["year the COVID-19 pandemic was declared by WHO", 2020, "year"],
  ["approximate year of the fall of the Western Roman Empire", 476, "year"],
  ["year the United Nations was founded", 1945, "year"],
  ["year the EU was established by the Maastricht Treaty", 1993, "year"],
  ["year South Africa's first democratic election", 1994, "year"],
  ["year Hong Kong was handed over to China", 1997, "year"],
];

const EVERYDAY = [
  ["seconds in an hour", 3600, "seconds"],
  ["seconds in a day", 86400, "seconds"],
  ["minutes in a week", 10080, "minutes"],
  ["hours in a year (non-leap)", 8760, "hours"],
  ["days in a leap year", 366, "days"],
  ["weeks in a year (approx.)", 52, "weeks"],
  ["millimeters in a meter", 1000, "mm"],
  ["centimeters in a meter", 100, "cm"],
  ["meters in a kilometer", 1000, "m"],
  ["feet in a mile", 5280, "ft"],
  ["yards in a mile", 1760, "yards"],
  ["inches in a foot", 12, "inches"],
  ["ounces in a US pound", 16, "oz"],
  ["grams in a kilogram", 1000, "g"],
  ["milliliters in a liter", 1000, "ml"],
  ["pints in a US gallon", 8, "pints"],
  ["quarts in a US gallon", 4, "quarts"],
  ["degrees in a full circle", 360, "degrees"],
  ["degrees in a right angle", 90, "degrees"],
  ["cards in a standard deck (no jokers)", 52, "cards"],
  ["squares on a chessboard", 64, "squares"],
  ["keys on a full-size piano", 88, "keys"],
  ["faces on a standard die", 6, "faces"],
  ["wheels on a typical car", 4, "wheels"],
  ["legs on a typical spider", 8, "legs"],
];

// --- Core factual prompts ---
for (const [name, pop] of COUNTRIES) {
  add({
    category: "geography",
    prompt: `What is the approximate population of ${name}?`,
    answer: pop,
    unit: "people",
    napkin: `${name} is among the world's counted populations in UN / World Bank estimates — order-of-magnitude: think continents and megacity clusters.`,
    source: "UN World Population Prospects / World Bank (rounded)",
  });
  add({
    category: "geography",
    prompt: `About how many people live in ${name} per square — wait, simpler: how many people live in ${name} (nearest major estimate)?`,
    answer: pop,
    unit: "people",
    napkin: `Use known anchors: China/India ~1.4B, US ~330M, mid-size European countries ~10M.`,
    source: "UN World Population Prospects (rounded)",
  });
}

for (const [name, pop] of CITIES) {
  add({
    category: "geography",
    prompt: `What is the approximate population of ${name}?`,
    answer: pop,
    unit: "people",
    napkin: `Megacities often sit between 5M and 40M. Tokyo leads metro areas; many capitals land near 5–15M.`,
    source: "UN / national statistics (metro or city as named, rounded)",
  });
}

for (const [name, km] of RIVERS) {
  add({
    category: "nature",
    prompt: `How long is the ${name} River (approx. length in km)?`,
    answer: km,
    unit: "km",
    napkin: `World's longest rivers are ~6,000+ km. European majors are often 500–3,000 km.`,
    source: "Encyclopedic river length compilations (rounded)",
  });
  add({
    category: "nature",
    prompt: `About how many kilometers long is the ${name}?`,
    answer: km,
    unit: "km",
    napkin: `Convert to miles (~0.62×) if that helps your mental map, then convert back.`,
    source: "Encyclopedic river length compilations (rounded)",
  });
}

for (const [name, m] of MOUNTAINS) {
  add({
    category: "nature",
    prompt: `What is the elevation of ${name} in meters?`,
    answer: m,
    unit: "m",
    napkin: `Eight-thousanders top ~8,000–8,850 m. Famous peaks outside Asia often sit 3,000–7,000 m.`,
    source: "Survey / climbing encyclopedia elevations",
  });
}

for (const [name, m] of BUILDINGS) {
  add({
    category: "tech",
    prompt: `How tall is ${name} in meters?`,
    answer: m,
    unit: "m",
    napkin: `Supertalls pass 300 m; Burj Khalifa is ~828 m. Empire State is ~443 m to tip.`,
    source: "CTBUH / official building heights",
  });
}

for (const [name, m] of BRIDGES) {
  add({
    category: "tech",
    prompt: `What is the length of ${name} in meters?`,
    answer: m,
    unit: "m",
    napkin: `Record bridges can be tens of kilometers. Famous suspension main spans are ~1–2 km.`,
    source: "Engineering / bridge encyclopedias",
  });
}

for (const [name, km2] of LAKES) {
  add({
    category: "nature",
    prompt: `What is the approximate surface area of Lake ${name.replace(/^Lake /, "")} in square kilometers?`.replace(
      "Lake Caspian Sea",
      "the Caspian Sea"
    ),
    answer: km2,
    unit: "km²",
    napkin: `The Great Lakes are tens of thousands of km². Caspian is an order larger.`,
    source: "Hydrology encyclopedias (rounded)",
  });
}

for (const [label, val, unit] of PLANETS) {
  add({
    category: "space",
    prompt: `What is ${label}?`,
    answer: val,
    unit,
    napkin: `AU ≈ 150 million km. Gas giants dwarf terrestrial planets; Jupiter's diameter is ~11× Earth's.`,
    source: "NASA planetary fact sheets",
  });
}

for (const [name, cap] of STADIUMS) {
  add({
    category: "sports",
    prompt: `What is the seating capacity of ${name}?`,
    answer: cap,
    unit: "seats",
    napkin: `Large college football bowls exceed 100k. Major European football stadia often 60–90k.`,
    source: "Official stadium capacities",
  });
}

for (const [label, val, unit] of FOOD) {
  add({
    category: "food",
    prompt: `How many ${unit || "units"} — specifically: ${label}?`,
    answer: val,
    unit: unit || "units",
    napkin: `Nutrition labels and culinary measures are designed for napkin math — round boldly.`,
    source: "USDA / standard culinary references",
  });
}

for (const [label, val, unit] of TECH) {
  add({
    category: "tech",
    prompt: `What is the ${label}?`,
    answer: val,
    unit,
    napkin: `Tech scale: billions of users, trillions of transistors, powers of two for storage.`,
    source: "Company reports / industry estimates (rounded)",
  });
}

for (const [label, val, unit] of SCIENCE) {
  add({
    category: "science",
    prompt: `What is the ${label}?`,
    answer: val,
    unit: unit || "units",
    napkin: `Physics/chemistry constants and human-body stats are classic Fermi anchors.`,
    source: "Standard scientific references",
  });
}

for (const [label, val, unit] of MONEY) {
  add({
    category: "money",
    prompt: `What is the ${label}?`,
    answer: val,
    unit,
    napkin: `National GDPs are trillions of USD. Big tech market caps also sit in the trillions.`,
    source: "World Bank / market data (rounded)",
  });
}

for (const [label, val, unit] of SPORTS) {
  add({
    category: "sports",
    prompt: `What is / how many: ${label}?`,
    answer: val,
    unit,
    napkin: `Sports rules are fixed — great for exact or near-exact Fermi checks.`,
    source: "Official sport governing body rules",
  });
}

for (const [label, val, unit] of HISTORY) {
  add({
    category: "history",
    prompt: `In what ${unit}: ${label}?`,
    answer: val,
    unit,
    napkin: `Anchor centuries: revolutions ~1700s–1800s, world wars early–mid 1900s, space age from 1957+.`,
    source: "Historical chronologies",
  });
}

for (const [label, val, unit] of EVERYDAY) {
  add({
    category: "everyday",
    prompt: `How many ${unit} — ${label}?`,
    answer: val,
    unit,
    napkin: `Unit conversions are pure estimation fuel. Memorize a few and multiply.`,
    source: "SI / customary unit definitions",
  });
}

// Derived questions: people breathing, etc.
const EARTH_POP = 8100000000;
add({
  category: "everyday",
  prompt: "About how many people are alive on Earth right now?",
  answer: EARTH_POP,
  unit: "people",
  napkin: "World population crossed 8 billion in 2022; growth is slow relative to that scale.",
  source: "UN World Population Prospects",
});

add({
  category: "everyday",
  prompt: "About how many human heartbeats occur in the world every second (order-of-magnitude estimate using ~70 bpm and 8.1B people)?",
  answer: Math.round((EARTH_POP * 70) / 60),
  unit: "beats/second",
  napkin: "8.1e9 people × 70 beats/min ÷ 60 ≈ 9.5 billion beats/sec.",
  source: "Derived from UN population × typical resting heart rate",
});

add({
  category: "everyday",
  prompt: "About how many seconds does an average person live if they live 80 years?",
  answer: 80 * 365.25 * 24 * 3600,
  unit: "seconds",
  napkin: "80 × 365.25 × 86400 ≈ 2.5 billion seconds.",
  source: "Derived from calendar arithmetic",
});

add({
  category: "science",
  prompt: "How many meters are in a light-year?",
  answer: 9.4607e15,
  unit: "m",
  napkin: "c × seconds/year: 3e8 m/s × 3.156e7 s ≈ 9.46e15 m.",
  source: "IAU definition / physics",
});

add({
  category: "science",
  prompt: "How many kilometers are in a light-year?",
  answer: 9.4607e12,
  unit: "km",
  napkin: "About 9.46 trillion km.",
  source: "IAU definition / physics",
});

add({
  category: "space",
  prompt: "How many minutes does sunlight take to reach Earth on average?",
  answer: 8.3,
  unit: "minutes",
  napkin: "1 AU / c ≈ 499 seconds ≈ 8.3 minutes.",
  source: "NASA",
});

add({
  category: "space",
  prompt: "About how many Earths could fit inside Jupiter by volume?",
  answer: 1321,
  unit: "Earths",
  napkin: "Volume scales with radius³; Jupiter radius ≈ 11× Earth → ~1,300× volume.",
  source: "NASA planetary fact sheets",
});

add({
  category: "space",
  prompt: "About how many Moons could fit inside Earth by volume?",
  answer: 50,
  unit: "Moons",
  napkin: "Earth radius ≈ 3.7× Moon → volume ≈ 3.7³ ≈ 50.",
  source: "NASA",
});

add({
  category: "food",
  prompt: "About how many grains of rice are in a 1 kg bag (assuming ~20 mg per grain)?",
  answer: 50000,
  unit: "grains",
  napkin: "1,000 g ÷ 0.02 g ≈ 50,000 grains.",
  source: "Derived from typical grain mass",
});

add({
  category: "food",
  prompt: "About how many cups of coffee does the world drink per day (approx. industry estimate)?",
  answer: 2000000000,
  unit: "cups",
  napkin: "Industry estimates land near ~2 billion cups/day globally.",
  source: "Coffee industry estimates (rounded)",
});

add({
  category: "nature",
  prompt: "About how many trees are on Earth (scientific estimate)?",
  answer: 3000000000000,
  unit: "trees",
  napkin: "Crowther et al. estimated ~3 trillion trees.",
  source: "Nature (Crowther et al., 2015) rounded",
});

add({
  category: "nature",
  prompt: "About how many species of insects have been described by science?",
  answer: 1000000,
  unit: "species",
  napkin: "Roughly a million described insect species; many more undescribed.",
  source: "Entomological surveys (order-of-magnitude)",
});

add({
  category: "money",
  prompt: "How many USD is $1 million in cents?",
  answer: 100000000,
  unit: "cents",
  napkin: "1,000,000 × 100 = 100,000,000.",
  source: "Currency arithmetic",
});

add({
  category: "everyday",
  prompt: "How many piano tuners are in Chicago? (classic Fermi — modern metro ~9.5M people, estimate ~50–150)",
  answer: 100,
  unit: "tuners",
  napkin: "Classic teaching estimate: population × piano ownership × tunings/year ÷ tunings per tuner ≈ ~100.",
  source: "Classic Fermi problem (illustrative rounded answer)",
});

// Cross products: country population vs city, etc. to multiply volume
for (const [cname, cpop] of COUNTRIES.slice(0, 40)) {
  add({
    category: "geography",
    prompt: `If everyone in ${cname} held hands in a line (~0.75 m apart), about how many kilometers long would the line be?`,
    answer: Math.round((cpop * 0.75) / 1000),
    unit: "km",
    napkin: `population × 0.75 m ÷ 1000 = km.`,
    source: "Derived from population × assumed spacing",
  });
}

for (const [cname, cpop] of COUNTRIES.slice(0, 50)) {
  add({
    category: "everyday",
    prompt: `About how many babies are born per day in ${cname} (assuming ~18 births per 1,000 people per year)?`,
    answer: Math.round((cpop * 18) / 1000 / 365),
    unit: "births/day",
    napkin: `(pop × 18/1000) ÷ 365.`,
    source: "Derived from population × typical crude birth rate",
  });
}

for (const [name, m] of MOUNTAINS.slice(0, 25)) {
  add({
    category: "nature",
    prompt: `How many stacked Empire State Buildings (~443 m) would roughly match the height of ${name}?`,
    answer: Math.round((m / 443) * 10) / 10,
    unit: "buildings",
    napkin: `peak height ÷ 443 m.`,
    source: "Derived from elevations vs Empire State Building height",
  });
}

for (const [name, km] of RIVERS.slice(0, 20)) {
  add({
    category: "nature",
    prompt: `About how many times could the ${name} wrap around Earth's equator (40,075 km)?`,
    answer: Math.round((km / 40075) * 1000) / 1000,
    unit: "times",
    napkin: `river length ÷ 40,075 km.`,
    source: "Derived from river length vs Earth circumference",
  });
}

for (const [name, cap] of STADIUMS) {
  add({
    category: "sports",
    prompt: `If ${name} sold out 100 times, how many tickets would that be?`,
    answer: cap * 100,
    unit: "tickets",
    napkin: `capacity × 100.`,
    source: "Derived from official capacity",
  });
}

for (const [name, pop] of CITIES.slice(0, 30)) {
  add({
    category: "geography",
    prompt: `About how many people live in ${name} per square kilometer if we imagine it spread over 1,500 km²?`,
    answer: Math.round(pop / 1500),
    unit: "people/km²",
    napkin: `population ÷ 1,500 km² (illustrative area).`,
    source: "Derived illustration from population",
  });
}

// Unit ladder drills for volume
const powers = [
  [10, "ten"],
  [100, "hundred"],
  [1000, "thousand"],
  [1000000, "million"],
  [1000000000, "billion"],
  [1000000000000, "trillion"],
];
for (const [n, word] of powers) {
  add({
    category: "everyday",
    prompt: `How many zeros are in the number one ${word} when written in decimal form (10^n style count of zeros)?`,
    answer: Math.log10(n),
    unit: "zeros",
    napkin: `10^k has k zeros.`,
    source: "Arithmetic",
  });
}

// Chemical / physics extras
const ELEMENTS = [
  ["hydrogen", 1],
  ["helium", 2],
  ["lithium", 3],
  ["carbon", 6],
  ["nitrogen", 7],
  ["oxygen", 8],
  ["fluorine", 9],
  ["neon", 10],
  ["sodium", 11],
  ["magnesium", 12],
  ["aluminum", 13],
  ["silicon", 14],
  ["phosphorus", 15],
  ["sulfur", 16],
  ["chlorine", 17],
  ["argon", 18],
  ["potassium", 19],
  ["calcium", 20],
  ["iron", 26],
  ["copper", 29],
  ["zinc", 30],
  ["silver", 47],
  ["tin", 50],
  ["iodine", 53],
  ["tungsten", 74],
  ["platinum", 78],
  ["gold", 79],
  ["mercury", 80],
  ["lead", 82],
  ["uranium", 92],
];
for (const [el, z] of ELEMENTS) {
  add({
    category: "science",
    prompt: `What is the atomic number of ${el}?`,
    answer: z,
    unit: "",
    napkin: `Atomic number = protons in the nucleus.`,
    source: "Periodic table",
  });
}

// Olympic distances / times anchors
const OLYMPIC = [
  ["official marathon distance in meters", 42195],
  ["length of an Olympic track (one lap) in meters", 400],
  ["height of an Olympic diving platform in meters", 10],
  ["weight of a men's Olympic shot put in kilograms", 7.26],
  ["weight of a women's Olympic shot put in kilograms", 4],
  ["diameter of an Olympic basketball in centimeters (approx.)", 24],
  ["net height in men's volleyball in meters", 2.43],
  ["net height in women's volleyball in meters", 2.24],
  ["length of a standard soccer pitch in meters (FIFA recommended mid)", 105],
  ["width of a standard soccer pitch in meters (FIFA recommended mid)", 68],
];
for (const [label, val] of OLYMPIC) {
  add({
    category: "sports",
    prompt: `What is the ${label}?`,
    answer: val,
    unit: label.includes("kilograms") ? "kg" : label.includes("centimeters") ? "cm" : "m",
    napkin: `Olympic specs are standardized — great exact targets.`,
    source: "IOC / FIFA / sport federations",
  });
}

// More derived time questions
for (const years of [1, 5, 10, 25, 50, 75, 100]) {
  add({
    category: "everyday",
    prompt: `How many days are in ${years} year${years === 1 ? "" : "s"} (using 365.25 days/year)?`,
    answer: years * 365.25,
    unit: "days",
    napkin: `${years} × 365.25.`,
    source: "Gregorian average year length",
  });
  add({
    category: "everyday",
    prompt: `How many hours are in ${years} year${years === 1 ? "" : "s"} (using 365.25 days/year)?`,
    answer: years * 365.25 * 24,
    unit: "hours",
    napkin: `${years} × 365.25 × 24.`,
    source: "Gregorian average year length",
  });
}

// Airplane / travel style
add({
  category: "tech",
  prompt: "About how many commercial flights take off worldwide per day?",
  answer: 100000,
  unit: "flights",
  napkin: "Pre/post-pandemic industry stats hover near ~100k flights/day globally.",
  source: "Aviation industry estimates (rounded)",
});

add({
  category: "tech",
  prompt: "About how many cars are produced worldwide per year?",
  answer: 85000000,
  unit: "cars",
  napkin: "Global light vehicle production is typically ~80–90 million/year.",
  source: "OICA / industry statistics (rounded)",
});

add({
  category: "tech",
  prompt: "About how many bicycles are produced worldwide per year?",
  answer: 100000000,
  unit: "bicycles",
  napkin: "Industry estimates often land near 100 million/year.",
  source: "Industry estimates (rounded)",
});

add({
  category: "nature",
  prompt: "About how many species of birds are currently recognized?",
  answer: 11000,
  unit: "species",
  napkin: "BirdLife / IOC lists land near ~11,000 species.",
  source: "IOC World Bird List (order-of-magnitude)",
});

add({
  category: "nature",
  prompt: "About how many species of mammals are currently recognized?",
  answer: 6500,
  unit: "species",
  napkin: "Mammal diversity is on the order of ~6,000–6,500 described species.",
  source: "Mammal Species of the World (rounded)",
});

add({
  category: "food",
  prompt: "About how many pizzas does Domino's deliver worldwide per day (company-reported order of magnitude)?",
  answer: 3000000,
  unit: "pizzas",
  napkin: "Company materials have cited multi-million daily orders globally.",
  source: "Company statements (rounded order-of-magnitude)",
});

add({
  category: "money",
  prompt: "How many USD bills of $100 make one million dollars?",
  answer: 10000,
  unit: "bills",
  napkin: "1,000,000 ÷ 100 = 10,000.",
  source: "Arithmetic",
});

add({
  category: "money",
  prompt: "How many USD bills of $1 make one billion dollars?",
  answer: 1000000000,
  unit: "bills",
  napkin: "One billion ones.",
  source: "Arithmetic",
});

// Expand with country area questions
const AREAS = [
  ["Russia", 17098246],
  ["Canada", 9984670],
  ["China", 9596961],
  ["United States", 9833517],
  ["Brazil", 8515767],
  ["Australia", 7692024],
  ["India", 3287263],
  ["Argentina", 2780400],
  ["Kazakhstan", 2724900],
  ["Algeria", 2381741],
  ["DR Congo", 2344858],
  ["Saudi Arabia", 2149690],
  ["Mexico", 1964375],
  ["Indonesia", 1904569],
  ["Sudan", 1861484],
  ["Libya", 1759540],
  ["Iran", 1648195],
  ["Mongolia", 1564110],
  ["Peru", 1285216],
  ["Chad", 1284000],
  ["Niger", 1267000],
  ["Angola", 1246700],
  ["Mali", 1240192],
  ["South Africa", 1221037],
  ["Colombia", 1141748],
  ["Ethiopia", 1104300],
  ["Bolivia", 1098581],
  ["Mauritania", 1030700],
  ["Egypt", 1002450],
  ["Tanzania", 945087],
  ["Nigeria", 923768],
  ["Venezuela", 916445],
  ["Pakistan", 881913],
  ["Namibia", 825615],
  ["Mozambique", 801590],
  ["Turkey", 783562],
  ["Chile", 756102],
  ["Zambia", 752612],
  ["Myanmar", 676578],
  ["Afghanistan", 652230],
  ["France", 643801],
  ["Somalia", 637657],
  ["Central African Republic", 622984],
  ["South Sudan", 644329],
  ["Ukraine", 603550],
  ["Madagascar", 587041],
  ["Botswana", 581730],
  ["Kenya", 580367],
  ["Yemen", 527968],
  ["Thailand", 513120],
  ["Spain", 505992],
  ["Sweden", 450295],
  ["Uzbekistan", 447400],
  ["Morocco", 446550],
  ["Iraq", 438317],
  ["Paraguay", 406752],
  ["Zimbabwe", 390757],
  ["Japan", 377975],
  ["Germany", 357114],
  ["Finland", 338145],
  ["Vietnam", 331212],
  ["Malaysia", 330803],
  ["Norway", 323802],
  ["Poland", 312696],
  ["Italy", 301340],
  ["Philippines", 300000],
  ["New Zealand", 268838],
  ["United Kingdom", 242495],
  ["Romania", 238391],
  ["Ghana", 238533],
  ["Uganda", 241550],
  ["Laos", 236800],
  ["Guyana", 214969],
  ["Belarus", 207600],
  ["Kyrgyzstan", 199951],
  ["Senegal", 196722],
  ["Syria", 185180],
  ["Cambodia", 181035],
  ["Uruguay", 176215],
  ["Suriname", 163820],
  ["Tunisia", 163610],
  ["Nepal", 147181],
  ["Bangladesh", 147570],
  ["Tajikistan", 143100],
  ["Greece", 131957],
  ["Nicaragua", 130373],
  ["North Korea", 120538],
  ["Malawi", 118484],
  ["Eritrea", 117600],
  ["Benin", 114763],
  ["Honduras", 112492],
  ["Liberia", 111369],
  ["Bulgaria", 110879],
  ["Cuba", 109884],
  ["Guatemala", 108889],
  ["Iceland", 103000],
  ["South Korea", 100210],
  ["Hungary", 93028],
  ["Portugal", 92212],
  ["Jordan", 89342],
  ["Serbia", 88499],
  ["Azerbaijan", 86600],
  ["Austria", 83871],
  ["United Arab Emirates", 83600],
  ["Czechia", 78867],
  ["Panama", 75417],
  ["Sierra Leone", 71740],
  ["Ireland", 70273],
  ["Georgia", 69700],
  ["Sri Lanka", 65610],
  ["Lithuania", 65300],
  ["Latvia", 64559],
  ["Croatia", 56594],
  ["Bosnia and Herzegovina", 51209],
  ["Costa Rica", 51100],
  ["Slovakia", 49035],
  ["Dominican Republic", 48671],
  ["Estonia", 45227],
  ["Denmark", 43094],
  ["Netherlands", 41850],
  ["Switzerland", 41285],
  ["Bhutan", 38394],
  ["Taiwan", 36193],
  ["Guinea-Bissau", 36125],
  ["Moldova", 33846],
  ["Belgium", 30528],
  ["Lesotho", 30355],
  ["Armenia", 29743],
  ["Solomon Islands", 28896],
  ["Albania", 28748],
  ["Equatorial Guinea", 28051],
  ["Burundi", 27834],
  ["Haiti", 27750],
  ["Rwanda", 26338],
  ["North Macedonia", 25713],
  ["Djibouti", 23200],
  ["Belize", 22966],
  ["El Salvador", 21041],
  ["Israel", 20770],
  ["Slovenia", 20273],
  ["Fiji", 18272],
  ["Kuwait", 17818],
  ["Eswatini", 17364],
  ["East Timor", 14874],
  ["Bahamas", 13943],
  ["Montenegro", 13812],
  ["Vanuatu", 12189],
  ["Qatar", 11586],
  ["Gambia", 11295],
  ["Jamaica", 10991],
  ["Lebanon", 10452],
  ["Cyprus", 9251],
  ["Palestine", 6020],
  ["Brunei", 5765],
  ["Trinidad and Tobago", 5130],
  ["Cape Verde", 4033],
  ["Samoa", 2842],
  ["Luxembourg", 2586],
  ["Mauritius", 2040],
  ["Comoros", 1862],
  ["São Tomé and Príncipe", 964],
  ["Kiribati", 811],
  ["Dominica", 751],
  ["Tonga", 747],
  ["Micronesia", 702],
  ["Singapore", 728],
  ["Bahrain", 778],
  ["Saint Lucia", 616],
  ["Andorra", 468],
  ["Palau", 459],
  ["Seychelles", 452],
  ["Antigua and Barbuda", 442],
  ["Barbados", 430],
  ["Saint Vincent and the Grenadines", 389],
  ["Grenada", 344],
  ["Malta", 316],
  ["Maldives", 300],
  ["Saint Kitts and Nevis", 261],
  ["Marshall Islands", 181],
  ["Liechtenstein", 160],
  ["San Marino", 61],
  ["Tuvalu", 26],
  ["Nauru", 21],
  ["Monaco", 2.02],
  ["Vatican City", 0.44],
];

for (const [name, km2] of AREAS) {
  add({
    category: "geography",
    prompt: `What is the approximate land+area size of ${name} in square kilometers?`,
    answer: km2,
    unit: "km²",
    napkin: `Russia ~17M km², USA/China/Canada ~9–10M, mid Europe ~50–500k, microstates <1k.`,
    source: "CIA World Factbook / UN statistics (rounded)",
  });
}

// Population density derived
for (const [name, km2] of AREAS.slice(0, 80)) {
  const country = COUNTRIES.find(([n]) => n === name || n.includes(name.split(" ")[0]));
  if (!country) continue;
  const [, pop] = country;
  add({
    category: "geography",
    prompt: `About what is the population density of ${name} in people per km²?`,
    answer: Math.round(pop / km2),
    unit: "people/km²",
    napkin: `population ÷ area. Dense places >200; sparse continental interiors often <20.`,
    source: "Derived from population ÷ area statistics",
  });
}

// Deduplicate near-identical prompts keeping first
const seen = new Set();
const unique = [];
for (const q of questions) {
  const key = `${q.category}|${q.prompt.toLowerCase()}`;
  if (seen.has(key)) continue;
  seen.add(key);
  unique.push(q);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JSON.stringify(unique, null, 0));
console.log(`Wrote ${unique.length} questions to ${outPath}`);
const byCat = {};
for (const q of unique) byCat[q.category] = (byCat[q.category] || 0) + 1;
console.log(byCat);
