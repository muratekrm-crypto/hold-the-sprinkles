// What is on the plate. The first shift's order is one donut, hold the sprinkles. Once a shift has ended, Table 7 can
// have the other one: "one everything bagel, hold everything" (docs/SPEC.md, "Stretch goals"; job S-4). It is the same
// ring with another look and other words: the same count in the same places, the same prices, the same machines.
//
// The rules read ZONES and TOPPINGS and nothing here: what they read of a plate (shares, values, how many colours a kind
// has) is the donut's on every plate, taken over below and held by tests/content/plates.test.ts. What the eye reads
// (names, shapes, colours, finishes) is each plate's own. GameState.plate says which one a shift is on.

import { TOPPINGS, type FinishDef, type ToppingDef, type ToppingShape, type VariantDef } from './toppings.ts';
import { ZONES, type ZoneDef } from './zones.ts';

export interface PlateDef {
  id: 'donut' | 'bagel';
  /** In the order of ZONES and TOPPINGS, whose numbers the rules go by. */
  zones: readonly ZoneDef[];
  toppings: readonly ToppingDef[];
}

export const PLATE_DONUT = 0;
export const PLATE_BAGEL = 1;

/** How a zone of another plate looks: its name's key, its ground (cream cheese), and the crust under it. */
type ZoneLook = Pick<ZoneDef, 'key' | 'frosting' | 'glazeTint' | 'blendCap'>;
/** How a kind of piece of another plate looks (its models: src/render/bagelmodels.ts). As long as the kind it stands for, so that nothing about reach, pouches or detail changes. */
interface KindLook {
  id: string;
  shape: ToppingShape;
  thickness: number;
  finish: FinishDef;
  variants: readonly VariantDef[];
}

/**
 * Ten cream cheeses, each on its stretch of the crust: plain, blue, smoked salmon, blueberry, herb, truffle, roasted nut, butter, cream,
 * pistachio. As pale as ten that nobody takes for one another can be, the warm ones on the large zones (D567).
 */
const BAGEL_ZONES: readonly ZoneLook[] = [
  { key: 'plain', frosting: '#FFFDFB', glazeTint: '#EEBD66', blendCap: [0, 1] },
  { key: 'rye', frosting: '#B7CDC9', glazeTint: '#F2A56E', blendCap: [1, 1] },
  { key: 'onion', frosting: '#FFBBB6', glazeTint: '#D39442', blendCap: [0.2, 0.45] },
  { key: 'poppy', frosting: '#C8BAD9', glazeTint: '#E77E58', blendCap: [0.05, 0] },
  { key: 'chilli', frosting: '#DAF5D0', glazeTint: '#C57528', blendCap: [0.7, 0.45] },
  { key: 'pepper', frosting: '#A6958B', glazeTint: '#A97D42', blendCap: [0, 0] },
  { key: 'seeds', frosting: '#DAAC80', glazeTint: '#9E5D21', blendCap: [0.05, 0] },
  { key: 'garlic', frosting: '#E8DC97', glazeTint: '#8C684A', blendCap: [0.45, 0] },
  { key: 'salt', frosting: '#FFDFC1', glazeTint: '#86411E', blendCap: [1, 0.1] },
  { key: 'end', frosting: '#A5BC91', glazeTint: '#6C4227', blendCap: [0, 0] },
];

