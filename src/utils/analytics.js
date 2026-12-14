import {
  LEVELS_META,
  PILLARS_META,
  formatDateISO,
  getOffsetDateISO
} from '../data/defaultData';
import { LESSONS_DATA } from '../data/lessonsData';
import {
  PREDICT_OUTPUT_CHALLENGES,
  BUG_HUNTER_CHALLENGES,
  PLAYGROUND_CHALLENGES,
  CODE_BLOCKS_PUZZLES,
  WORK_TICKETS
} from '../data/labsData';
import { FLASHCARDS_DATA } from '../data/examsAndCardsData';

export function computeCodeStats(state) {
  const todayIso = formatDateISO(new Date());
  const studyLogs = state.studyLogs || {};

  // Streak calculation (consecutive days with >= 5 min or activity)
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const iso = getOffsetDateISO(-i);
    const log = studyLogs[iso];
    const hasActivity = log && (log.minutes > 0 || (log.activities && log.activities.length > 0));
    if (hasActivity) {
      streak += 1;
    } else if (i === 0) {
      // Allow today not yet logged without breaking yesterday's streak
      continue;
    } else {
      break;
    }
  }

  let totalMinutes = 0;
  let weeklyMinutes = 0;
  const last7Set = new Set(Array.from({ length: 7 }, (_, i) => getOffsetDateISO(-i)));

  for (const [iso, log] of Object.entries(studyLogs)) {
    const mins = Number(log?.minutes || 0);
    totalMinutes += mins;
    if (last7Set.has(iso)) weeklyMinutes += mins;
  }

  const dailyTarget = Number(state.profile?.dailyTargetMinutes || 45);
  const weeklyTargetMinutes = dailyTarget * 7;
  const todayMinutes = Number(studyLogs[todayIso]?.minutes || 0);

  const completedLessonsMap = state.completedLessons || {};
  const completedLessonsCount = LESSONS_DATA.filter((l) => completedLessonsMap[l.id]).length;
  const totalLessonsCount = LESSONS_DATA.length;

  const solvedPredict = Object.keys(state.solvedPredict || {}).filter((k) => state.solvedPredict[k]).length;
  const solvedBugs = Object.keys(state.solvedBugs || {}).filter((k) => state.solvedBugs[k]).length;
  const solvedPlayground = Object.keys(state.solvedPlayground || {}).filter((k) => state.solvedPlayground[k]).length;
  const solvedBlocks = Object.keys(state.solvedBlocks || {}).filter((k) => state.solvedBlocks[k]).length;
  const completedTickets = Object.keys(state.completedTickets || {}).filter((k) => state.completedTickets[k]).length;

  const labsSolvedCount = solvedPredict + solvedBugs + solvedPlayground + solvedBlocks + completedTickets;
  const totalLabsCount =
    PREDICT_OUTPUT_CHALLENGES.length +
    BUG_HUNTER_CHALLENGES.length +
    PLAYGROUND_CHALLENGES.length +
    CODE_BLOCKS_PUZZLES.length +
    WORK_TICKETS.length;

  // Level progress
  const levelProgress = LEVELS_META.map((lv) => {
    const lessons = LESSONS_DATA.filter((l) => l.level === lv.id);
    const done = lessons.filter((l) => completedLessonsMap[l.id]).length;
    const pct = lessons.length > 0 ? Math.round((done / lessons.length) * 100) : 0;
    return { ...lv, done, total: lessons.length, pct };
  });

  // 6 Pillar Scores (0-100)
  const pillarTotals = {};
  const pillarDone = {};
  Object.keys(PILLARS_META).forEach((k) => {
    pillarTotals[k] = 0;
    pillarDone[k] = 0;
  });

  const addItem = (pillar, isDone, weight = 1) => {
    if (!pillarTotals.hasOwnProperty(pillar)) return;
    pillarTotals[pillar] += weight;
    if (isDone) pillarDone[pillar] += weight;
  };

  LESSONS_DATA.forEach((l) => addItem(l.pillar, Boolean(completedLessonsMap[l.id]), 2));
  PREDICT_OUTPUT_CHALLENGES.forEach((c) => addItem(c.pillar, Boolean(state.solvedPredict?.[c.id]), 1));
  BUG_HUNTER_CHALLENGES.forEach((c) => addItem(c.pillar, Boolean(state.solvedBugs?.[c.id]), 1.5));
  PLAYGROUND_CHALLENGES.forEach((c) => addItem(c.pillar, Boolean(state.solvedPlayground?.[c.id]), 2));
  CODE_BLOCKS_PUZZLES.forEach((c) => addItem(c.pillar, Boolean(state.solvedBlocks?.[c.id]), 1));
  WORK_TICKETS.forEach((t) => addItem(t.pillar, Boolean(state.completedTickets?.[t.id]), 2));

  // Factor in exam averages per pillar
  const examBonusByPillar = {};
  (state.examHistory || []).forEach((ex) => {
    if (ex.pillar && typeof ex.scorePct === 'number') {
      examBonusByPillar[ex.pillar] = Math.max(examBonusByPillar[ex.pillar] || 0, Math.round(ex.scorePct * 0.2));
    }
  });

  const pillarScores = {};
  Object.keys(PILLARS_META).forEach((k) => {
    const basePct = pillarTotals[k] > 0 ? Math.round((pillarDone[k] / pillarTotals[k]) * 85) : 0;
    const bonus = examBonusByPillar[k] || 0;
    pillarScores[k] = Math.min(100, basePct + bonus);
  });

  const sortedPillars = Object.entries(pillarScores).sort((a, b) => a[1] - b[1]);
  const weakestPillar = sortedPillars[0] || ['logic', 0];

  // Due flashcards
  const allCards = [...FLASHCARDS_DATA, ...(state.customFlashcards || [])];
  const srs = state.srsProgress || {};
  const dueFlashcardsCount = allCards.filter((card) => {
    const rec = srs[card.id];
    if (!rec || !rec.nextReviewDate) return true;
    return rec.nextReviewDate <= todayIso;
  }).length;

  // 28-day heatmap
  const heatmap28 = Array.from({ length: 28 }, (_, idx) => {
    const iso = getOffsetDateISO(-(27 - idx));
    const log = studyLogs[iso];
    const mins = Number(log?.minutes || 0);
    const acts = log?.activities?.length || 0;
    let level = 0;
    if (mins >= 45 || acts >= 4) level = 4;
    else if (mins >= 25 || acts >= 2) level = 3;
    else if (mins >= 10 || acts >= 1) level = 2;
    else if (mins > 0) level = 1;
    return { iso, mins, acts, level };
  });

  // Khmer Diagnosis
  const weakMeta = PILLARS_META[weakestPillar[0]];
  let diagnosisKm = '';
  if (completedLessonsCount === 0 && labsSolvedCount === 0) {
    diagnosisKm = 'ចាប់ផ្ដើមដោយមេរៀន Level 1 (Variables & Stack/Heap Memory) រួចសាកល្បង Labs ទាយលទ្ធផល ដើម្បីចាប់ផ្ដើមកសាងមូលដ្ឋានគ្រឹះ!';
  } else if (weakestPillar[1] < 35) {
    diagnosisKm = `ផ្នែក "${weakMeta.labelKm}" នៅមានកម្រិត (${weakestPillar[1]}%) — គួរផ្ដោតអនុវត្តមេរៀន និង Coding Labs ផ្នែកនេះ ១៥–២០ នាទីថ្ងៃនេះ។`;
  } else if (solvedPlayground < 4) {
    diagnosisKm = 'ទ្រឹស្ដីល្អហើយ! ឥឡូវគួរចូល "Live JS Runner" សរសេរកូដឱ្យជាប់ Test Cases ដើម្បីហ្វឹកហាត់ជំនាញដោះស្រាយបញ្ហាពិត។';
  } else if (completedTickets < 2) {
    diagnosisKm = 'សាកល្បង "Work-Ticket Simulator" និង Mock Exam ត្រៀមសម្ភាសន៍ ដើម្បីត្រៀមខ្លួនចូល Internship/Junior Developer!';
  } else {
    diagnosisKm = 'ល្អប្រសើរណាស់! បន្តរក្សា Streak រំលឹក Flashcards ប្រចាំថ្ងៃ និងកត់ត្រា Bug ថ្មីៗចូល Bug Journal។';
  }

  return {
    todayIso,
    streak,
    totalMinutes,
    weeklyMinutes,
    weeklyTargetMinutes,
    todayMinutes,
    dailyTarget,
    completedLessonsCount,
    totalLessonsCount,
    labsSolvedCount,
    totalLabsCount,
    solvedBreakdown: {
      predict: solvedPredict,
      bugs: solvedBugs,
      playground: solvedPlayground,
      blocks: solvedBlocks,
      tickets: completedTickets
    },
    levelProgress,
    pillarScores,
    weakestPillar,
    dueFlashcardsCount,
    totalFlashcardsCount: allCards.length,
    heatmap28,
    diagnosisKm
  };
}

export function validateConventionalCommit(msg) {
  const trimmed = (msg || '').trim();
  if (!trimmed) {
    return { valid: false, reasonKm: 'សូមសរសេរ Commit message ជាមុនសិន។' };
  }
  const regex = /^(feat|fix|perf|refactor|docs|test|chore)(\([a-z0-9-_]+\))?:\s+(.{6,})$/i;
  const match = trimmed.match(regex);
  if (!match) {
    return {
      valid: false,
      reasonKm:
        'ត្រូវប្រើទម្រង់៖ type(scope): description (ឧ. feat(auth): validate user email before submit)។ type ដែលគាំទ្រ៖ feat, fix, perf, refactor, docs, test, chore។'
    };
  }
  const subject = match[3].trim();
  if (subject.length > 72) {
    return {
      valid: false,
      reasonKm: 'Subject វែងពេក (> 72 តួអក្សរ) — គួរសង្ខេបឱ្យខ្លីច្បាស់។'
    };
  }
  return {
    valid: true,
    type: match[1].toLowerCase(),
    scope: match[2] ? match[2].slice(1, -1) : 'general',
    reasonKm: `ស្អាតតាមស្តង់ដារក្រុមហ៊ុន! (type: ${match[1].toLowerCase()})`
  };
}
