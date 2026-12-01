import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { useLang } from '@/i18n';

const ARTIST_URL = 'https://legacy.reverbnation.com/sunob';
const APPLE_URL = 'https://itunes.apple.com/es/album/sexy-prelude/id646215140';
const VIDEO_ID = 'g3lGbSa3wpQ';

const tracks = [
  { name: 'Love is Real', time: '3:46', url: `${ARTIST_URL}/song/26032263-love-is-real` },
  { name: 'Besos Encadenados', time: '4:18', url: `${ARTIST_URL}/song/23678854-besos-encadenados` },
  { name: 'Sexy Prelude', time: '2:58', url: `${ARTIST_URL}/song/17038140-sexy-prelude` },
  { name: 'Still Bad', time: '3:55', url: `${ARTIST_URL}/song/17038166-still-bad` },
  { name: 'When You See the World', time: '4:57', url: `${ARTIST_URL}/song/17038181-when-you-see-the-world` },
];

const Music = () => {
  const { t } = useLang();
  const [playing, setPlaying] = useState(false);

  return (
    <section id="music" className="music" aria-labelledby="music-title">
      <div className="wrap music__grid">
        <div className="music__text">
          <h2 id="music-title" className="display music__title">{t.music.title}</h2>
          <p className="music__body">{t.music.body}</p>
          <div className="music__actions">
            <a href={ARTIST_URL} target="_blank" rel="noopener noreferrer" className="btn btn--solid">
              {t.music.listen}
            </a>
            <a href={APPLE_URL} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              {t.music.apple}
            </a>
          </div>
        </div>

        <div className="music__media">
          <div className="video">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
                title={t.music.video}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button type="button" className="video__poster" onClick={() => setPlaying(true)} aria-label={`${t.music.play}: ${t.music.video}`}>
                <img src={`https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`} 
                  alt=""
                  loading="lazy"
                  width={480}
                  height={360}
                  onError={(e) => {
                    e.currentTarget.style.visibility = 'hidden';
                  }}
                />
                <span className="video__play" aria-hidden="true">
                  <Play size={22} fill="currentColor" strokeWidth={0} />
                </span>
                <span className="video__caption">{t.music.video}</span>
              </button>
            )}
          </div>

          <h3 className="tracks__k">{t.music.tracksK}</h3>
          <ol className="tracks">
            {tracks.map((tr, i) => (
              <li key={tr.name}>
                <a href={tr.url} target="_blank" rel="noopener noreferrer" className="tracks__row">
                  <span className="tracks__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="tracks__name">{tr.name}</span>
                  <span className="tracks__time">{tr.time}</span>
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" className="tracks__icon" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Music;