const BAGEL_KINDS: readonly KindLook[] = [
  {
    id: 'sesame',
    shape: 'drop',
    thickness: 0.016,
    finish: { glint: 1.3, sharp: 70, sheen: 0.26, room: 0.006, through: 0.3, metal: 0, pearl: 0, tones: 3, clear: 0, foot: 0.4 },
    variants: [
      { key: 'golden', color: '#DCA644', safeColor: '#D19D33', pattern: 0 },
      { key: 'toasted', color: '#9A5C28', safeColor: '#AD6734', pattern: 1 },
      { key: 'black', color: '#26222B', safeColor: '#25212A', pattern: 2 },
      { key: 'red', color: '#A5392B', safeColor: '#882911', pattern: 3 },
      { key: 'ivory', color: '#D8C199', safeColor: '#D7C097', pattern: 4 },
      { key: 'brown', color: '#4E2C1D', safeColor: '#4A281D', pattern: 5 },
    ],
  },
  {
    id: 'longseeds',
    shape: 'crescent',
    thickness: 0.021,
    finish: { glint: 0.35, sharp: 36, sheen: 0.14, room: 0.005, through: 0.12, metal: 0, pearl: 0, tones: 3, clear: 0, foot: 0.4 },
    variants: [
      { key: 'caraway', color: '#4A2E1C', safeColor: '#4A2E1C', pattern: 0 },
      { key: 'cumin', color: '#9C7440', safeColor: '#9C7440', pattern: 2 },
      { key: 'fennel', color: '#A9B56B', safeColor: '#B8B76C', pattern: 3 },
    ],
  },
  {
    id: 'onion',
    shape: 'scale',
    thickness: 0.018,
    finish: { glint: 0.9, sharp: 50, sheen: 0.2, room: 0.008, through: 0.62, metal: 0, pearl: 0, tones: 2, clear: 0, foot: 0.7 },
    variants: [
      { key: 'red', color: '#8E3F62', safeColor: '#963A60', pattern: 1 },
      { key: 'golden', color: '#D9A046', safeColor: '#C7842C', pattern: 0 },
      { key: 'spring', color: '#6F9A4A', safeColor: '#6C9954', pattern: 2 },
      { key: 'white', color: '#FFFBF0', safeColor: '#F3FFFD', pattern: 3 },
      { key: 'toasted', color: '#7A4522', safeColor: '#754622', pattern: 4 },
    ],
  },
  {
    id: 'poppy',
    shape: 'bean',
    thickness: 0.036,
    finish: { glint: 0.5, sharp: 40, sheen: 0.16, room: 0.006, through: 0.1, metal: 0, pearl: 0, tones: 0, clear: 0, foot: 0.4 },
    variants: [
      { key: 'white', color: '#F8F7E7', safeColor: '#E8FCEA', pattern: 1 },
      { key: 'brown', color: '#8B5431', safeColor: '#8B5431', pattern: 0 },
      { key: 'blue', color: '#4F6488', safeColor: '#4F6488', pattern: 2 },
      { key: 'grey', color: '#8D939E', safeColor: '#888D97', pattern: 3 },
      { key: 'black', color: '#23222A', safeColor: '#23222A', pattern: 4 },
    ],
  },
  {
    id: 'chilli',
    shape: 'ring',
    thickness: 0.018,
    finish: { glint: 2.2, sharp: 120, sheen: 0.22, room: 0.012, through: 0.42, metal: 0, pearl: 0, tones: 3, clear: 0, foot: 0.4 },
    variants: [
      { key: 'yellow', color: '#E0AE35', safeColor: '#FECB5D', pattern: 0 },
      { key: 'red', color: '#B8322A', safeColor: '#AC2924', pattern: 1 },
      { key: 'green', color: '#5D8A3C', safeColor: '#54884D', pattern: 3 },
      { key: 'orange', color: '#D97A34', safeColor: '#C86F1B', pattern: 2 },
    ],
  },
  {
    id: 'pepper',
    shape: 'corn',
    thickness: 0.06,
    finish: { glint: 0.35, sharp: 28, sheen: 0.14, room: 0.006, through: 0.06, metal: 0, pearl: 0, tones: 0, clear: 0, foot: 0.4 },
    variants: [
      { key: 'white', color: '#EDE9D4', safeColor: '#E7EBD6', pattern: 0 },
      { key: 'pink', color: '#C9566A', safeColor: '#BB4654', pattern: 1 },
      { key: 'black', color: '#2B2422', safeColor: '#2B2422', pattern: 2 },
    ],
  },
  {
    id: 'bigseeds',
    shape: 'seed',
    thickness: 0.024,
    finish: { glint: 0.6, sharp: 40, sheen: 0.16, room: 0.006, through: 0.18, metal: 0, pearl: 0, tones: 3, clear: 0, foot: 0.4 },
    variants: [
      { key: 'pine', color: '#F3E9C5', safeColor: '#F3EFD2', pattern: 2 },
      { key: 'sunflower', color: '#3C3A42', safeColor: '#3C3A42', pattern: 0 },
      { key: 'pumpkin', color: '#7A8B4A', safeColor: '#758642', pattern: 1 },
    ],
  },
  {
    id: 'garlic',
    shape: 'slice',
    thickness: 0.022,
    finish: { glint: 0.8, sharp: 60, sheen: 0.18, room: 0.008, through: 0.7, metal: 0, pearl: 0, tones: 2, clear: 0, foot: 0.75 },
    variants: [
      { key: 'pale', color: '#FFF9E9', safeColor: '#EBFFF2', pattern: 1 },
      { key: 'golden', color: '#DDA24C', safeColor: '#D89E46', pattern: 3 },
      { key: 'burnt', color: '#6A3A1A', safeColor: '#6A3A1A', pattern: 0 },
    ],
  },
  {
    id: 'salt',
    shape: 'block',
    thickness: 0.05,
    finish: { glint: 2.6, sharp: 110, sheen: 0.12, room: 0.02, through: 0.6, metal: 0, pearl: 0, tones: 1, clear: 0.55, foot: 0.4 },
    variants: [
      { key: 'clear', color: '#ECFDFE', safeColor: '#D2F5FF', pattern: 0 },
      { key: 'smoked', color: '#5E504B', safeColor: '#5E504B', pattern: 2 },
      { key: 'pink', color: '#E19C8A', safeColor: '#CE876E', pattern: 1 },
      { key: 'blue', color: '#8BB0C5', safeColor: '#87ADC2', pattern: 3 },
    ],
  },
  // somebody read "everything" and meant it
  // (the donut's leaf on a pale ground: colours of its own, for each of the three to stand off it)
  {
    id: 'goldleaf',
    shape: 'leaf',
    thickness: TOPPINGS[9].thickness,
    finish: TOPPINGS[9].finish,
    variants: [
      { key: 'gold', color: '#EDC45C', safeColor: '#E7C157', pattern: 0 },
      { key: 'rosegold', color: '#DF9F82', safeColor: '#B47958', pattern: 1 },
      { key: 'whitegold', color: '#F7EFDC', safeColor: '#F3F4EB', pattern: 2 },
    ],
  },
];

const BAGEL: PlateDef = {
  id: 'bagel',
  zones: ZONES.map((z, i) => ({ ...z, ...BAGEL_ZONES[i] })),
  toppings: TOPPINGS.map((t, i) => {
    const k = BAGEL_KINDS[i];
    return { ...k, length: t.length, variants: [...k.variants] };
  }),
};

/** By GameState.plate. */
export const PLATES: readonly PlateDef[] = [{ id: 'donut', zones: ZONES, toppings: TOPPINGS }, BAGEL];
