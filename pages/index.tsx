import Head from 'next/head';
import Image from 'next/image';
import { CSSProperties, useEffect, useRef, useState } from 'react';

const email = 'mailto:hello@creativeroilab.com?subject=New%20project';
const studio = 'https://studio.creativeroilab.com';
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

// Layers inside the element read --x and --y (-1 to 1) and move by their own depth.
function usePointerDepth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0, x = 0, y = 0, toX = 0, toY = 0;
    const step = () => {
      x += (toX - x) * 0.09;
      y += (toY - y) * 0.09;
      node.style.setProperty('--x', x.toFixed(3));
      node.style.setProperty('--y', y.toFixed(3));
      frame = Math.abs(toX - x) + Math.abs(toY - y) > 0.004 ? requestAnimationFrame(step) : 0;
    };
    const aim = (nextX: number, nextY: number) => { toX = nextX; toY = nextY; if (!frame) frame = requestAnimationFrame(step); };
    const move = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      aim(((event.clientX - box.left) / box.width) * 2 - 1, ((event.clientY - box.top) / box.height) * 2 - 1);
    };
    const leave = () => aim(0, 0);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(frame); node.removeEventListener('pointermove', move); node.removeEventListener('pointerleave', leave); };
  }, []);
  return ref;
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
    <div className={'slab' + (mode === 'sound' ? ' facing' : '')}>
      <span className="cast" aria-hidden="true" />
      <span className="side" aria-hidden="true" />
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
    </div>
  );
}

function Formats() {
  const [active, setActive] = useState(0);
  const depth = usePointerDepth<HTMLDivElement>();
  return (
    <section className="formats wrap" aria-labelledby="formats-title">
      <div className="formats-copy">
        <h2 id="formats-title">The film is only one frame of the system.</h2>
        <p>The same scene can become a reel, a feed post or a product visual without starting again.</p>
        <div className="choices" role="group" aria-label="Bring a format forward">
          {formats.map((item, index) => (
            <button type="button" key={item.name} aria-pressed={index === active} onClick={() => setActive(index)}>
              <i style={{ aspectRatio: item.ratio }} aria-hidden="true" />{item.name}
            </button>
          ))}
        </div>
      </div>
      <div className="stage" ref={depth}>
        <div className="deck">
          {formats.map((item, index) => {
            const place = (index - active + formats.length) % formats.length;
            return (
              <div key={item.name} className="crop" data-place={place} aria-hidden={place !== 0} style={{ '--ratio': item.ratio } as CSSProperties}>
                <Image src={still} alt={`Still from the Ayurveda film, cropped for ${item.name.toLowerCase()}`} fill sizes="(max-width: 800px) 90vw, 45vw" style={{ objectPosition: item.position }} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// A picture of what the studio does: one long strip, with the chosen moment lifted out of it.
function Cut() {
  const depth = usePointerDepth<HTMLDivElement>();
  return (
    <div className="cut" ref={depth} aria-hidden="true">
      <div className="bench">
        <div className="strip">
          {[22, 38, 50, 61, 46, 30, 70].map((x, index) => (
            <span key={index}><Image src={still} alt="" fill sizes="160px" style={{ objectPosition: `${x}% ${40 + index * 4}%` }} /></span>
          ))}
        </div>
        <div className="lifted"><Image src={still} alt="" fill sizes="260px" /><b>Your best line, captioned</b></div>
      </div>
    </div>
  );
}

export default function Home() {
  const depth = usePointerDepth<HTMLElement>();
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
        <section className="opening" id="top" ref={depth}>
          <div className="room" aria-hidden="true"><Image src={still} alt="" fill sizes="96px" /></div>
          <div className="beams" aria-hidden="true" />
          <div className="dust" aria-hidden="true" />
          <header>
            <a href="#top" className="brand" aria-label="Creative ROI Lab, home">CRL</a>
            <nav aria-label="Main">
              <a href="#work">Work</a>
              <a href="#services">Services</a>
              <a href="#video-editing">Video editing</a>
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
              {steps.map(([name, text], index) => <li key={name} style={{ '--i': index } as CSSProperties}><h3>{name}</h3><p>{text}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="fit wrap">
          <h2>Bring us in where you need us</h2>
          <p>We work with brands, agencies and production teams. CRL can be your creative studio, your AI production layer or the visual development partner inside your team.</p>
        </section>

        <section className="editing" id="video-editing">
          <div className="wrap">
            <Cut />
            <div>
              <h2>Turn one long video into captioned shorts</h2>
              <p>Upload a talking video. Claude suggests the strongest moments, you choose the cut, and the studio exports vertical clips with captions.</p>
              <a className="button" href={studio}>Open Studio</a>
              <p className="limit">For invited clients. Sign in with the email we invited.</p>
            </div>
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
