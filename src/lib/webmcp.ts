// WebMCP: lets an AI agent in the visitor's browser call the calculator directly instead of
// clicking through the wizard. Read-only and local: it runs the same maths as the page (lib/calc.ts),
// nothing is sent anywhere, and no sign-up is exposed (consent stays with the person, on the form).
// navigator.modelContext is an early draft API (Chrome preview), so this is feature-detected and
// wrapped: browsers without it do nothing.

import { type Goal, type Pace, type Sex, type WizardState, computeBMR, computeMacroSplit, computeMealSplit, computeTDEE, computeTarget } from '@/lib/calc';
import { decodePlan, encodePlan } from '@/lib/share';

type ToolInput = {
  sex: Sex;
  age: number;
  height_cm: number;
  weight_kg: number;
  gym_sessions_per_week: number;
  cardio_sessions_per_week: number;
  goal: Goal;
  pace?: Pace;
  steps_per_day?: number;
  body_fat_pct?: number;
};

/** Validates through the plan-link decoder (same limits as the wizard) and returns the result, or an error. */
export function calorieBudget(input: ToolInput) {
  const draft: WizardState = {
    unitSystem: 'metric', knowsTDEE: false, tdeeInput: null, sex: input.sex, age: input.age, heightCm: input.height_cm,
    weightKg: input.weight_kg, gymFreq: input.gym_sessions_per_week, cardioFreq: input.cardio_sessions_per_week,
    steps: input.steps_per_day ?? null, knownBMR: null, bodyFatPct: input.body_fat_pct ?? null,
    goal: input.goal, pace: input.goal === 'maintain' ? null : (input.pace ?? 'moderate'), targetWeightKg: null, tdee: null,
  };
  const hash = encodePlan(draft);
  const state = decodePlan(hash);
  if (!state) return { error: 'Some values are outside the calculator limits (age 13-100, height 100-250 cm, weight 30-300 kg, sessions 0-14, steps 0-50,000, body fat 3-60%).' };
  const tdee = computeTDEE(state);
  const { target, cappedLow, cappedHigh } = computeTarget({ ...state, tdee });
  const kcal = Math.round(target);
  return {
    daily_target_kcal: kcal,
    maintenance_tdee_kcal: Math.round(tdee),
    bmr_kcal: Math.round(computeBMR(state)),
    macros_g: computeMacroSplit(state.weightKg!, kcal),
    meals: computeMealSplit(kcal),
    adjusted_to_safe_limit: cappedLow || cappedHigh,
    plan_url: `${window.location.origin}/${hash}`,
    note: 'Estimate from Mifflin-St Jeor (or Katch-McArdle with body fat). Check progress after 2-3 weeks.',
  };
}

type ModelContext = { registerTool?: (tool: { name: string; description: string; inputSchema: object; execute: (input: ToolInput) => unknown }) => unknown };

export function registerWebMcpTools() {
  try {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc?.registerTool) return;
    mc.registerTool({
      name: 'calculate_calorie_budget',
      description: 'Work out a daily calorie target, maintenance (TDEE), BMR, protein/carb/fat grams and a meal-by-meal split, the same way the CalBudge calculator does. Runs locally; nothing is sent or saved.',
      inputSchema: {
        type: 'object',
        required: ['sex', 'age', 'height_cm', 'weight_kg', 'gym_sessions_per_week', 'cardio_sessions_per_week', 'goal'],
        properties: {
          sex: { type: 'string', enum: ['male', 'female'] },
          age: { type: 'number', minimum: 13, maximum: 100 },
          height_cm: { type: 'number', minimum: 100, maximum: 250 },
          weight_kg: { type: 'number', minimum: 30, maximum: 300 },
          gym_sessions_per_week: { type: 'number', minimum: 0, maximum: 14 },
          cardio_sessions_per_week: { type: 'number', minimum: 0, maximum: 14 },
          goal: { type: 'string', enum: ['cut', 'maintain', 'bulk'], description: 'cut = lose weight, bulk = gain' },
          pace: { type: 'string', enum: ['mild', 'moderate', 'aggressive'] },
          steps_per_day: { type: 'number', minimum: 0, maximum: 50000 },
          body_fat_pct: { type: 'number', minimum: 3, maximum: 60 },
        },
      },
      execute: input => calorieBudget(input),
    });
  } catch {
    // Draft API: if its shape changes, the page keeps working without the tool.
  }
}
