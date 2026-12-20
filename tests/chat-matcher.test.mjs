import assert from 'node:assert/strict';
import test from 'node:test';
import { matchQuestion } from '../src/pages/home/chat/matcher.ts';

const entries = [
  {
    id: 'greeting',
    keywords: ['bonjour', 'hello'],
  },
  {
    id: 'profile',
    keywords: ['parcours', 'background'],
    examples: ['Who is Papa Sidy Fall?', 'Présente Papa Sidy Fall'],
  },
  {
    id: 'gainde',
    keywords: ['Gaindé Sportif', 'maillots', 'jersey', 'flocage'],
    examples: ['Comment personnaliser un maillot ?', 'How do jersey orders work?'],
  },
  {
    id: 'logistics',
    keywords: ['I-LOGISTICS', 'devis', 'freight', 'customs clearance'],
    examples: ['Est-ce que je peux faire une demande de devis ?', 'How does the bilingual website work?'],
  },
  {
    id: 'stack',
    keywords: ['stack', 'Node.js', 'Next.js', 'JavaScript', 'TypeScript', 'PostgreSQL', 'C++', '.NET', 'API'],
    examples: ['Quelles technologies utilises-tu ?', 'What languages does he code in?'],
  },
  {
    id: 'skills',
    keywords: ['qualités professionnelles', 'soft skills'],
    examples: ['How does he work with a team?', 'Est-ce qu’il peut communiquer dans une équipe ?'],
  },
];

test('finds normalized example queries in either language', () => {
  for (const question of ['WHO IS PAPA SIDY FALL?', 'Presente Papa Sidy Fall']) {
    assert.deepEqual(matchQuestion(question, entries), { entry: entries[1], confidence: 'exact' });
  }
});

test('prefers a distinctive project phrase to generic stack terms', () => {
  assert.deepEqual(matchQuestion('Le stack technologique de GAINDÉ SPORTIF ?', entries), {
    entry: entries[2],
    confidence: 'exact',
  });
  assert.equal(matchQuestion('Can you explain customs clearance?', entries)?.entry.id, 'logistics');
});

test('preserves technical aliases and punctuation', () => {
  for (const question of ['node js', 'NodeJS', 'next js', 'TS', 'PgSQL', 'C++', '.NET', 'APIs']) {
    assert.equal(matchQuestion(question, entries)?.entry.id, 'stack');
  }
  assert.equal(matchQuestion('I Logistics', entries)?.entry.id, 'logistics');
});

test('retrieves the closest valid answer after a typo or partial example match', () => {
  for (const question of ['gaidne', 'jerseys', 'Gande', 'Equipe qui communique']) {
    assert.ok(matchQuestion(question, entries), question);
  }
  assert.deepEqual(matchQuestion('gaidne', entries), { entry: entries[2], confidence: 'related' });
  assert.deepEqual(matchQuestion('Il doit travailler en équipe et bien communiquer', entries), {
    entry: entries[5],
    confidence: 'related',
  });
});

test('reports an ambiguous result as related', () => {
  const shared = [{ id: 'a', keywords: ['mobile'] }, { id: 'b', keywords: ['mobile'] }];
  assert.equal(matchQuestion('A-t-il travaillé pour le mobile ?', shared)?.confidence, 'related');
});

test('keeps a greeting from masking the question after it', () => {
  assert.equal(matchQuestion('Bonjour !', entries)?.entry.id, 'greeting');
  assert.equal(matchQuestion('Bonjour, as-tu travaillé sur des maillots ?', entries)?.entry.id, 'gainde');
});

test('matches meaningful phrases with polite fillers between their words', () => {
  const localizedCv = { id: 'cv', keywords: ['CV', 'CV in English'] };
  const languages = { id: 'languages', keywords: ['english', 'language'] };
  assert.equal(matchQuestion('Link to CV please in English', [languages, localizedCv])?.entry.id, 'cv');
});

test('does not invent an answer for blank or unrelated questions', () => {
  for (const question of ['', '    ??', 'Quelle est la météo demain ?', 'What will the weather be next week?', 'Your favourite sports team?', 'Papa Sidy']) {
    assert.equal(matchQuestion(question, entries), undefined, question);
  }
  assert.equal(matchQuestion('I-LOGISTICS', []), undefined);
});
