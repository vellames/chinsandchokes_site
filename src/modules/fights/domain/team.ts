/** Same gym, other spelling. Only names we could match to the same gym are here; when in doubt they stay apart. */
const SAME: Readonly<Record<string, readonly string[]>> = {
  '10th Planet Jiu-Jitsu': [],
  'Akhmat Fight Club': ['Fight Club Akhmat', 'Akhmat Fight Team', 'Ахмат', 'Akhmat'],
  'Alliance MMA': ['Alliance Training Center'],
  'Allstars Training Center': ['All Stars Training Center', 'Allstars Gym'],
  'American Kickboxing Academy': ['AKA (American Kickboxing Academy)', 'AKA'],
  'Ankos MMA': ['Ankos MMA Academy'],
  'Bangtao Muay Thai & MMA': ['Bangtao Muay Thai', 'BangTao'],
  'Black House': ['Black House MMA'],
  Blackzilians: ['Blackzilians Performance Institute'],
  'Bloodline Combat': ['Bloodline Combat Sports'],
  'Bonebreakers MMA': ['Bonebreakers'],
  'Cesar Gracie Jiu-Jitsu': ['Cesar Gracie Academy'],
  "Champion's Creed MMA": ['Champions Creed'],
  'China Top Team': ['China Top Team (北京拳天下格斗俱乐部)'],
  'Chute Boxe': ['Chute Boxe Academy'],
  CSW: ['CSW Training Center'],
  'Elevation Fight Team': ['Team Elevation'],
  'Evolução Thai': ['Evolução Thai MMA'],
  'Evolve MMA': ['Evolve', 'Evolve Gym'],
  'Factory X Muay Thai': ['Factory X'],
  'Fight Ready': ['Fight Ready MMA'],
  'Fighting Nerds': ['The Fighting Nerds'],
  "Finney's HIT Squad": ["Finney's MMA"],
  'Galpão da Luta': [],
  'GOR MMA': [],
  Gorets: ['Горец'],
  "Jackson's MMA": ["Jackson's Mixed Martial Arts"],
  'Jackson-Wink MMA': [
    'Jackson Wink MMA Academy',
    'Jackson-Wink MMA Academy',
    'Jackson-Winkeljohn MMA',
  ],
  "Jeremy Horn's Elite Performance": ['Elite Performance'],
  'KHK MMA Team': ['KHK MMA'],
  'Kill Cliff FC': [
    'Sanford MMA',
    'Kill Cliff FC (formerly Sanford MMA / Hard Knocks 365 / Combat Club)',
    'Hard Knocks 365',
  ],
  'Lauzon MMA': ['Lauzon Mixed Martial Arts'],
  "Lion's Den": ["Lion's Den Academy"],
  'Lobo Gym MMA': ['Lobo Gym'],
  'London Shootfighters': [],
  'MMA Lab': ['The MMA Lab'],
  'MMA Masters': [],
  'Next Generation MMA Liverpool': ['Next Generation UK'],
  'Nova União': [],
  'Paraná Vale Tudo': ['Parana Vale Tudo (PRVT)'],
  'Pitbull Brothers': [],
  'Power MMA Team': ['Power MMA'],
  'Projeto GAEA': ['GAEA Project'],
  'Pura Vida BJJ': ['Pura Vida', 'Pura Vida BJJ & MMA', 'Pura Vida BJJ/MMA'],
  'Reign MMA': ['Reign Training Center'],
  'Renovação Fight Team': [],
  'Renzo Gracie Academy': [
    'Renzo Gracie Jiu-Jitsu',
    'Team Renzo Gracie',
    'Renzo Gracie Combat Team',
    'Renzo Gracie Jiu-Jitsu Academy',
  ],
  'Ribas Family': ['Ribas Family Muay Thai'],
  'Ricardo Almeida Jiu-Jitsu': [
    'Ricardo Almeida BJJ',
    'Ricardo Almeida BJJ Academy',
    'Ricardo Almeida Jiu-Jitsu Academy',
    'Ricardo Almeida Brazilian Jiu-Jitsu',
  ],
  Roufusport: ['Roufusport MMA Academy'],
  'RVCA Training Center': ['RVCA', 'RVCA Sport Training Center'],
  'Serra-Longo Fight Team': ['Serra-Longo'],
  'Sityodtong Boston': ['Team Sityodtong Boston'],
  'Syndicate MMA': ['Syndicate'],
  'Team BombSquad': ['Bombsquad'],
  'Team Curran': ['Team Curran MMA'],
  'Team DeathClutch': ['DeathClutch'],
  'Team Hammer House': ['Hammer House'],
  'Team Kaobon': ['Kaobon MMA'],
  'Team Lakay': ['Lakay MMA'],
  'Team Nogueira': ['Team Nogueira MMA Academy'],
  'Team Quest Portland': [],
  'The Arena': ['The Arena MMA'],
  'The Blackbelt Japan': ['The Blackbelt Japan Kashiwa'],
  'The Goat Shed': ['The GOAT Shed Academy'],
  'The Pit Elevated': ['The Pit Elevated Fight Team'],
  'Throwdown Training Center': ['Throwdown'],
  'Tiger Muay Thai': ['Tiger Muay Thai & MMA'],
  'Tristar Gym': ['Tristar'],
  'Valle Flow Striking': ['VFS Academy'],
  'Wolfslair MMA Academy': ['Wolfslair Academy'],
  'Xtreme Couture': ['Xtreme Couture MMA', 'Xtreme Couture Mixed Martial Arts'],
};

/** What the data writes for a fighter without a gym. */
const NO_TEAM = ['freelance', 'independentmma'];

/** Case, accents, spaces and punctuation don't make another gym. */
const key = (name: string) =>
  name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');

const NAMES = new Map(
  Object.entries(SAME).flatMap(([name, others]) =>
    [name, ...others].map((other) => [key(other), name] as const),
  ),
);

export interface TeamName {
  /** Two spellings of one gym have the same key. */
  readonly key: string;
  readonly name: string;
}

/** The gyms in the data's team field, which can list two: "City Kickboxing / Leegar NZ". */
export function teamsOf(field: string | null): TeamName[] {
  if (!field) return [];
  const parts = NAMES.has(key(field)) ? [field] : field.split(' / ');
  const teams = parts.map((part) => {
    const name = NAMES.get(key(part)) ?? part.trim();
    return { key: key(name), name };
  });
  return teams.filter(
    (team, i) =>
      team.key && !NO_TEAM.includes(team.key) && teams.findIndex((t) => t.key === team.key) === i,
  );
}
