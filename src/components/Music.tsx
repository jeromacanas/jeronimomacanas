import React from 'react';
import { useLang } from '@/i18n';

const Music = () => {
  const { t } = useLang();
  return (
    <section id="music" className="music" aria-labelledby="music-title">
      <div className="wrap music__grid">
        <div className="music__text">
          <h2 id="music-title" className="display music__title">{t.music.title}</h2>
          <p className="music__body">{t.music.body}</p>
        </div>
        <div className="music__player">
          <iframe
            src="https://www.reverbnation.com/widget_code/html_widget/Album_28198?widget_id=55&pwc[included_songs]=1&context_type=album"
            title={t.music.player}
            loading="lazy"
            width="100%"
            height="520"
            scrolling="no"
            frameBorder="0"
          />
        </div>
      </div>
    </section>
  );
};

export default Music;
