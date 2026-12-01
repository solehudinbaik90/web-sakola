import { getSite } from '../../services/dataService';

/** Ikon sosial media (header & footer). */
export default function SocialLinks({ className = '' }) {
  const { social } = getSite();
  return (
    <div className={`socmed flexcon gap-5 align-center ${className}`.trim()}>
      {social.map((s) => (
        <a key={s.title} href={s.href} target="_blank" rel="noopener noreferrer" title={s.title} className={s.threads ? '_threads' : undefined}>
          {s.threads ? (
            <img loading="lazy" style={{ filter: 'invert(1)' }} width="25" height="25" src="/img/threads.svg" alt="Threads" />
          ) : (
            <i className={s.icon} />
          )}
        </a>
      ))}
    </div>
  );
}
