import { matchQuestion, type SearchEntry } from './matcher.ts';

export type SocialIntent =
  | 'greeting'
  | 'eveningGreeting'
  | 'wellbeing'
  | 'thanks'
  | 'goodbye'
  | 'identity'
  | 'help'
  | 'compliment'
  | 'acknowledgment'
  | 'joke'
  | 'capabilities';

export type ConversationFollowUp = 'stack' | 'links' | 'details' | 'contribution';

export type ConversationReply<Entry extends SearchEntry> =
  | { kind: 'social'; message: SocialIntent }
  | { kind: 'topic'; topic: Entry; nearby: boolean; followUp?: ConversationFollowUp; greeting?: boolean }
  | { kind: 'clarification'; previousTopic?: Entry };

const greetingOpening = /^(?:bonsoir|bonjour|salut(?:ations)?|coucou|slt|bjr|sal[ae]m(?:\s+m?al[ae][iy]?k(?:ou|u|o)m)?|as[ -]?salamu\s+al[ae][iy]?k(?:ou|u|o)m|hello|hey|hi|good\s+(?:morning|afternoon|evening)|👋[🏻🏼🏽🏾🏿]?)(?=$|[^\p{L}\p{N}])[\s,.!?…:;-]*/iu;

const socialPhrases: readonly [SocialIntent, RegExp][] = [
  ['wellbeing', /^(?:ca va(?: bien)?|est ce que ca va|comment (?:ca va|vas tu|allez vous|tu vas|vous allez)|tu vas bien|vous allez bien|ca roule|bien ou quoi|nanga def|how (?:are you(?: doing)?|is it going|s it going)|what s up|how have you been)(?: aujourd hui| today| toi| and you| et toi| et vous)?$/],
  ['thanks', /^(?:merci(?: beaucoup| bien| infiniment)?(?: pour (?:l aide|ton aide|votre aide|ta reponse|votre reponse|les infos|tout|ces informations))?|thanks(?: a lot| so much| for (?:the info|your help|the help|that))?|thank you(?: very much| so much)?|much appreciated|gracias)$/],
  ['goodbye', /^(?:merci et )?(?:au revoir|a (?:bientot|plus|la prochaine|tout a l heure)|bonne (?:journee|soiree|nuit)|(?:good)?bye(?: bye)?|see you(?: later| soon)?|take care|have a (?:good|nice) (?:day|evening))(?: et merci)?$/],
  ['identity', /^(?:qui (?:es tu|etes vous)|tu es qui|vous etes qui|t es qui|quel est ton nom|comment t appelles tu|tu t appelles comment|(?:tu es|es tu|etes vous|vous etes) (?:une ia|un chatbot|un robot|une intelligence artificielle)|who are you(?: exactly)?|what are you|what s your name|tell me about yourself|are you (?:an ai|a chatbot|a robot|chatgpt))$/],
  ['help', /^(?:aide(?:z)? moi|je suis recruteur|je suis une recruteuse|comment (?:ca marche ici|ca fonctionne ici)|que peux tu faire|que pouvez vous faire|qu est ce que tu peux faire|que puis je (?:te demander|vous demander)|(?:est ce que )?(?:tu peux|peux tu|pouvez vous) m aider|help(?: me)?|(?:can|could) you help(?: me)?|what can you (?:do|help (?:me )?with|answer)|what can i ask(?: you)?|how can you help(?: me)?)$/],
  ['compliment', /^(?:(?:c est )?(?:super|excellent|genial|incroyable|impressionnant|bravo|bien joue)|(?:tu es|vous etes) (?:super|genial|geniale|impressionnant|impressionnante)|great(?: job| work)?|nice(?: job| work)?|well done|amazing|impressive|you (?:are|re) (?:great|awesome|helpful))$/],
  ['acknowledgment', /^(?:ok(?:ay)?|oui|non|d accord|entendu|compris|ca marche|parfait|tres bien|je vais (?:bien|tres bien)(?: merci)?|moi aussi|noted|yes|no|sure|all right|alright|got it|understood|sounds good|i (?:am|m) (?:good|fine|doing well)(?: thanks)?)$/],
  ['joke', /^(?:(?:peux tu |tu peux |pouvez vous )?raconte(?:r|z)?(?: moi| nous)? une blague|raconte une petite blague|une blague|fais moi rire|(?:(?:can|could) you )?tell (?:me|us) a joke|(?:make me laugh|a joke))(?: s il te plait| s il vous plait| please)?$/],
  ['capabilities', /^(?:(?:tu (?:peux|sais) |peux tu |pouvez vous )?(?:(?:parler|repondre|ecrire) en|parler) (?:francais|anglais)|(?:tu parles|vous parlez|parles tu|parlez vous) (?:francais|anglais)|(?:can|could|do) you (?:speak|understand|answer(?: me)? in|reply in|respond in|write in) (?:french|english))(?: s il te plait| s il vous plait| please)?$/],
];

