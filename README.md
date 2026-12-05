# Fenice Orchestra Journey

Build a polished, interactive Italian-language educational web app called “Dentro l’orchestra — La Fenice”. This is a fresh Lovable project, not a continuation of any old vault prototype. Unify all provided media into a warm, colorful, elegant 3D-cartoon-inspired visual system: midnight aubergine/navy background, Venetian red velvet, golden highlights, cream typography, rounded cards, subtle animated notes/instruments, responsive mobile-first layout. Content is a guided visit inside Teatro La Fenice in Venice, explaining symphony orchestra instrument families, conductor and concertmaster/spalla. Important factual content: the spalla is first violin, guides the strings, gives the tuning A before performance; historically in many orchestras first violin/concertmaster could lead the ensemble from within and sometimes substitute for a separate conductor, while today the conductor normally directs the whole ensemble and the spalla coordinates strings. Create an engaging home screen with hero and clickable chapter navigator/progress bar, a single active chapter player area, keyboard-accessible chapter buttons, play/pause, previous/next, transcript text, subtitles/transcript drawer, and per-chapter audio player support. Do not autostart audio. Use sections: Welcome/Teatro, Archi e spalla, Legni, Ottoni, Percussioni, Direttore, Tutti insieme. Media already prepared: opening orchestra cartoon video (use as a linked playable embed/source): https://resource2.heygen.ai/videos/9949e882b21c4292b93f267c1072cdb9/9949e882b21c4292b93f267c1072cdb9/01a246d4-a599-720a-a1f3-f4fb97a04a95.mp4 . Strings cartoon clip (concertmaster gives tuning A): https://resource2.heygen.ai/videos/9949e882b21c4292b93f267c1072cdb9/9949e882b21c4292b93f267c1072cdb9/01a246d4-5b69-7b67-86e3-75c9e2397863.mp4 . Woodwinds cartoon clip: https://resource2.heygen.ai/videos/9949e882b21c4292b93f267c1072cdb9/9949e882b21c4292b93f267c1072cdb9/01a246d4-a599-720a-a1f3-f4fb97a04a95.mp4 . Percussion cartoon SVG scene is described as animated custom illustration; recreate it in app using CSS/SVG React as a vivid friendly percussionist playing timpani, snare, cymbals and triangle, with actual animated motion. Percussion professional resource: link to https://philharmonia.co.uk/resources/instruments/timpani/ . For brass, create an original animated vector/cartoon illustration of smiling brass players because generated video allowance is exhausted. Background music is original catalog waltz-like track at this temporary URL; add an optional user-controlled sound bed with volume slider, no autoplay: https://heygen-product.s3-accelerate.amazonaws.com/astral_generated_music/478751b5afe74ef8a5111e1ae0617ec4.wav?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIA3FLD4S3A47C3GMKY%2F20261205%2Fus-east-2%2Fs3%2Faws4_request&X-Amz-Date=20261205T153022Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=95c31bcc1026d3c82232efe505c4a8a96ffae132814b35769ac046a163f760be . Label it original orchestral waltz inspired by Viennese dance tradition, not a Strauss recording. Important: ElevenLabs narration tracks will be added next; for now build track slots and data structures for audio URLs per chapter; the interface should display “Narration in preparazione” until provided. Keep all narration in Italian; define a clean data-driven chapter structure so audio URLs and scripts can be added easily. Include interaction animations, instrument constellation visualization, progress and accessible controls. Do not publish/deploy. Do not start paid media generation. The app should feel finished as an interactive educational experience even before the narration tracks are attached.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://fenice-orchestra-journey.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/913e0357-d8ca-4ccd-8bea-41fb7118a026).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
