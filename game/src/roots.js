// The word-hoard: every family this game can deal.
// A true family: three words that share ONE ancestor root. `frag` is the
// ancestor's letters as they survive inside the word, for the reveal
// highlight. A false family: three words that LOOK related but share no
// root at all — the folk-etymology trap, answered with NO SHARED ROOT.
// Every fact here is hand-checked, not generated: CAPTAIN/CAPITAL/
// DECAPITATE really do all come from Latin CAPUT (head); HAMBURGER really
// is named after Hamburg, not ham.
export const FAMILIES = [
  { root: 'CAPUT', meaning: 'head', words: [
    { w: 'CAPTAIN', frag: 'CAPT' }, { w: 'CAPITAL', frag: 'CAPIT' }, { w: 'DECAPITATE', frag: 'CAPIT' } ] },
  { root: 'MANUS', meaning: 'hand', words: [
    { w: 'MANUAL', frag: 'MANU' }, { w: 'MANUSCRIPT', frag: 'MANU' }, { w: 'MANAGE', frag: 'MAN' } ] },
  { root: 'SCRIBERE', meaning: 'write', words: [
    { w: 'DESCRIBE', frag: 'SCRIB' }, { w: 'INSCRIPTION', frag: 'SCRIPT' }, { w: 'PRESCRIBE', frag: 'SCRIB' } ] },
  { root: 'DICT', meaning: 'say', words: [
    { w: 'PREDICT', frag: 'DICT' }, { w: 'DICTATE', frag: 'DICT' }, { w: 'VERDICT', frag: 'DICT' } ] },
  { root: 'PORT', meaning: 'carry', words: [
    { w: 'TRANSPORT', frag: 'PORT' }, { w: 'IMPORT', frag: 'PORT' }, { w: 'PORTABLE', frag: 'PORT' } ] },
  { root: 'GRAPH', meaning: 'write, draw', words: [
    { w: 'PHOTOGRAPH', frag: 'GRAPH' }, { w: 'BIOGRAPHY', frag: 'GRAPH' }, { w: 'AUTOGRAPH', frag: 'GRAPH' } ] },
  { root: 'CHRON', meaning: 'time', words: [
    { w: 'CHRONIC', frag: 'CHRON' }, { w: 'SYNCHRONIZE', frag: 'CHRON' }, { w: 'CHRONICLE', frag: 'CHRON' } ] },
  { root: 'PHON', meaning: 'sound', words: [
    { w: 'TELEPHONE', frag: 'PHON' }, { w: 'SYMPHONY', frag: 'PHON' }, { w: 'MICROPHONE', frag: 'PHON' } ] },
  { root: 'MORPH', meaning: 'form, shape', words: [
    { w: 'METAMORPHOSIS', frag: 'MORPH' }, { w: 'AMORPHOUS', frag: 'MORPH' }, { w: 'MORPHOLOGY', frag: 'MORPH' } ] },
  { root: 'TELE', meaning: 'far off', words: [
    { w: 'TELESCOPE', frag: 'TELE' }, { w: 'TELEVISION', frag: 'TELE' }, { w: 'TELEPORT', frag: 'TELE' } ] },
  { root: 'BIO', meaning: 'life', words: [
    { w: 'BIOLOGY', frag: 'BIO' }, { w: 'BIOPSY', frag: 'BIO' }, { w: 'BIODEGRADABLE', frag: 'BIO' } ] },
  { root: 'GEO', meaning: 'earth', words: [
    { w: 'GEOGRAPHY', frag: 'GEO' }, { w: 'GEOLOGY', frag: 'GEO' }, { w: 'GEOMETRY', frag: 'GEO' } ] },
  { root: 'THERM', meaning: 'heat', words: [
    { w: 'THERMOMETER', frag: 'THERM' }, { w: 'THERMAL', frag: 'THERM' }, { w: 'THERMOSTAT', frag: 'THERM' } ] },
  { root: 'HYDRO', meaning: 'water', words: [
    { w: 'DEHYDRATE', frag: 'HYDR' }, { w: 'HYDROPLANE', frag: 'HYDRO' }, { w: 'HYDRANT', frag: 'HYDR' } ] },
  { root: 'PHOTO', meaning: 'light', words: [
    { w: 'PHOTOSYNTHESIS', frag: 'PHOTO' }, { w: 'PHOTON', frag: 'PHOT' }, { w: 'PHOTOCOPY', frag: 'PHOTO' } ] },
  { root: 'AUD', meaning: 'hear', words: [
    { w: 'AUDIBLE', frag: 'AUD' }, { w: 'AUDIENCE', frag: 'AUD' }, { w: 'AUDITORY', frag: 'AUD' } ] },
  { root: 'VOC', meaning: 'call', words: [
    { w: 'VOCAL', frag: 'VOC' }, { w: 'VOCABULARY', frag: 'VOCAB' }, { w: 'VOCATION', frag: 'VOC' } ] },
  { root: 'COR', meaning: 'heart', words: [
    { w: 'CORDIAL', frag: 'CORD' }, { w: 'COURAGE', frag: 'COUR' }, { w: 'CONCORD', frag: 'CORD' } ] },
  { root: 'PED', meaning: 'foot', words: [
    { w: 'PEDESTRIAN', frag: 'PED' }, { w: 'PEDAL', frag: 'PED' }, { w: 'EXPEDITE', frag: 'PED' } ] },
  { root: 'MORT', meaning: 'death', words: [
    { w: 'MORTAL', frag: 'MORT' }, { w: 'IMMORTAL', frag: 'MORT' }, { w: 'MORTUARY', frag: 'MORT' } ] },
  { root: 'LUMIN', meaning: 'light', words: [
    { w: 'ILLUMINATE', frag: 'LUMIN' }, { w: 'LUMINOUS', frag: 'LUMIN' }, { w: 'LUMINARY', frag: 'LUMIN' } ] },
  { root: 'CLUD', meaning: 'shut, close', words: [
    { w: 'INCLUDE', frag: 'CLUD' }, { w: 'EXCLUDE', frag: 'CLUD' }, { w: 'CONCLUDE', frag: 'CLUD' } ] },
  { root: 'JECT', meaning: 'throw', words: [
    { w: 'PROJECT', frag: 'JECT' }, { w: 'REJECT', frag: 'JECT' }, { w: 'INJECT', frag: 'JECT' } ] },
  { root: 'FAC', meaning: 'make, do', words: [
    { w: 'FACTORY', frag: 'FACT' }, { w: 'FACILITATE', frag: 'FACIL' }, { w: 'SATISFACTION', frag: 'FACT' } ] },
  { root: 'MUS', meaning: 'mouse', words: [
    { w: 'MUSCLE', frag: 'MUSC' }, { w: 'MOUSE', frag: 'MOUS' }, { w: 'MUSSEL', frag: 'MUSS' } ] },
  { root: 'PATER', meaning: 'father', words: [
    { w: 'PATERNAL', frag: 'PATER' }, { w: 'PATRIOT', frag: 'PATR' }, { w: 'PATRON', frag: 'PATR' } ] },
  { root: 'SON', meaning: 'sound', words: [
    { w: 'SONIC', frag: 'SON' }, { w: 'RESONATE', frag: 'SON' }, { w: 'UNISON', frag: 'SON' } ] },
];

