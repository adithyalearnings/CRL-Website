import Head from 'next/head';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const email = 'mailto:hello@creativeroilab.com?subject=New%20project';
const studio = 'https://studio.creativeroilab.com';
const scheduler = 'https://crl-scheduler.vercel.app';
const still = 'https://i.vimeocdn.com/video/2179022503-daf180be576544f817c5eb1fec42bab3798276fd4d5a21f05ce5b87f56a4624a-d_960?region=us';
const player = 'https://player.vimeo.com/video/1209432165?autopause=0&autoplay=1&';

const projects = [
  ['Doll Baby', 'Film and character world'],
  ['Myra', 'Character IP and world building'],
  ['Bentodent', 'Product film and campaign system']
];

const formats = [
  { name: 'Reel', ratio: 9 / 16, position: '50% 50%' },
  { name: 'Feed post', ratio: 4 / 5, position: '50% 62%' },
  { name: 'Square', ratio: 1, position: '50% 60%' },
  { name: 'Widescreen', ratio: 16 / 9, position: '50% 53%' }
];

const services = [
  ['Cinematic films', 'Brand films and product stories that feel authored.'],
  ['Campaign worlds', 'One visual universe that stretches across formats and launches.'],
  ['Characters and IP', 'Recurring characters that stay consistent from scene to scene.'],
  ['Previsualization', 'Storyboards, shot logic and camera plans before production begins.'],
  ['AI video systems', 'Repeatable looks and workflows for more than one asset.']
];

const steps = [
  ['Shape', 'Agree on the audience, the hook and the creative territory.'],
  ['Visualize', 'Design the look, the characters and the product’s world.'],
  ['Storyboard', 'Set the frames, camera moves and pacing.'],
  ['Produce', 'Generate, composite, edit and make variations.'],
  ['Systemize', 'Turn the chosen direction into content you can keep extending.']
];

// An example week for the scheduler section. Each reel is a closer shot of the film still, or a line of text for Threads.
const week: [string, { time: string; kind: string; crop?: [zoom: number, origin: string] }[]][] = [
  ['Mon', [{ time: '10:00', kind: 'Trial reel', crop: [1, '50% 50%'] }]],
  ['Tue', [{ time: '19:00', kind: 'Thread' }]],
  ['Wed', [{ time: '11:30', kind: 'Reel', crop: [2.6, '54% 68%'] }, { time: '18:00', kind: 'Thread' }]],
  ['Thu', []],
  ['Fri', [{ time: '19:00', kind: 'Reel', crop: [2.1, '72% 8%'] }]],
  ['Sat', [{ time: '12:00', kind: 'Trial reel', crop: [2.8, '56% 42%'] }]],
  ['Sun', [{ time: '20:00', kind: 'Thread' }]]
];

// Only the platforms the scheduler can really post to. Add LinkedIn once its app exists.
const channels = [
  ['Instagram', 'Reels with trending music, or trial reels shown to people who don’t follow you.'],
  ['YouTube', 'Shorts with a music track mixed in before upload.'],
  ['Threads', 'Text, photos and video.'],
  ['X', 'Text, photos and video, worded separately if you like.'],
  ['Substack', 'The text is ready at the time you picked, for you to paste and publish.']
];

function Week() {
  return (
    <figure className="week">
      <ol>
        {week.map(([day, posts]) => (
          <li key={day}>
            <span>{day}</span>
            {posts.map((post) => (
              <div key={post.time}>
                {post.crop
                  ? <div className="frame"><Image src={still} alt="" fill sizes="(max-width: 800px) 60vw, 34vw" style={{ transform: `scale(${post.crop[0]})`, transformOrigin: post.crop[1] }} /></div>
                  : <div className="lines" aria-hidden="true"><i /><i /><i /></div>}
                <p>{post.kind}<br />{post.time}</p>
              </div>
            ))}
          </li>
        ))}
      </ol>
      <figcaption>An example week</figcaption>
    </figure>
  );
}

function Film() {
  const [mode, setMode] = useState<'still' | 'silent' | 'sound'>('still');

  // The still paints first. The silent film follows once the page has finished loading.
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || connection?.saveData) return;
    const start = () => setMode((now) => (now === 'still' ? 'silent' : now));
    let timer = 0;
    const later = () => { timer = window.setTimeout(start, 1200); };
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener('load', later); };
  }, []);

  return (
    <div className="film">
      <Image src={still} alt="An engraved brass jar on a sunlit wooden table, from CRL’s Ayurveda film" fill priority sizes="(max-width: 800px) 100vw, 50vw" />
      {mode !== 'still' && (
        <iframe
          key={mode}
          src={player + (mode === 'sound' ? 'controls=1' : 'muted=1&loop=1&background=1')}
          title="Ayurveda film by Creative ROI Lab"
          allow="autoplay; fullscreen; picture-in-picture"
          tabIndex={mode === 'sound' ? 0 : -1}
          className={mode}
        />
      )}
      {mode !== 'sound' && <button type="button" className="play" onClick={() => setMode('sound')}>Play with sound</button>}
    </div>
  );
}

