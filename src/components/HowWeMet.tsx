import { useState } from 'react'

const accounts = {
  Noro: [
    "If you’d asked me what I was doing that evening, I’d have said, “I’m just going to meet a friend.” It was 7 January 2023. I was already there with my friend when Solomon came by to see his friend. That’s how we met.",
    "Before we left, he asked for my number, and I gave it to him. I didn’t think much of it then. We just kept talking, and little by little, we got to know each other. Now, when people ask how we met, I smile because it really was that simple. I thank God for how far He’s brought us since then.",
  ],
  Solomon: [
    "How did I meet Noro? I remember the evening well. It was 7 January 2023, and a few of us had gone out to meet a friend. Noro was there with a friend of hers.",
    "I liked her straight away, so I made sure to take the seat next to her. We got talking, and I knew I wanted to see her again. While we were still sitting together, I asked for her number. We kept in touch after that, and little by little, we got to know each other.",
    "I’m glad I asked, and I thank God for how far He’s brought us.",
  ],
}

export function HowWeMet() {
  const [speaker, setSpeaker] = useState<keyof typeof accounts>('Noro')
  return <article className="meeting" aria-labelledby="meeting-title">
    <div>
      <time className="kicker" dateTime="2023-01-07">7 January 2023</time>
      <h3 id="meeting-title">How we <i>met.</i></h3>
      <p className="story-hint" id="story-hint">Choose a name below to read our two sides of the story.</p>
      <div aria-describedby="story-hint" className="story-voices" role="group" aria-label="Choose whose story to read">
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
