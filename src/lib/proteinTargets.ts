import type { Article } from '@/lib/articles';

// "How much protein for N kg" pages. The ranges are the ones the calculator
// and the protein guide use (0.8 g/kg minimum; 1.6 to 2.2 g/kg for people who
// train; about 0.4 g/kg per meal), worked out for one bodyweight per page.

export const PROTEIN_WEIGHTS = [50, 60, 70, 80, 90, 100, 110];
export const proteinSlug = (kg: number) => `how-much-protein-for-${kg}-kg`;

const g = (kg: number, perKg: number) => Math.round(kg * perKg);
const lb = (kg: number) => Math.round(kg * 2.20462);

/** Grams of protein per 100 g, as eaten (standard food composition values, rounded). */
const FOODS: [string, number, string][] = [
  ['Chicken breast, cooked', 31, 'g'],
  ['Tuna, canned in water', 26, 'g'],
  ['Greek yogurt, 0% fat', 10, 'g'],
  ['Eggs', 12.6, 'eggs'],
  ['Firm tofu', 17, 'g'],
  ['Lentils, cooked', 9, 'g'],
];
/** How much of a food gives a meal's protein. */
function portion(protein: number, [name, per100, unit]: [string, number, string]) {
  const grams = (protein / per100) * 100;
  return unit === 'eggs' ? [name, `about ${Math.max(1, Math.round(grams / 50))} large eggs`] : [name, `about ${Math.round(grams / 10) * 10} g`];
}

function page(kg: number, i: number): Article {
  const min = g(kg, 0.8), active = g(kg, 1.2), lo = g(kg, 1.6), mid = g(kg, 1.8), hi = g(kg, 2.2);
  const meal = Math.round(kg * 0.4);
  const neighbours = [PROTEIN_WEIGHTS[i - 1], PROTEIN_WEIGHTS[i + 1]].filter(Boolean).map(proteinSlug);
  const lbs = lb(kg);
  return {
    slug: proteinSlug(kg),
    linkLabel: `Protein for ${kg} kg`,
    title: `How Much Protein for ${kg} kg (${lbs} lb)? Daily & Per Meal | CalBudge`,
    description: `How much protein to eat at ${kg} kg (${lbs} lb): ${lo}-${hi} g a day if you train, ${min} g as the minimum, and about ${meal} g per meal. With food amounts.`,
    h1: `How much protein do you need at ${kg} kg?`,
    dek: `Daily protein for a ${kg} kg (${lbs} lb) person by goal, how to split it across meals, and what that looks like in food.`,
    ogTitle: `Protein for ${kg} kg`,
    ogSubtitle: `${lo}-${hi} g a day if you train`,
    published: '2026-12-11',
    readMinutes: 3,
    shortAnswer: `At ${kg} kg (${lbs} lb), aim for about ${lo} to ${hi} g of protein a day if you lift or train regularly: 1.6 to 2.2 g per kg of bodyweight. ${mid} g (1.8 g/kg) is a good middle. The minimum for health is about ${min} g (0.8 g/kg). Spread it over three to five meals of roughly ${meal} g each.`,
    body: [
      { h2: `Protein at ${kg} kg, by goal` },
      {
        table: {
          columns: ['Goal', 'Per kg', 'Per day'],
          rows: [
            ['Minimum for health (not active)', '0.8 g', `${min} g`],
            ['Active, general fitness', '1.2 g', `${active} g`],
            ['Building muscle', '1.6-2.2 g', `${lo}-${hi} g`],
            ['Losing fat while keeping muscle', '1.8-2.2 g', `${mid}-${hi} g`],
          ],
          caption: `For a ${kg} kg (${lbs} lb) person. If you carry a lot of body fat, base it on your goal weight instead.`,
        },
      },
      {
        p: `More protein than about 2.2 g per kg adds little for muscle in most people, though a little more can help with hunger during a hard cut. The minimum of 0.8 g per kg prevents deficiency; it is not the amount that best supports training. The full reasoning is in [how much protein per day](/guides/how-much-protein-per-day).`,
      },
      { h2: `How to split ${mid} g of protein across meals` },
      {
        table: {
          columns: ['Meals a day', 'Protein per meal'],
          rows: [
            ['3 meals', `about ${Math.round(mid / 3)} g`],
            ['4 meals', `about ${Math.round(mid / 4)} g`],
            ['5 meals', `about ${Math.round(mid / 5)} g`],
          ],
          caption: `Research suggests about 0.4 g per kg per meal (${meal} g at ${kg} kg) is a useful amount for muscle, spread over at least four meals.`,
        },
      },
      { h2: `What ${meal} g of protein looks like` },
      {
        table: {
          columns: ['Food', `For about ${meal} g of protein`],
          rows: FOODS.map(f => portion(meal, f)),
          caption: 'Typical values; check the label of what you buy.',
        },
      },
      {
        p: `Protein is only part of the picture: your calories decide whether you lose, keep or gain weight. The [macro calculator](/macro-calculator) works out protein, carbs and fat from your own weight and calorie target.`,
      },
    ],
    faqs: [
      { q: `Is ${hi} g of protein too much at ${kg} kg?`, a: `No. ${hi} g is 2.2 g per kg, the top of the range recommended for people who train, and safe for healthy adults. More than that is rarely needed for muscle. If you have kidney disease, ask your doctor about your protein intake.` },
      { q: `How much protein is ${kg} kg in pounds?`, a: `${kg} kg is about ${lbs} lb. In pounds, 1.6 to 2.2 g per kg is roughly 0.7 to 1 g per pound: ${lo}-${hi} g a day at ${lbs} lb.` },
      { q: `Do I need protein shakes to get ${mid} g a day?`, a: `No. Four meals of about ${Math.round(mid / 4)} g each (for example ${portion(Math.round(mid / 4), FOODS[0])[1]} of chicken, ${portion(Math.round(mid / 4), FOODS[2])[1]} of Greek yogurt or ${portion(Math.round(mid / 4), FOODS[3])[1].replace('about ', '')}) get you there. A shake is just a convenient option.` },
    ],
    calculator: { path: '/macro-calculator', label: 'Calculate my macros' },
    related: [...neighbours, 'how-much-protein-per-day'],
    sources: ['jager2017', 'morton2018', 'schoenfeld2018', 'iom2005'],
    series: 'protein',
  };
}

export const PROTEIN_PAGES: Article[] = PROTEIN_WEIGHTS.map(page);