function Formats() {
  const [active, setActive] = useState(0);
  const format = formats[active];
  return (
    <section className="formats wrap" aria-labelledby="formats-title">
      <div className="formats-copy">
        <h2 id="formats-title">The film is only one frame of the system.</h2>
        <p>The same scene can become a reel, a feed post or a product visual without starting again.</p>
        <div className="choices" role="group" aria-label="Crop the still">
          {formats.map((item, index) => (
            <button type="button" key={item.name} aria-pressed={index === active} onClick={() => setActive(index)}>
              <i style={{ aspectRatio: item.ratio }} aria-hidden="true" />{item.name}
            </button>
          ))}
        </div>
      </div>
      <div className="stage">
        <div className="crop" style={{ aspectRatio: format.ratio, ['--ratio' as string]: format.ratio }}>
          <Image src={still} alt={`Still from the Ayurveda film, cropped for ${format.name.toLowerCase()}`} fill sizes="(max-width: 800px) 100vw, 55vw" style={{ objectPosition: format.position }} />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>Creative ROI Lab | AI film studio for D2C and FMCG brands</title>
        <meta name="description" content="Creative ROI Lab is an AI film studio. We make cinematic films, campaign worlds, characters and content systems for D2C and FMCG brands." />
        <link rel="canonical" href="https://creativeroilab.com/" />
        <meta property="og:title" content="Creative ROI Lab" />
        <meta property="og:description" content="An AI film studio for D2C and FMCG brands." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://creativeroilab.com/" />
        <meta property="og:image" content={still} />
        <meta name="theme-color" content="#1b130d" />
      </Head>

      <a className="skip" href="#work">Skip to work</a>

      <main>
        <section className="opening" id="top">
          <header>
            <a href="#top" className="brand" aria-label="Creative ROI Lab, home">CRL</a>
            <nav aria-label="Main">
              <a href="#work">Work</a>
              <a href="#services">Services</a>
              <a href="#video-editing">Video editing</a>
              <a href="#scheduling">Scheduling</a>
              <a href="#contact">Contact</a>
            </nav>
          </header>
          <div className="offer">
            <h1>We build cinematic worlds.</h1>
            <p>Creative ROI Lab is an AI film studio for D2C and FMCG brands.</p>
            <a className="button" href={email}>Start a project</a>
          </div>
          <Film />
        </section>

        <section className="work wrap" id="work">
          <h2>Three worlds, three different jobs</h2>
          <ul>
            {projects.map(([name, type]) => <li key={name}><h3>{name}</h3><p>{type}</p></li>)}
          </ul>
        </section>

        <section className="view">
          <p className="wrap">AI makes production faster. The real advantage is building a world worth producing.</p>
        </section>

        <Formats />

        <section className="services wrap" id="services">
          <h2>What we make</h2>
          <dl>
            {services.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
        </section>

        <section className="process" id="process">
          <div className="wrap">
            <h2>From idea to repeatable world</h2>
            <ol>
              {steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="fit wrap">
          <h2>Bring us in where you need us</h2>
          <p>We work with brands, agencies and production teams. CRL can be your creative studio, your AI production layer or the visual development partner inside your team.</p>
        </section>

        <section className="editing" id="video-editing">
          <div className="wrap">
            <h2>Turn one long video into captioned shorts</h2>
            <div>
              <p>Upload a talking video. Claude suggests the strongest moments, you choose the cut, and the studio exports vertical clips with captions.</p>
              <a className="button" href={studio}>Open Studio</a>
              <p className="limit">For invited clients. Sign in with the email we invited.</p>
            </div>
          </div>
        </section>

        <section className="scheduling" id="scheduling">
          <div className="wrap">
            <h2>Plan the whole week in one calendar</h2>
            <div>
              <p>Add the video, the caption and the music, then pick a time. The scheduler publishes to every account you choose and shows how each post did.</p>
              <a className="button" href={scheduler}>Open Scheduler</a>
              <p className="limit">For the CRL team. Sign in with the team password.</p>
            </div>
            <Week />
          </div>
        </section>

        <section className="channels" id="channels">
          <div className="wrap">
            <h2>Write it once, fit it to each channel</h2>
            <dl>
              {channels.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="contact wrap" id="contact">
          <h2>Tell us what you want to make.</h2>
          <a href={email}>hello@creativeroilab.com</a>
        </section>
      </main>

      <footer className="wrap"><span>© 2026 Creative ROI Lab</span><a href="#top">Back to top</a></footer>
    </>
  );
}
