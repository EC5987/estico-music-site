import { useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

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
  { title: 'Succession & Burden of Proof', details: 'HBO · 2023', role: 'Re-recording mixer on selected episodes of Succession season 4 (Latin American Spanish and Brazilian Portuguese) and Burden of Proof season 1 (Latin American Spanish).' },
  { title: 'The Wingfeather Saga', details: 'Angel Studios · 2024', role: 'Full French-language mix for season 1.' },
  { title: 'Nike', details: 'Nike Training Club app', role: 'Mixing and sound design for yoga and breathwork programs in English and five other languages.' },
  { title: 'Television music placements', details: 'Netflix · The CW · NBC', role: 'Music licensed for The Ultimatum (Netflix, season 1), All American (The CW, season 4) and Found (NBC).' },
];

function embedUrl(platform: string, id: string) {
  return platform === 'YouTube' ? 'https://www.youtube.com/embed/' + id : 'https://player.vimeo.com/video/' + id;
}

export function PostProductionSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState<(typeof projects)[number] | null>(null);
  return (
    <div className="space-y-8">
      <p className="leading-relaxed text-muted-foreground">Mixer and sound designer for film, TV and advertising.</p>
        <section aria-labelledby="projects">
          <h2 id="projects" className="mb-7 font-raleway text-2xl font-light">Selected projects</h2>
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
            {projects.map(project => {
              const { title, subtitle, client, year, platform, id, description } = project;
              const youtube = platform === 'YouTube';
              return (
                <article key={id}>
                  <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-card">
                    <iframe className="pointer-events-none h-full w-full" title={title + ' preview'} tabIndex={-1}
                      aria-hidden="true" loading="lazy" src={embedUrl(platform, id)} />
                    <button type="button" aria-label={'Play ' + title + ' in expanded player'}
                      className="absolute inset-0 rounded-lg focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                      onClick={() => {
                        setPlaying(project);
                        dialog.current?.showModal();
                      }} />
                  </div>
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
      <dialog ref={dialog} aria-labelledby="playing-title"
        className="m-auto w-[min(94vw,144vh,72rem)] max-w-none rounded-xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/90"
        onKeyDown={event => { if (event.key === 'Escape') event.stopPropagation(); }}
        onClose={() => setPlaying(null)}>
        <div className="flex items-center justify-between gap-3 px-4 py-2">
          <h3 id="playing-title" className="font-raleway">{playing?.title}</h3>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close video" className="rounded p-2 hover:bg-muted"><X size={18} /></button>
        </div>
        {playing && <iframe className="block aspect-video w-full" title={playing.title}
          src={embedUrl(playing.platform, playing.id) + '?autoplay=1'}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />}
      </dialog>
    </div>
  );
}
