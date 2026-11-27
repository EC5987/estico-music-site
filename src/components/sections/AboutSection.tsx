import studioPortrait from '@/assets/about-studio.webp';

export function AboutSection() {
  return (
    <div className="space-y-6">
      <img
        src={studioPortrait}
        alt="Esteban Calderón at a studio mixing console"
        className="block h-auto w-full rounded-lg border border-border"
        width={1280}
        height={853}
        decoding="async"
      />

      <div className="space-y-4 leading-relaxed text-muted-foreground">
        <p>
          ESTICO Music is the boutique studio of producer, mixer and sound designer Esteban Calderón, based in the San Fernando Valley, Los Angeles. For more than a decade, he has worked with artists from first demo to final master, blending pop, rock and acoustic songwriting with analog synths and electronic textures. A guitarist first, he keeps even experimental productions grounded in real musicianship.
        </p>
        <p>
          Alongside records, Esteban mixes and designs sound for film, TV and advertising. His credits include HBO's Succession and Burden of Proof (Latin American Spanish and Brazilian Portuguese versions), Fox Sports, Nike, Angel Studios, and full audio post on feature films including Rattled! His music has been licensed for Netflix, NBC and the CW.
        </p>
        <p>
          He has worked with artists including Connor Duermit, JJ Alan, Becca Roth, Alt Bloom, Cait and Alyson Stoner, and in 2023 he wrote string arrangements and directed their performance at Carnegie Hall.
        </p>
      </div>
    </div>
  );
}
