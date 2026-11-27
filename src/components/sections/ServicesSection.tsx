import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import studio from '@/assets/services-studio.webp';

export function ServicesSection() {
  const { state } = useLocation();

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-[2fr_3fr] sm:items-start">
        <img src={studio} alt="Guitars at Death Star Studios" width={720} height={1080}
          className="mx-auto h-auto w-full max-w-[220px] rounded-lg border border-border sm:max-w-none" />
        <div className="space-y-5">
          <section>
            <h3 className="font-raleway text-xl">Music Production and Mixing</h3>
            <p className="my-3 text-sm leading-relaxed text-muted-foreground">I work with artists from demo to final master, developing arrangements, recording vocals and instruments, and shaping the sound of each track. I also offer standalone mixing and mastering.</p>
            <Link replace state={state} to="/music" className="inline-flex items-center gap-2 text-sm hover:underline">Hear the music <ArrowRight size={15} /></Link>
          </section>
          <section className="border-t border-border pt-5">
            <h3 className="font-raleway text-xl">Sound for picture</h3>
            <p className="my-3 text-sm leading-relaxed text-muted-foreground">I edit dialogue, create Foley and sound effects, and mix audio for films, series, and ads. I offer stereo and 5.1 surround mixing for broadcast and streaming.</p>
            <Link replace state={state} to="/post-production" className="inline-flex items-center gap-2 text-sm hover:underline">Watch selected projects <ArrowRight size={15} /></Link>
          </section>
        </div>
      </div>
      <div className="border-t border-border pt-5">
        <Link replace state={state} to="/contact" className="inline-flex items-center gap-2 text-sm hover:underline">Get in touch about a project <ArrowRight size={15} /></Link>
      </div>
    </div>
  );
}
