export interface SantaPair {
  id: string;
  first: string;
  second: string;
}

export interface SantaPrompt {
  pairId: string;
  giver: string;
  target: string;
}

export interface SantaGiftOption {
  id: string;
  name: string;
  paletteIndex: number;
}

export interface SantaRound {
  roundIndex: number; // 0, 1, 2
  multiplier: 2 | 4;
  prompts: SantaPrompt[];
  gifts: SantaGiftOption[];
}

export const STAGE_MULTIPLIERS: readonly (2 | 4)[] = [2, 2, 4];

const BASE_NAMES = [
  'Marko',
  'Jovan',
  'Nikola',
  'Stefan',
  'Luka',
  'Aleksa',
  'Miloš',
  'Lazar',
  'Filip',
  'Đorđe',
  'Nemanja',
  'Petar',
  'Pavle',
  'Vuk',
  'Ognjen',
  'Uroš',
  'Dušan',
  'Igor',
  'Dejan',
  'Milan',
  'Bojan',
  'Goran',
  'Ivan',
  'Dragan',
  'Vladimir',
  'Andrej',
  'Matija',
  'Danilo',
  'Boris',
  'Darko',
  'Srđan',
  'Nebojša',
  'Saša',
  'Mladen',
  'Vasilije',
  'Veljko',
  'Ana',
  'Jelena',
  'Milica',
  'Jovana',
  'Marija',
  'Katarina',
  'Teodora',
  'Sofija',
  'Sara',
  'Anđela',
  'Ivana',
  'Tijana',
  'Tamara',
  'Nina',
  'Maja',
  'Elena',
  'Anastasija',
  'Kristina',
  'Marina',
  'Sandra',
  'Nevena',
  'Dunja',
  'Lara',
  'Mia',
  'Nađa',
  'Tara',
  'Una',
  'Lena',
  'Isidora',
  'Natalija',
  'Bojana',
  'Dragana',
  'Vesna',
  'Sanja',
  'Sonja',
  'Milena',
] as const;

const SURNAME_INITIALS = [
  'A.',
  'B.',
  'V.',
  'G.',
  'D.',
  'Đ.',
  'E.',
  'Ž.',
  'Z.',
  'I.',
  'J.',
  'K.',
  'L.',
  'M.',
  'N.',
  'O.',
  'P.',
  'R.',
  'S.',
  'T.',
] as const;

function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function getUniqueNames(count: number, exclude: Set<string>): string[] {
  const available = shuffleArray(BASE_NAMES).filter((n) => !exclude.has(n));
  const result: string[] = available.slice(0, count);

  if (result.length >= count) {
    return result;
  }

  // Endless fallback for extraordinarily high levels: synthesize distinct "Name X." labels
  const used = new Set<string>([...exclude, ...result]);
  const shuffledBases = shuffleArray(BASE_NAMES);
  const shuffledInitials = shuffleArray(SURNAME_INITIALS);

  for (let i = 0; i < shuffledInitials.length && result.length < count; i += 1) {
    for (let j = 0; j < shuffledBases.length && result.length < count; j += 1) {
      const candidate = `${shuffledBases[j]} ${shuffledInitials[i]}`;
      if (!used.has(candidate)) {
        used.add(candidate);
        result.push(candidate);
      }
    }
  }

  return result;
}

export function generatePairsForLevel(level: number): SantaPair[] {
  const pairCount = Math.max(1, level);
  const names = getUniqueNames(pairCount * 2, new Set());
  const pairs: SantaPair[] = [];

  for (let i = 0; i < pairCount; i += 1) {
    pairs.push({
      id: `L${level}-P${i}`,
      first: names[i * 2],
      second: names[i * 2 + 1],
    });
  }

  return pairs;
}

export function generateRoundForLevel(
  level: number,
  roundIndex: number,
  pairs: SantaPair[],
): SantaRound {
  const multiplier = STAGE_MULTIPLIERS[roundIndex] ?? 4;
  const totalGifts = pairs.length * multiplier;

  // Randomly pick one member of each pair to ask about, and set the other as target
  const rawPrompts: SantaPrompt[] = pairs.map((pair) => {
    const askFirst = Math.random() < 0.5;
    return {
      pairId: pair.id,
      giver: askFirst ? pair.first : pair.second,
      target: askFirst ? pair.second : pair.first,
    };
  });

  const prompts = shuffleArray(rawPrompts);

  // Exclude all pair members from distractors so every wrong gift is clearly distinct
  const exclude = new Set<string>();
  for (let i = 0; i < pairs.length; i += 1) {
    exclude.add(pairs[i].first);
    exclude.add(pairs[i].second);
  }

  const targetNames = prompts.map((p) => p.target);
  const distractorCount = Math.max(0, totalGifts - targetNames.length);
  const distractors = getUniqueNames(distractorCount, exclude);

  const giftNames = shuffleArray([...targetNames, ...distractors]);
  const gifts: SantaGiftOption[] = giftNames.map((name, idx) => ({
    id: `L${level}-R${roundIndex}-G${idx}-${name}`,
    name,
    paletteIndex: idx % 5,
  }));

  return {
    roundIndex,
    multiplier,
    prompts,
    gifts,
  };
}
