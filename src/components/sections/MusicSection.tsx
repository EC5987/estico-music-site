import React from 'react';

export const MusicSection: React.FC = () => {
  return (
    <div className="space-y-6">
      <p className="text-center text-muted-foreground">
      Selected music productions and mixes by Esteban Calderón.
      </p>

      <div className="w-full max-w-3xl mx-auto">
  <iframe
    data-testid="embed-iframe"
    style={{ borderRadius: '12px' }}
    src="https://open.spotify.com/embed/playlist/3JyDzk87HglKjk5S2pivxy?utm_source=generator&theme=0"
    width="100%"
    height="352"
    frameBorder="0"
    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    loading="eager"
    title="ESTICO Music | Selected Music"
  />
</div>

    </div>
  );
};