export const FALSE_FAMILIES = [
  { words: ['HAMBURGER', 'HAM', 'HAMPER'],
    note: 'Hamburger is named after Hamburg, not ham — and a hamper holds baskets, not ham.' },
  { words: ['ISLAND', 'ISLE', 'AISLE'],
    note: 'Island’s silent S was added by confusion with isle. Island, isle and aisle come from three different ancestors.' },
  { words: ['CARE', 'CARPET', 'CARD'],
    note: 'Carpet comes from Latin carpere (to pluck), card from charta, care from caru. Same letters, no shared root.' },
];

// A decoy root is UNFAIR when one of its own fragments survives inside
// every one of the round's words (then two answers would be right).
// A fragment in one or two words is fine — a plausible near-miss.
function sharesFragment(decoy, words) {
  const frags = [...new Set(decoy.words.map((x) => x.frag))];
  return frags.some((f) => words.every((w) => w.includes(f)));
}

// The 3 root decoys for a true round: other families whose fragments do
// not hide in all three of the round's words.
export function fairDecoys(family, count, rand) {
  const words = family.words.map((x) => x.w);
  const pool = FAMILIES.filter((f) => f.root !== family.root && !sharesFragment(f, words));
  const out = [];
  while (out.length < count && pool.length > 0) {
    const i = Math.floor(rand() * pool.length);
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}

// False-family decoys: the same rule against the three look-alike words.
export function fairFalseDecoys(words, count, rand) {
  const pool = FAMILIES.filter((f) => !sharesFragment(f, words));
  const out = [];
  while (out.length < count && pool.length > 0) {
    const i = Math.floor(rand() * pool.length);
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}
