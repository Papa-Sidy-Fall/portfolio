import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Download, MessageCircleMore, RotateCcw, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import profileImage from '../../../assets-papa-sidy-fall.webp';
import { cvUrls } from '../cv';
import { chatSources, starterTopics, topics, type ChatTopic } from './knowledge';
import { matchQuestion } from './matcher';
import './chat.css';

type Language = keyof typeof cvUrls;
type Question = { text: string } | { topic: ChatTopic };
type Turn = {
  id: number;
  question: Question;
  answer?: ChatTopic;
  nearby?: boolean;
};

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
  const nextTurn = useRef(0);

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
    const match = 'text' in question ? matchQuestion(question.text, topics) : undefined;
    const answer = 'topic' in question ? question.topic : match?.entry;
    const id = nextTurn.current++;
    setTurns((current) => [...current, { id, question, answer, nearby: match?.confidence === 'related' }]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = draft.trim();
    if (!question) return;

    ask({ text: question });
    setDraft('');
  }

  function reset() {
    setTurns([]);
    setDraft('');
    dialog.current?.focus();
  }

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
            <div className="chat-reply chat-intro">
              <MessageCircleMore size={18} aria-hidden="true" />
              <p>{t('chat.introduction')}</p>
            </div>
            {turns.map(({ id, question, answer, nearby }) => (
              <div className="chat-turn" key={id}>
                <p className="chat-question">{'text' in question ? question.text : question.topic[language].title}</p>
                <div className="chat-reply">
                  {nearby && <p className="chat-nearby">{t('chat.nearby')}</p>}
                  <h3>{answer?.[language].title ?? t('chat.fallbackTitle')}</h3>
                  <p>{answer?.[language].text ?? t('chat.fallback')}</p>
                  <SourceLinks
                    links={answer ? answer.sources ?? [] : ['email']}
                    language={language}
                    cvLabel={t('nav.download')}
                    otherCvLabel={t('chat.otherCv')}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="chat-composer">
            <div className="chat-prompts" role="group" aria-label={t('chat.prompts')}>
              {starterTopics.map((topic) => (
                <button key={topic.id} type="button" onClick={() => ask({ topic })}>
                  {t(`chat.topics.${topic.id}`)}
                </button>
              ))}
            </div>
            <form className="chat-form" onSubmit={submit}>
              <input
                name="question"
                aria-label={t('chat.question')}
                placeholder={t('chat.placeholder')}
                value={draft}
                onChange={(event) => setDraft(event.currentTarget.value)}
                maxLength={300}
                autoComplete="off"
                enterKeyHint="send"
              />
              <button className="chat-send" type="submit" aria-label={t('chat.send')} disabled={!draft.trim()}>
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
