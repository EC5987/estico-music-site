import { useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';

const projects = [
  { title: 'Harry Potter y la Piedra Filosofal', subtitle: 'Teaser trailer (Latin American Spanish)', client: 'HBO Max', year: 2026, platform: 'YouTube', id: 'H2Gf5fWQw2s', description: 'Re-recording mixer.' },
  { title: '“Pa Pollo” feat. Omar Montes', client: 'Popeyes Spain', year: 2024, platform: 'YouTube', id: 'gz_M3hLDR4c', description: 'Mixer.' },
  { title: 'NFL Season Opener', client: 'Fox Sports', year: 2015, platform: 'Vimeo', id: '153690280', description: 'Sound design and mix.' },
  { title: 'FIFA Women’s World Cup semifinal', subtitle: 'USA vs. Germany', client: 'Fox Sports', year: 2015, platform: 'Vimeo', id: '153703769', description: 'Sound design and mix.' },
  { title: 'FIFA Women’s World Cup quarterfinals', client: 'Fox Sports', year: 2015, platform: 'Vimeo', id: '153690281', description: 'Sound design and mix.' },
  { title: 'Trident Vibes', client: 'Trident', year: 2026, platform: 'YouTube', id: 'pSVioUbBhes', description: 'Mixer.' },
];

const credits = [
  { title: 'Rattled!', details: 'Feature film · Amazon Prime Video · 2022', role: 'Sound designer and sole audio post engineer. Handled dialogue editing, ADR, Foley, sound design, and the stereo and 5.1 mixes.', url: 'https://www.imdb.com/title/tt13136138/' },
  { title: 'Model', details: 'Feature film · 2022', role: 'Sole audio post engineer. Handled dialogue editing, ADR, Foley, sound design, and the stereo and 5.1 mixes.' },
  { title: 'Succession & Burden of Proof', details: 'HBO · 2023', role: 'Re-recording mixer on selected episodes of Succession season 4 (Latin American Spanish and Brazilian Portuguese) and Burden of Proof season 1 (Latin American Spanish).' },
  { title: 'The Wingfeather Saga', details: 'Angel Studios · 2024', role: 'Full French-language mix for season 1.' },
  { title: 'Nike', details: 'Nike Training Club app', role: 'Mixing and sound design for yoga and breathwork programs in English and five other languages.' },
  { title: 'Television music placements', details: 'Netflix · The CW · NBC', role: 'Music licensed for The Ultimatum (Netflix, season 1), All American (The CW, season 4) and Found (NBC).' },
];

function embedUrl(platform: string, id: string) {
  return platform === 'YouTube' ? 'https://www.youtube.com/embed/' + id : 'https://player.vimeo.com/video/' + id;
}

const thumbnailSizes = ['maxresdefault', 'sddefault', 'hqdefault'];

function YouTubePoster({ id }: { id: string }) {
  const [size, setSize] = useState(0);
  const [ready, setReady] = useState(false);
  if (size >= thumbnailSizes.length) return null;

  return (
    <>
      <img
        alt=""
        src={'https://i.ytimg.com/vi/' + id + '/' + thumbnailSizes[size] + '.jpg'}
        className={'absolute inset-0 h-full w-full object-cover ' + (ready ? '' : 'opacity-0')}
        onLoad={event => {
          if (event.currentTarget.naturalWidth <= 120) setSize(size + 1);
          else setReady(true);
        }}
        onError={() => setSize(size + 1)}
      />
      {ready && <span className="absolute inset-0 grid place-items-center bg-black/10">
        <span className="grid h-11 w-16 place-items-center rounded-xl bg-black/75 text-white">
          <Play size={22} fill="currentColor" aria-hidden="true" />
        </span>
      </span>}
    </>
  );
}

function ProjectPlayer({ project }: { project: (typeof projects)[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [session, setSession] = useState(0);
  const youtube = project.platform === 'YouTube';
  const url = new URL(embedUrl(project.platform, project.id));
  if (youtube) {
    url.searchParams.set('enablejsapi', '1');
    url.searchParams.set('origin', window.location.origin);
  }

  function expand() {
    dialog.current?.showModal();
    setExpanded(true);
    const command = youtube ? { event: 'command', func: 'playVideo', args: [] } : { method: 'play' };
    frame.current?.contentWindow?.postMessage(JSON.stringify(command), url.origin);
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-card">
      <dialog ref={dialog} aria-label={project.title} className="project-player"
        onClose={() => { setExpanded(false); setSession(value => value + 1); }}>
        {expanded && <div className="flex items-center justify-between gap-3 px-4 py-2">
          <h3 className="font-raleway">{project.title}</h3>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close video" className="rounded p-2 hover:bg-muted"><X size={18} /></button>
        </div>}
        <iframe key={session} ref={frame} className="block aspect-video w-full" title={project.title}
          src={url.href} loading="eager" tabIndex={expanded ? 0 : -1}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
      </dialog>
      <button type="button" aria-label={'Play ' + project.title + ' in expanded player'}
        className="absolute inset-0 rounded-lg focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
        onClick={expand}>
        {youtube && <YouTubePoster id={project.id} />}
      </button>
    </div>
  );
}

export function PostProductionSection() {
  return (
    <div className="space-y-8">
      <p className="leading-relaxed text-muted-foreground">Mixer and sound designer for film, TV and advertising. Credits include HBO's Succession, Fox Sports' NFL and FIFA Women's World Cup coverage, and full audio post on feature films including Rattled!</p>
        <section aria-labelledby="projects">
          <h2 id="projects" className="mb-7 font-raleway text-2xl font-light">Selected projects</h2>
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
            {projects.map(project => {
              const { title, subtitle, client, year, platform, id, description } = project;
              const youtube = platform === 'YouTube';
              return (
                <article key={id}>
                  <ProjectPlayer project={project} />
                  <p className="mt-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">{client}{year && ' · ' + year}</p>
                  <h3 className="mt-2 font-raleway text-2xl">
                    <a className="hover:underline" href={youtube ? 'https://www.youtube.com/watch?v=' + id : 'https://vimeo.com/' + id} target="_blank" rel="noreferrer">{title} <ArrowUpRight aria-hidden="true" size={15} className="inline text-muted-foreground" /></a>
                  </h3>
                  {subtitle && <p className="mt-1 text-sm text-primary">{subtitle}</p>}
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section aria-labelledby="credits">
          <h2 id="credits" className="mb-5 font-raleway text-2xl font-light">Selected credits</h2>
          <ul className="divide-y divide-border border-y border-border">
            {credits.map(({ title, details, role, url }) => (
              <li key={title} className="grid gap-2 py-5 md:grid-cols-[2fr_3fr] md:gap-8">
                <div><h3 className="text-lg">{url ? <a href={url} target="_blank" rel="noreferrer" className="hover:underline">{title} <ArrowUpRight aria-label="IMDb" size={15} className="inline" /></a> : title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{details}</p></div>
                <p className="leading-relaxed text-primary">{role}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="capabilities" className="rounded-xl border border-border bg-card p-6 sm:p-8">
          <h2 id="capabilities" className="font-raleway text-2xl">Capabilities</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-primary">5.1 and stereo mixing, dialogue editing, ADR and Foley, sound design, cutdowns and alternate mixes, delivery to broadcast, streaming, and social platform specifications, Pro Tools, iZotope RX.</p>
        </section>

    </div>
  );
}
