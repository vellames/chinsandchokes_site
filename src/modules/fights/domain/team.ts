/** Same gym, other spelling. Only names we could match to the same gym are here; when in doubt they stay apart. */
const SAME: Readonly<Record<string, readonly string[]>> = {
  "10th Planet Jiu-Jitsu": [],
  "Akhmat Fight Club": ["Fight Club Akhmat", "Akhmat Fight Team", "Ахмат"],
  "Alliance MMA": ["Alliance Training Center"],
  "American Kickboxing Academy": ["AKA (American Kickboxing Academy)"],
  "Black House": ["Black House MMA"],
  "Blackzilians": ["Blackzilians Performance Institute"],
  "Cesar Gracie Jiu-Jitsu": [],
  "China Top Team": ["China Top Team (北京拳天下格斗俱乐部)"],
  "CSW": ["CSW Training Center"],
  "Evolução Thai": ["Evolução Thai MMA"],
  "Factory X Muay Thai": [],
  "Fight Ready": ["Fight Ready MMA"],
  "Fighting Nerds": ["The Fighting Nerds"],
  "Finney's HIT Squad": ["Finney's MMA"],
  "Galpão da Luta": [],
  "GOR MMA": [],
  "Gorets": ["Горец"],
  "Jackson-Wink MMA": ["Jackson Wink MMA Academy"],
  "Jeremy Horn's Elite Performance": ["Elite Performance"],
  "Kill Cliff FC": ["Sanford MMA", "Kill Cliff FC (formerly Sanford MMA / Hard Knocks 365 / Combat Club)"],
  "Lion's Den": ["Lion's Den Academy"],
  "London Shootfighters": [],
  "MMA Lab": ["The MMA Lab"],
  "MMA Masters": [],
  "Next Generation MMA Liverpool": ["Next Generation UK"],
  "Nova União": [],
  "Paraná Vale Tudo": ["Parana Vale Tudo (PRVT)"],
  "Pitbull Brothers": [],
  "Projeto GAEA": ["GAEA Project"],
  "Renovação Fight Team": [],
  "Renzo Gracie Academy": ["Renzo Gracie Jiu-Jitsu", "Team Renzo Gracie", "Renzo Gracie Combat Team"],
  "Ricardo Almeida Jiu-Jitsu": ["Ricardo Almeida BJJ"],
  "Roufusport": ["Roufusport MMA Academy"],
  "Syndicate MMA": [],
  "Team Curran": ["Team Curran MMA"],
  "Team Quest Portland": [],
  "The Arena": ["The Arena MMA"],
  "The Blackbelt Japan": ["The Blackbelt Japan Kashiwa"],
  "The Goat Shed": ["The GOAT Shed Academy"],
  "The Pit Elevated": ["The Pit Elevated Fight Team"],
  "Tiger Muay Thai": [],
  "Tristar Gym": [],
  "Wolfslair MMA Academy": ["Wolfslair Academy"],
  "Xtreme Couture": ["Xtreme Couture MMA"],
};

/** What the data writes for a fighter without a gym. */
const NO_TEAM = ["freelance", "independentmma"];

/** Case, accents, spaces and punctuation don't make another gym. */
const key = (name: string) => name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const NAMES = new Map(Object.entries(SAME).flatMap(([name, others]) => [name, ...others].map((other) => [key(other), name] as const)));

export interface TeamName {
  /** Two spellings of one gym have the same key. */
  readonly key: string;
  readonly name: string;
}

/** The gyms in the data's team field, which can list two: "City Kickboxing / Leegar NZ". */
export function teamsOf(field: string | null): TeamName[] {
  if (!field) return [];
  const parts = NAMES.has(key(field)) ? [field] : field.split(" / ");
  const teams = parts.map((part) => {
    const name = NAMES.get(key(part)) ?? part.trim();
    return { key: key(name), name };
  });
  return teams.filter((team, i) => team.key && !NO_TEAM.includes(team.key) && teams.findIndex((t) => t.key === team.key) === i);
}
