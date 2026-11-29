import { useState } from 'react'

const accounts = {
  Noro: [
    'I met Solomon on 7 January 2023. I’d gone out to see a friend, and one of Solomon’s friends was already there with us. When Solomon arrived to see him, I noticed him straight away. At the time, though, I thought little of it. Before we left, he made sure to ask for my number, and we kept talking after that. Somewhere along the way, I fell in love with him.',
    'Looking back, I thank God for how far He has brought us. I went out that evening to see a friend and ended up meeting the man I would marry.',
  ],
  Solomon: [
    'I met Noro on the evening of 7 January 2023. I’d gone out to meet my friends, and she was there with a friend of hers. The moment I walked in, I saw her and couldn’t take my eyes off her. So I walked over and started a conversation. Before we left, I asked for her number. Thank God she gave it to me!',
    'We’ve been talking ever since. When I think back to that evening, I’m grateful I walked over to say hello. That one conversation was the start of a beautiful journey, and now we’re getting married.',
  ],
}

export function HowWeMet() {
  const [speaker, setSpeaker] = useState<keyof typeof accounts>('Noro')
  return <article className="meeting" aria-labelledby="meeting-title">
    <div>
      <time className="kicker" dateTime="2023-01-07">7 January 2023</time>
      <h3 id="meeting-title">How we <i>met.</i></h3>
      <div className="story-voices" role="group" aria-label="Choose whose story to read">
        {(['Noro', 'Solomon'] as const).map(name =>
          <button key={name} type="button" aria-pressed={speaker === name} aria-controls="meeting-account" onClick={() => setSpeaker(name)}>{name}’s story</button>
        )}
      </div>
    </div>
    <div key={speaker} id="meeting-account" className="meeting-letter" aria-label={speaker + '’s story'} role="region">
      {accounts[speaker].map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <span className="story-signature">{speaker}</span>
    </div>
  </article>
}
