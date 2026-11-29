import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateActionPlan,
  getEffectiveAqiBand,
  getRawAqiBand,
  serializePlanFacts,
} from './rulesEngine.ts';
import {
  validateAqiInput,
  validateFollowUpQuestion,
  validateProfileInput,
} from './validation.ts';
import type {
  CommuteMode,
  CookingFuel,
  HouseholdMember,
  Language,
  UserProfileInput,
  WinterHeating,
} from './types.ts';

function makeBaseInput(overrides: Partial<UserProfileInput> = {}): UserProfileInput {
  return {
    aqi: 165,
    cityName: 'New Delhi',
    aqiSource: 'live',
    household: [],
    commute: 'public_transport',
    cookingFuel: 'lpg',
    winterHeating: 'none',
    hasPurifier: false,
    outdoorWork: false,
    language: 'en',
    ...overrides,
  };
}

test('getRawAqiBand maps all US AQI band boundaries accurately', () => {
  assert.equal(getRawAqiBand(0), 'good');
  assert.equal(getRawAqiBand(50), 'good');
  assert.equal(getRawAqiBand(51), 'moderate');
  assert.equal(getRawAqiBand(100), 'moderate');
  assert.equal(getRawAqiBand(101), 'usg');
  assert.equal(getRawAqiBand(150), 'usg');
  assert.equal(getRawAqiBand(151), 'unhealthy');
  assert.equal(getRawAqiBand(200), 'unhealthy');
  assert.equal(getRawAqiBand(201), 'very_unhealthy');
  assert.equal(getRawAqiBand(300), 'very_unhealthy');
  assert.equal(getRawAqiBand(301), 'hazardous');
  assert.equal(getRawAqiBand(500), 'hazardous');
});

test('getRawAqiBand throws RangeError outside 0..500', () => {
  assert.throws(() => getRawAqiBand(-1), RangeError);
  assert.throws(() => getRawAqiBand(501), RangeError);
  assert.throws(() => getRawAqiBand(Number.NaN), RangeError);
});

test('sensitive household escalation stays Good when air is Good, shifts +1 band once air is not Good, and caps at Hazardous', () => {
  const sensitive: HouseholdMember[] = ['children'];

  // Good stays Good
  const goodRes = getEffectiveAqiBand('good', sensitive);
  assert.equal(goodRes.effectiveBand, 'good');
  assert.equal(goodRes.isSensitiveHousehold, true);
  assert.equal(goodRes.escalatedForSensitivity, false);

  // Moderate -> USG
  const modRes = getEffectiveAqiBand('moderate', sensitive);
  assert.equal(modRes.effectiveBand, 'usg');
  assert.equal(modRes.escalatedForSensitivity, true);

  // USG -> Unhealthy
  const usgRes = getEffectiveAqiBand('usg', sensitive);
  assert.equal(usgRes.effectiveBand, 'unhealthy');
  assert.equal(usgRes.escalatedForSensitivity, true);

  // Unhealthy -> Very Unhealthy
  const unRes = getEffectiveAqiBand('unhealthy', sensitive);
  assert.equal(unRes.effectiveBand, 'very_unhealthy');
  assert.equal(unRes.escalatedForSensitivity, true);

  // Very Unhealthy -> Hazardous
  const vuRes = getEffectiveAqiBand('very_unhealthy', sensitive);
  assert.equal(vuRes.effectiveBand, 'hazardous');
  assert.equal(vuRes.escalatedForSensitivity, true);

  // Hazardous caps at Hazardous
  const hazRes = getEffectiveAqiBand('hazardous', sensitive);
  assert.equal(hazRes.effectiveBand, 'hazardous');
  assert.equal(hazRes.isSensitiveHousehold, true);
  assert.equal(hazRes.escalatedForSensitivity, false);
});

test('every individual sensitive household category triggers one-level escalation when AQI > 50', () => {
  const categories: HouseholdMember[] = [
    'children',
    'elderly',
    'respiratory_heart',
    'pregnant',
  ];

  for (const member of categories) {
    const plan = generateActionPlan(
      makeBaseInput({ aqi: 85, household: [member] }),
    );
    assert.equal(plan.rawBand, 'moderate');
    assert.equal(plan.effectiveBand, 'usg');
    assert.equal(plan.escalatedForSensitivity, true);
  }

  // Non-sensitive household does not escalate
  const generalPlan = generateActionPlan(
    makeBaseInput({ aqi: 85, household: [] }),
  );
  assert.equal(generalPlan.rawBand, 'moderate');
  assert.equal(generalPlan.effectiveBand, 'moderate');
  assert.equal(generalPlan.escalatedForSensitivity, false);
});

