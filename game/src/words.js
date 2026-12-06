// The word list: common 4-letter words in neighbour clusters,
// so most words offer several one-letter morphs and chains stay alive.

export const WORDS = [
  "COLD", "CORD", "WORD", "WARD", "WARM", "WORM", "FORM", "FIRM",
  "FIRE", "WIRE", "WIDE", "WINE", "PINE", "PANE", "PACE", "PAGE",
  "RAGE", "RACE", "RICE", "NICE", "DICE", "MICE", "FACE", "LACE",
  "CAGE", "SAGE", "WAGE", "NOTE", "NOSE", "LOSE", "LOVE", "MOVE",
  "MORE", "CORE", "CARE", "CARD", "HARD", "HAND", "BAND", "LAND",
  "SAND", "SEND", "BEND", "LEND", "MEND", "TEND", "BELL", "BALL",
  "CALL", "FALL", "HALL", "MALL", "TALL", "WALL", "CELL", "DELL",
  "FELL", "HELL", "SELL", "TELL", "WELL", "BILL", "FILL", "GILL",
  "HILL", "KILL", "MILL", "PILL", "WILL", "BOLD", "FOLD", "GOLD",
  "HOLD", "MOLD", "SOLD", "TOLD", "BOND", "FOND", "POND", "BORN",
  "CORN", "HORN", "TORN", "WORN", "BURN", "TURN", "BARN", "DARN",
  "EARN", "WARN", "YARN", "DARK", "BARK", "LARK", "MARK", "PARK",
  "BARE", "DARE", "FARE", "HARE", "MARE", "PARE", "RARE", "WARE",
  "FAIR", "HAIR", "LAIR", "PAIR", "BEAR", "DEAR", "FEAR", "GEAR",
  "HEAR", "NEAR", "PEAR", "REAR", "TEAR", "WEAR", "YEAR", "BEAD",
  "DEAD", "HEAD", "LEAD", "READ", "DEAL", "HEAL", "MEAL", "REAL",
  "SEAL", "TEAL", "BEAT", "FEAT", "HEAT", "MEAT", "NEAT", "SEAT",
  "LOAD", "ROAD", "TOAD", "BOAT", "COAT", "GOAT", "MOAT", "BEEP",
  "DEEP", "JEEP", "KEEP", "PEEP", "WEEP", "FEEL", "HEEL", "KEEL",
  "PEEL", "REEL", "MOON", "NOON", "SOON", "BOON", "BOOT", "FOOT",
  "HOOT", "LOOT", "ROOT", "TOOT", "BOIL", "COIL", "FOIL", "SOIL",
  "TOIL", "GAME", "NAME", "SAME", "TAME", "CAME", "DAME", "FAME",
  "GATE", "DATE", "FATE", "HATE", "LATE", "MATE", "RATE", "BAKE",
  "CAKE", "FAKE", "LAKE", "MAKE", "RAKE", "TAKE", "WAKE", "BONE",
  "CONE", "DONE", "GONE", "HONE", "LONE", "TONE", "ZONE", "BORE",
  "FORE", "GORE", "LORE", "PORE", "SORE", "TORE", "WORE", "DINE",
  "FINE", "LINE", "MINE", "NINE", "VINE", "BIND", "FIND", "KIND",
  "MIND", "WIND", "BIRD", "FORD", "LORD", "BARD", "LARD", "YARD",
  "FARM", "HARM", "CHAR", "KING", "RING", "SING", "WING", "PING",
  "LONG", "SONG", "GONG", "FAST", "LAST", "PAST", "CAST", "MAST",
  "VAST", "BEST", "REST", "TEST", "WEST", "NEST", "PEST", "JEST",
  "FIST", "LIST", "MIST", "BANK", "RANK", "TANK", "SANK", "CART",
  "PART", "MART", "DART", "TART", "WART", "BATH", "MATH", "PATH",
  "BASH", "CASH", "DASH", "HASH", "LASH", "MASH", "RASH", "BACK",
  "HACK", "JACK", "LACK", "PACK", "RACK", "SACK", "TACK", "BALE",
  "DALE", "GALE", "HALE", "KALE", "MALE", "PALE", "SALE", "TALE",
  "VALE", "BANE", "CANE", "LANE", "MANE", "SANE", "VANE", "WANE",
  "HIDE", "RIDE", "SIDE", "TIDE", "FILE", "MILE", "PILE", "RILE",
  "TILE", "VILE", "BITE", "CITE", "KITE", "MITE", "RITE", "SITE",
  "CODE", "LODE", "MODE", "NODE", "RODE", "HOLE", "MOLE", "POLE",
  "ROLE", "SOLE", "VOLE", "DOSE", "HOSE", "LOSE", "NOSE", "POSE",
  "ROSE", "MOTE", "NOTE", "ROTE", "TOTE", "VOTE"
];

export const WORD_SET = new Set(WORDS);

export const ROOTS = ["COLD", "HAND", "BALL", "FIRE", "GAME", "BOLD", "WINE", "CARD"];

export function isWord(word) {
  return WORD_SET.has(word);
}

export function changedIndex(from, to) {
  let index = -1;
  let diffs = 0;
  for (let i = 0; i < from.length; i++) {
    if (from[i] !== to[i]) {
      diffs++;
      index = i;
    }
  }
  return diffs === 1 ? index : -1;
}

export function neighboursOf(word, used) {
  const out = [];
  for (const candidate of WORD_SET) {
    if (!used.has(candidate) && changedIndex(word, candidate) !== -1) out.push(candidate);
  }
  return out;
}

export function pickRoot(exclude) {
  const pool = ROOTS.filter((r) => r !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}
