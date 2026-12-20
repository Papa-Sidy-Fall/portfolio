import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Download, MessageCircleMore, RotateCcw, Sparkles, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import profileImage from '../../../assets-papa-sidy-fall.webp';
import { cvUrls } from '../cv';
import { chatSources, starterTopics, topics, type ChatTopic } from './knowledge';
import { routeConversation, type ConversationFollowUp, type ConversationReply } from './conversation';
import { projectDetails } from './projectDetails';
import './chat.css';

type Language = keyof typeof cvUrls;
type Question = { text: string } | { topic: ChatTopic; followUp?: ConversationFollowUp };
type Reply = ConversationReply<ChatTopic>;
type Turn = {
  id: number;
  question: Question;
  reply?: Reply;
};

const followUps = ['stack', 'details', 'contribution', 'links'] as const;

function SourceLinks({ links, language, cvLabel, otherCvLabel }: {
  links: NonNullable<ChatTopic['sources']>;
  language: Language;
  cvLabel: string;
  otherCvLabel: string;
}) {
  return (
    <div className="chat-sources">
      {links.map((source) => {
        if (source === 'cv' || source === 'cvAlternate') {
          const alternate = source === 'cvAlternate';
          const cvLanguage = alternate ? (language === 'en' ? 'fr' : 'en') : language;
          return (
            <a key={source} href={cvUrls[cvLanguage]} hrefLang={cvLanguage} download>
              {alternate ? otherCvLabel : cvLabel} <Download size={13} aria-hidden="true" />
            </a>
          );
        }

        const link = chatSources[source];
        const external = link.href.startsWith('https:');
        return (
          <a key={source} href={link.href} target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}>
            {link[language]} <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

function AssistantReply({ reply, language }: { reply?: Reply; language: Language }) {
  const { t } = useTranslation();

  if (!reply) {
    return (
      <div className="chat-reply chat-typing">
        <span className="chat-typing-dots" aria-hidden="true"><span /><span /><span /></span>
        <p>{t('chat.typing')}</p>
      </div>
    );
  }

  if (reply.kind === 'social') {
    return <div className="chat-reply chat-answer"><p>{t(`chat.social.${reply.message}`)}</p></div>;
  }

  if (reply.kind === 'clarification') {
    return (
      <div className="chat-reply chat-answer">
        <p>{reply.previousTopic
          ? t('chat.contextualFallback', { title: reply.previousTopic[language].title })
          : t('chat.fallback')}</p>
      </div>
    );
  }

  const { topic, followUp } = reply;
  const content = topic[language];
  const links = topic.sources ?? [];
  const detail = followUp && followUp !== 'links' ? projectDetails[topic.id]?.[followUp]?.[language] : undefined;
  const title = detail || followUp === 'links' ? `${content.title} · ${t(`chat.followUpLabels.${followUp}`)}` : content.title;
  const displayLinks = followUp === 'links' && !links.length ? ['email'] as const : links;
  const text = followUp === 'links'
    ? t(links.length ? 'chat.shareLinks' : 'chat.askForLinks')
    : detail ?? content.text;

  return (
    <div className="chat-reply chat-answer">
      {reply.greeting && <p className="chat-answer-greeting">{t('chat.helloPrefix')}</p>}
      {reply.nearby && <p className="chat-nearby">{t('chat.nearby')}</p>}
      <h3>{title}</h3>
      <p>{text}</p>
      <SourceLinks
        links={displayLinks}
        language={language}
        cvLabel={t('nav.download')}
        otherCvLabel={t('chat.otherCv')}
      />
    </div>
  );
}

export default function PortfolioChat() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'fr';
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const widget = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLElement>(null);
  const history = useRef<HTMLDivElement>(null);
  const composer = useRef<HTMLInputElement>(null);
  const nextTurn = useRef(0);
  const responseTimer = useRef<number | null>(null);
  const pending = turns.length > 0 && !turns.at(-1)?.reply;
  const previousReply = [...turns].reverse().find(({ reply }) => reply?.kind === 'topic')?.reply;
  const previousTopic = previousReply?.kind === 'topic' ? previousReply.topic : undefined;
  const contextualDetails = previousTopic && projectDetails[previousTopic.id];

  useEffect(() => () => {
    if (responseTimer.current !== null) window.clearTimeout(responseTimer.current);
  }, []);

  useEffect(() => {
    if (open) dialog.current?.focus();
  }, [open]);

  useEffect(() => {
    const log = history.current;
    const reply = log?.querySelector<HTMLElement>('.chat-turn:last-child .chat-reply');
    if (!open || !log || !reply) return;

    log.scrollTop = reply.offsetHeight > log.clientHeight - 24
      ? reply.offsetTop - 12
      : log.scrollHeight;
  }, [open, turns, language]);

  useEffect(() => {
    const viewport = window.visualViewport;
    const container = widget.current;
    if (!open || !viewport || !container) return;

    function resize() {
      const offset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      container.style.setProperty('--chat-visible-height', `${viewport.height}px`);
      container.style.setProperty('--chat-bottom-offset', `${offset}px`);
      container.toggleAttribute('data-chat-keyboard', window.innerHeight - viewport.height > 140);
    }

    resize();
    viewport.addEventListener('resize', resize);
    viewport.addEventListener('scroll', resize);
    return () => {
      viewport.removeEventListener('resize', resize);
      viewport.removeEventListener('scroll', resize);
      container.style.removeProperty('--chat-visible-height');
      container.style.removeProperty('--chat-bottom-offset');
      container.removeAttribute('data-chat-keyboard');
    };
  }, [open]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  function ask(question: Question) {
    if (responseTimer.current !== null) return;

    const reply: Reply = 'text' in question
      ? routeConversation(question.text, topics, previousTopic)
      : { kind: 'topic', topic: question.topic, nearby: false, followUp: question.followUp };
    const id = nextTurn.current++;
    setTurns((current) => [...current, { id, question }]);

    const delay = 1100 + Math.floor(Math.random() * 650);
    responseTimer.current = window.setTimeout(() => {
      responseTimer.current = null;
      setTurns((current) => current.map((turn) => turn.id === id ? { ...turn, reply } : turn));
    }, delay);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = draft.trim();
    if (!question || responseTimer.current !== null) return;

    ask({ text: question });
    setDraft('');
  }

  function reset() {
    if (responseTimer.current !== null) window.clearTimeout(responseTimer.current);
    responseTimer.current = null;
    setTurns([]);
    setDraft('');
    dialog.current?.focus();
  }

  const suggestions = contextualDetails && previousTopic
    ? followUps.filter((key) => key === 'links' || contextualDetails[key])
      .map((followUp) => ({
        id: followUp,
        label: t(`chat.followUpLabels.${followUp}`),
        question: { topic: previousTopic, followUp },
      }))
    : starterTopics.map((topic) => ({
      id: topic.id,
      label: t(`chat.topics.${topic.id}`),
      question: { topic },
    }));

  return (
    <div className="portfolio-chat" ref={widget}>
      {open && (
        <section
          id="portfolio-chat-panel"
          className="chat-panel"
          role="dialog"
          aria-labelledby="portfolio-chat-title"
          tabIndex={-1}
          ref={dialog}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault();
              close();
            }
          }}
        >
          <header className="chat-header">
            <img className="chat-avatar" src={profileImage} width="42" height="42" alt="" />
            <div className="chat-heading">
              <h2 id="portfolio-chat-title">{t('chat.title')}</h2>
              <p>Papa Sidy Fall</p>
            </div>
            {turns.length > 0 && (
              <button className="chat-icon-button" type="button" aria-label={t('chat.reset')}
                title={t('chat.reset')} onClick={reset}>
                <RotateCcw size={17} aria-hidden="true" />
              </button>
            )}
            <button className="chat-icon-button" type="button" aria-label={t('chat.close')} onClick={close}>
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <div className="chat-history" role="log" aria-label={t('chat.history')} ref={history} tabIndex={0}>
            {turns.length === 0 && (
              <div className="chat-reply chat-intro">
                <Sparkles size={19} aria-hidden="true" />
                <p>{t('chat.introduction')}</p>
              </div>
            )}
            {turns.map(({ id, question, reply }) => (
              <div className="chat-turn" key={id}>
                <p className="chat-question">{'text' in question ? question.text
                  : question.followUp ? t(`chat.followUpQuestions.${question.followUp}`)
                    : question.topic[language].title}</p>
                <AssistantReply key={reply ? 'answered' : 'typing'} reply={reply} language={language} />
              </div>
            ))}
          </div>

          <div className="chat-composer">
            <div className="chat-prompts" role="group" aria-label={t('chat.prompts')}>
              {suggestions.map(({ id, label, question }) => (
                <button key={id} type="button" disabled={pending} onClick={(event) => {
                  if (event.detail === 0) composer.current?.focus();
                  ask(question);
                }}>
                  {label}
                </button>
              ))}
            </div>
            <form className="chat-form" onSubmit={submit}>
              <input
                ref={composer}
                name="question"
                aria-label={t('chat.question')}
                placeholder={t('chat.placeholder')}
                value={draft}
                onChange={(event) => setDraft(event.currentTarget.value)}
                maxLength={300}
                autoComplete="off"
                enterKeyHint="send"
              />
              <button className="chat-send" type="submit" aria-label={t('chat.send')} disabled={pending || !draft.trim()}>
                <ArrowUp size={20} aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>
      )}
      <button
        className="chat-launcher"
        type="button"
        aria-controls={open ? 'portfolio-chat-panel' : undefined}
        aria-expanded={open}
        aria-label={open ? t('chat.close') : t('chat.open')}
        ref={launcher}
        onClick={open ? close : () => setOpen(true)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircleMore size={22} aria-hidden="true" />}
        <span>{t('chat.launcher')}</span>
      </button>
    </div>
  );
}