const followUpPhrases: readonly [ConversationFollowUp, RegExp][] = [
  ['stack', /^(?:(?:les |niveau |cote )?(?:techno(?:logie)?s?|stack|outils|tech stack)|(?:quelle?s?|lesquelle?s?) (?:techno(?:logie)?s?|stack|outils)(?: (?:exactement|utilisees?|employes?|a t il utilise(?:es)?))?|(?:quels? outils)|quelle est (?:la|sa) stack|(?:what|which) (?:technologies|tools|tech|tech stack|stack)(?: (?:exactly|did he use|does it use|were used))?|what s (?:the|its) (?:tech )?stack)$/],
  ['links', /^(?:(?:le |les |un |son )?liens?(?: vers (?:le site|le code|la demo|le projet))?|(?:montre moi|je peux voir) (?:le site|le code|la demo)|ou (?:puis je voir|voir|trouver) (?:le|son) (?:site|code|depot|lien|projet)|(?:donne moi|peux tu me donner) (?:le lien|les liens)|(?:the |a )?(?:links?|demo|source code|repo|repository)|(?:can i|let me) see (?:the|his|its) (?:site|code|demo|repo|repository)|where can i (?:see|find) (?:the|his|its) (?:site|code|demo|repo|repository|project))$/],
  ['details', /^(?:(?:tu peux|peux tu|pouvez vous) (?:preciser|en dire plus|m en dire plus|developper)|(?:dis m en|dites m en|parle m en) plus|(?:en savoir plus|plus de details|precise|developpe)|(?:quelles sont les )?fonctionnalites(?: principales)?|comment (?:ca marche|ca fonctionne|il fonctionne)|(?:(?:can|could) you )?(?:tell me more(?: about (?:it|that))?|elaborate|give me more details)|more details|what are the (?:main )?features|how does (?:it|that) work)$/],
  ['contribution', /^(?:(?:quel etait|quel a ete|quel est) son role|sa contribution|il a fait quoi(?: exactement| concretement)?|qu a t il fait(?: exactement| concretement)?|qu a t il realise(?: exactement| concretement)?|qu est ce qu il a fait(?: exactement| concretement)?|his (?:role|contribution)|what (?:was|is) his (?:role|contribution)|what (?:exactly )?did he (?:do|build|contribute)(?: exactly| specifically)?)$/],
];

function normalizePhrase(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function followUpFor(phrase: string): ConversationFollowUp | undefined {
  const concise = phrase
    .replace(/^(?:et|and|also)\s+/, '')
    .replace(/\s+(?:s il te plait|s il vous plait|svp|please)$/, '')
    .replace(/\s+(?:(?:sur|pour|dans) (?:ce projet|celui ci)|(?:on|for|in) (?:this project|that project|it)|la dessus)$/, '');

  return followUpPhrases.find(([, pattern]) => pattern.test(concise))?.[0];
}

export function routeConversation<Entry extends SearchEntry>(
  question: string,
  topics: readonly Entry[],
  previousTopic?: Entry,
): ConversationReply<Entry> {
  const input = question.trim().slice(0, 600);
  const greeting = greetingOpening.test(input);
  const remainder = input.replace(greetingOpening, '');
  const normalized = normalizePhrase(remainder);

  if (greeting && /^(?:|a toi|a vous|a tous|tout le monde|there|everyone|assistant|papa(?: sidy fall)?)$/.test(normalized)) {
    const evening = /^(?:bonsoir|good evening)\b/i.test(input);
    return { kind: 'social', message: evening ? 'eveningGreeting' : 'greeting' };
  }

  const socialPhrase = greeting ? normalized.replace(/^(?:papa(?: sidy fall)?|assistant)\s+/, '') : normalized;
  const phrase = socialPhrase.replace(/^(?:est ce que|et)\s+/, '');
  const socialIntent = socialPhrases.find(([, pattern]) => pattern.test(phrase))?.[0];
  if (socialIntent) return { kind: 'social', message: socialIntent };

  const followUp = previousTopic && followUpFor(phrase);
  if (previousTopic && followUp) return { kind: 'topic', topic: previousTopic, nearby: false, followUp, greeting };

  const match = matchQuestion(remainder, topics);
  if (match) return { kind: 'topic', topic: match.entry, nearby: match.confidence === 'related', greeting };

  return { kind: 'clarification', previousTopic };
}
