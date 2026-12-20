import assert from 'node:assert/strict';
import test from 'node:test';
import { routeConversation } from '../src/pages/home/chat/conversation.ts';

const gainde = {
  id: 'gainde',
  keywords: ['gaindé sportif', 'maillots', 'flocage'],
  examples: ['Quel projet de personnalisation de maillots a-t-il fait ?'],
};
const mobile = {
  id: 'mobile',
  keywords: ['flutter', 'dart', 'mobile', 'android', 'ios'],
  examples: ['Sait-il développer avec Flutter ?', 'Can he build Android and iOS apps?'],
};
const languages = {
  id: 'languages',
  keywords: ['langue', 'français', 'anglais', 'language', 'english', 'french'],
  examples: ['Does he speak English?'],
};
const skills = {
  id: 'skills',
  keywords: ['technologies', 'stack', 'skills'],
  examples: ['Quelles sont ses compétences techniques ?'],
};
const topics = [gainde, mobile, languages, skills];

test('recognizes greetings in either language and tolerates common punctuation', () => {
  for (const greeting of ['Bonjour !', 'SALUT, Papa Sidy Fall 😊', 'Hey there!', 'Salam aleykoum', '👋🏾', 'Bjr']) {
    assert.deepEqual(routeConversation(greeting, topics), { kind: 'social', message: 'greeting' });
  }
  assert.deepEqual(routeConversation('Good evening', topics), { kind: 'social', message: 'eveningGreeting' });
});

test('answers everyday conversation without inventing facts about the person', () => {
  const examples = {
    'Bonjour, comment ça va ?': 'wellbeing',
    'Bonjour Papa, comment ça va ?': 'wellbeing',
    'How are you doing today?': 'wellbeing',
    'Nanga def ?': 'wellbeing',
    'Merci pour votre réponse.': 'thanks',
    'Thank you very much!': 'thanks',
    'À bientôt.': 'goodbye',
    'See you later!': 'goodbye',
    'Bravo !': 'compliment',
    'You’re awesome.': 'compliment',
    'D’accord.': 'acknowledgment',
    'Sounds good.': 'acknowledgment',
    'Je vais bien, merci.': 'acknowledgment',
  };

  for (const [question, message] of Object.entries(examples)) {
    assert.deepEqual(routeConversation(question, topics), { kind: 'social', message });
  }
});

test('recognizes requests about the assistant itself', () => {
  const examples = {
    'Qui es-tu ?': 'identity',
    'Are you an AI?': 'identity',
    'Tell me about yourself': 'identity',
    'Que puis-je te demander ?': 'help',
    'Can you help me?': 'help',
    'Raconte-moi une blague, s’il te plaît.': 'joke',
    'Could you tell me a joke?': 'joke',
    'Est-ce que tu parles anglais ?': 'capabilities',
    'Can you answer in French?': 'capabilities',
  };

  for (const [question, message] of Object.entries(examples)) {
    assert.deepEqual(routeConversation(question, topics), { kind: 'social', message }, question);
  }
  assert.equal(routeConversation('Does he speak English?', topics).topic, languages);
});

test('answers the subject in a greeting plus a substantive question', () => {
  const reply = routeConversation('Bonjour, parlez-moi de Flutter.', topics);
  assert.equal(reply.kind, 'topic');
  assert.equal(reply.topic, mobile);
  assert.equal(reply.greeting, true);
  assert.equal(routeConversation('Merci, est-ce qu’il connaît Flutter ?', topics).topic, mobile);
});

test('keeps short follow-ups on the last project', () => {
  const examples = {
    'Et quelle techno ?': 'stack',
    'Et les technologies ?': 'stack',
    'What stack did he use for this project?': 'stack',
    'Je peux voir le code ?': 'links',
    'Et les liens ?': 'links',
    'Can I see the repo?': 'links',
    'Peux-tu m’en dire plus ?': 'details',
    'Quelles sont les fonctionnalités principales ?': 'details',
    'How does it work?': 'details',
    'Qu’a-t-il fait concrètement ?': 'contribution',
    'What was his role?': 'contribution',
  };

  for (const [question, followUp] of Object.entries(examples)) {
    assert.deepEqual(routeConversation(question, topics, gainde), {
      kind: 'topic', topic: gainde, nearby: false, followUp, greeting: false,
    }, question);
  }
});

test('allows explicit topic changes and scopes vague follow-ups', () => {
  assert.equal(routeConversation('Et quelle techno utilise-t-il avec Flutter ?', topics, gainde).topic, mobile);
  assert.equal(routeConversation('Quelles technologies ?', topics).topic, skills);
  assert.deepEqual(routeConversation('Can I see the repo?', topics), { kind: 'clarification', previousTopic: undefined });
  assert.deepEqual(routeConversation('What is his private home address?', topics, gainde), {
    kind: 'clarification', previousTopic: gainde,
  });
  assert.deepEqual(routeConversation('Quelle météo demain ?', topics, gainde), { kind: 'clarification', previousTopic: gainde });
});

test('exposes approximate answers without suggesting invented coverage', () => {
  const approximate = routeConversation('Gande Sportif', topics);
  assert.equal(approximate.kind, 'topic');
  assert.equal(approximate.topic, gainde);
  assert.equal(approximate.nearby, true);
  assert.equal(routeConversation('   ', topics).kind, 'clarification');
});
