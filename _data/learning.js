import fs from 'node:fs';
import {loadScenarios} from '../lib/scenarios.mjs';

// The library groups scenarios into 13 categories; readers filter by 7 broader topics (_data/scenarioTopics.json).
// Every category must belong to exactly one topic, so no scenario is unreachable from a filter.
export default function () {
  const library = loadScenarios();
  const topics = JSON.parse(fs.readFileSync('_data/scenarioTopics.json', 'utf8'));
  const topicOf = {};
  for (const topic of topics) for (const id of topic.categories) {
    if (topicOf[id]) throw new Error(`scenario category ${id} is in two topics (${topicOf[id]} and ${topic.id})`);
    topicOf[id] = topic.id;
  }
  for (const category of library.categories) if (!topicOf[category.id]) throw new Error(`scenario category ${category.id} is in no topic (_data/scenarioTopics.json)`);
  for (const id of Object.keys(topicOf)) if (!library.categories.some(c => c.id === id)) throw new Error(`_data/scenarioTopics.json names unknown category ${id}`);
  const counts = Object.fromEntries(topics.map(t => [t.id, library.entries.filter(e => topicOf[e.category] === t.id).length]));
  return {...library, topics: topics.map(t => ({...t, count: counts[t.id]})), topicOf};
}