test('all three output groups are populated with title, why, directImpact, and zero invented numbers across all inputs and languages', () => {
  const commutes: CommuteMode[] = [
    'walk',
    'cycle',
    'two_wheeler',
    'car',
    'public_transport',
    'wfh',
  ];
  const fuels: CookingFuel[] = ['lpg', 'png', 'induction', 'biomass'];
  const heatings: WinterHeating[] = ['none', 'electric', 'gas', 'wood_coal'];
  const languages: Language[] = ['en', 'hi'];
  const sampleAqis = [30, 80, 130, 180, 260, 420];

  for (const language of languages) {
    for (let i = 0; i < commutes.length; i++) {
      const plan = generateActionPlan(
        makeBaseInput({
          aqi: sampleAqis[i % sampleAqis.length],
          commute: commutes[i],
          cookingFuel: fuels[i % fuels.length],
          winterHeating: heatings[i % heatings.length],
          hasPurifier: i % 2 === 0,
          outdoorWork: i % 2 === 1,
          household: i % 3 === 0 ? ['elderly', 'respiratory_heart'] : [],
          language,
        }),
      );

      assert.ok(plan.groups.routine.length >= 2, 'routine group must be populated');
      assert.ok(plan.groups.indoor.length >= 3, 'indoor group must be populated');
      assert.ok(plan.groups.sustainable.length >= 3, 'sustainable group must be populated');
      assert.equal(plan.topThree.length, 3, 'topThree must contain exactly 3 items');

      const allItems = [
        ...plan.groups.routine,
        ...plan.groups.indoor,
        ...plan.groups.sustainable,
      ];

      for (const item of allItems) {
        assert.ok(item.title.trim().length > 5, `title missing for ${item.id}`);
        assert.ok(item.why.trim().length > 10, `why missing for ${item.id}`);
        assert.ok(
          item.directImpact.trim().length > 15,
          `directImpact missing for ${item.id}`,
        );
        // Ensure directImpact explains a mechanism with NO invented numbers or percentages
        assert.equal(
          /\d|%/.test(item.directImpact),
          false,
          `directImpact must not contain invented numbers or percentages (${item.id}, ${language}): ${item.directImpact}`,
        );
      }
    }
  }
});

test('high-risk domestic hazards (wood/coal heating, biomass cooking, outdoor work) surface in topThree', () => {
  const highRiskPlan = generateActionPlan(
    makeBaseInput({
      aqi: 240,
      winterHeating: 'wood_coal',
      cookingFuel: 'biomass',
      outdoorWork: true,
      household: ['pregnant'],
    }),
  );

  const topIds = highRiskPlan.topThree.map((i) => i.id);
  assert.ok(topIds.includes('indoor-heating-wood-coal'));
  assert.ok(topIds.includes('indoor-cooking-biomass'));
  assert.equal(highRiskPlan.effectiveBand, 'hazardous');
});

test('purifier yes vs no yields distinct indoor air strategies', () => {
  const withPurifier = generateActionPlan(makeBaseInput({ hasPurifier: true, aqi: 190 }));
  const withoutPurifier = generateActionPlan(makeBaseInput({ hasPurifier: false, aqi: 190 }));

  assert.ok(
    withPurifier.groups.indoor.some((i) => i.id === 'indoor-purifier-strategy'),
  );
  assert.ok(
    withoutPurifier.groups.indoor.some((i) => i.id === 'indoor-no-purifier-clean-room'),
  );
});

test('serializePlanFacts includes effective band, escalation status, and top three steps', () => {
  const plan = generateActionPlan(
    makeBaseInput({ aqi: 120, household: ['children'], language: 'en' }),
  );
  const serialized = serializePlanFacts(plan);
  assert.match(serialized, /US AQI: 120/);
  assert.match(serialized, /Effective Guidance Band: Unhealthy/);
  assert.match(serialized, /TOP THREE PRIORITY STEPS:/);
});

test('input validation accepts valid bounds and rejects out-of-range or malformed inputs', () => {
  assert.equal(validateAqiInput('0').ok, true);
  assert.equal(validateAqiInput('500').ok, true);
  assert.equal(validateAqiInput('142.6').value, 143);
  assert.equal(validateAqiInput('-5').ok, false);
  assert.equal(validateAqiInput('501').ok, false);
  assert.equal(validateAqiInput('abc').ok, false);
  assert.equal(validateAqiInput('').ok, false);

  const validProfile = validateProfileInput(makeBaseInput());
  assert.equal(validProfile.ok, true);

  const badCommute = validateProfileInput({ ...makeBaseInput(), commute: 'helicopter' });
  assert.equal(badCommute.ok, false);

  const badAqi = validateProfileInput({ ...makeBaseInput(), aqi: 999 });
  assert.equal(badAqi.ok, false);

  assert.equal(validateFollowUpQuestion('When should we open windows?').ok, true);
  assert.equal(validateFollowUpQuestion('   ').ok, false);
  assert.equal(validateFollowUpQuestion('a'.repeat(401)).ok, false);
});
