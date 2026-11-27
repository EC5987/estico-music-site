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
          Founded by producer and mixing engineer Esteban Calderón, ESTICO Music is a boutique studio based in the San Fernando Valley, Los Angeles. With over a decade of experience, Esteban specializes in music production, mixing, and mastering, working closely with artists to craft records that are both emotionally resonant and sonically precise.
        </p>
        <p>
          Esteban works at the intersection of artistry and precision, blending the warmth of pop, rock, and acoustic singer-songwriter styles with the textures of analogue synths and electronic soundscapes. As a guitarist first, he brings an organic musicality to every project, ensuring that even the most experimental productions remain grounded in authenticity.
        </p>
        <p>
          His versatility spans from intimate artist records to high-profile collaborations, with credits including HBO: Succession (LAS, BPO) and Burden of Proof (LAS), Nike, Angel Studios, and Fox Sports. He has also collaborated with artists such as Connor Duermit, JJ Alan, Becca Roth, Alt Bloom, Cait, and Alyson Stoner. In 2023, he composed and conducted an original string arrangement at Carnegie Hall, a milestone that highlights his range and adaptability as both a musician and producer.
        </p>
      </div>

      <p className="border-t border-border pt-4 text-center text-sm italic text-muted-foreground">
        "Excellence in every note, precision in every mix."
      </p>
    </div>
  );
}
