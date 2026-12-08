// Create the empty migration with `supabase migration new` first, then pass its
// path here. Register metadata only; retain older revisions for historical rooms.
import {readFileSync, writeFileSync} from 'node:fs';
import {resolve, relative} from 'node:path';
import {BASE_PRACTICE, CONTENT_REVISION} from '../src/data/index.js';
import {MASTERY_EXERCISES} from '../src/data/masteryExercises.js';

const target = process.argv.slice(2).find(arg => !arg.startsWith('--'));
if (!target) throw new Error('Pass an existing empty migration path, optionally with --check.');
const path = resolve(target), location = relative(resolve('supabase/migrations'), path);
if (location.startsWith('..') || !location.endsWith('.sql')) throw new Error('Use a SQL file inside supabase/migrations.');
const current = readFileSync(path, 'utf8'); // Require a CLI-created file.
const quote = value => "'" + value.replaceAll("'", "''") + "'";
const json = value => quote(JSON.stringify(value)) + '::jsonb';
const focused = [];
for (const [skillId, skill] of Object.entries(BASE_PRACTICE)) {
  for (const [caseId, item] of Object.entries(skill.cases)) {
    const levels = [...new Set(item.statements.map(row => row.difficultyTier))];
    for (const level of levels) {
      const entries = item.statements.filter(row => row.difficultyTier === level)
        .map(({id, criteriaTags}) => ({id, criteriaTags}));
      focused.push('(' + [skillId, caseId, level, CONTENT_REVISION].map(quote).join(',') + ',' + json(entries) + ')');
    }
  }
}
const mastery = MASTERY_EXERCISES.map(exercise => '(' +
  [exercise.id, exercise.revision, exercise.caseId, exercise.difficulty].map(quote).join(',') + ',' +
  json(exercise.scenes.map(({id, skillId, criteriaTags}) => ({id, skillId, criteriaTags}))) + ')');
const sql = `-- Generated curriculum metadata for ${CONTENT_REVISION}.
-- Additive: no prior catalog revision, rating, room, policy, or function is changed.
-- Regenerate using: node scripts/build-curriculum-catalog.mjs ${target}
insert into dp_private.focused_level_catalog(skill_id,case_id,difficulty,revision,entries) values
${focused.join(',\n')}
on conflict (skill_id,case_id,difficulty,revision) do nothing;

insert into dp_private.exercise_catalog(exercise_id,revision,case_id,difficulty,scenes) values
${mastery.join(',\n')}
on conflict (exercise_id,revision) do nothing;
`;
if (process.argv.includes('--check')) {
  if (sql !== current) throw new Error('Curriculum catalog migration is stale. Regenerate it from the authored sources.');
} else {
  if (current.trim() && !current.startsWith(`-- Generated curriculum metadata for ${CONTENT_REVISION}.`)) {
    throw new Error('Refusing to overwrite another migration or an earlier curriculum revision.');
  }
  writeFileSync(path, sql);
}
console.log(`Curriculum catalog: ${focused.length} focused banks, ${mastery.length} mastery paths (${CONTENT_REVISION}).`);
