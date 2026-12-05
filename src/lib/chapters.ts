// Data-driven chapter structure. To attach narration, set `narrationUrl` on a chapter.
export type Visual =
  | { kind: "video"; src: string; caption: string }
  | { kind: "percussion" }
  | { kind: "brass" }
  | { kind: "conductor" }
  | { kind: "tutti" };

export type Chapter = {
  id: string;
  number: number;
  title: string;
  kicker: string;
  family: string | null;
  accent: string; // CSS variable name
  visual: Visual;
  narrationUrl: string | null;
  script: string[];
  instruments: string[];
  facts: string[];
  resource?: { label: string; href: string };
};

const OPENING =
  "https://resource2.heygen.ai/videos/9949e882b21c4292b93f267c1072cdb9/9949e882b21c4292b93f267c1072cdb9/01a246d4-a599-720a-a1f3-f4fb97a04a95.mp4";
const STRINGS =
  "https://resource2.heygen.ai/videos/9949e882b21c4292b93f267c1072cdb9/9949e882b21c4292b93f267c1072cdb9/01a246d4-5b69-7b67-86e3-75c9e2397863.mp4";
const WOODWINDS = OPENING;

export const SOUND_BED = {
  src: "https://heygen-product.s3-accelerate.amazonaws.com/astral_generated_music/478751b5afe74ef8a5111e1ae0617ec4.wav?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIA3FLD4S3A47C3GMKY%2F20261205%2Fus-east-2%2Fs3%2Faws4_request&X-Amz-Date=20261205T153022Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=95c31bcc1026d3c82232efe505c4a8a96ffae132814b35769ac046a163f760be",
  label: "Valzer orchestrale originale",
  note: "Ispirato alla tradizione della danza viennese — non è una registrazione di Strauss.",
};

export const CHAPTERS: Chapter[] = [
  {
    id: "teatro",
    number: 1,
    title: "Benvenuti alla Fenice",
    kicker: "Il teatro",
    family: null,
    accent: "--gold",
    visual: { kind: "video", src: OPENING, caption: "L'orchestra si prepara sul palcoscenico" },
    narrationUrl: null,
    script: [
      "Benvenuti al Teatro La Fenice di Venezia! Il suo nome ricorda l'uccello mitologico che rinasce dalle proprie ceneri: proprio come il teatro, ricostruito più volte dopo gli incendi.",
      "Sediamoci in platea, tra il velluto rosso e gli stucchi dorati. Davanti a noi c'è un'orchestra sinfonica: decine di musicisti che suonano insieme come un unico grande strumento.",
      "Gli strumenti si dividono in famiglie: archi, legni, ottoni e percussioni. Al centro, sul podio, c'è il direttore. Accanto a lui, al primo leggio dei violini, siede la spalla.",
      "Scegli un capitolo e cominciamo la visita!",
    ],
    instruments: ["Platea", "Palchi", "Palcoscenico", "Podio"],
    facts: [
      "La Fenice è stata inaugurata nel 1792.",
      "Un'orchestra sinfonica può contare anche più di ottanta musicisti.",
    ],
  },
  {
    id: "archi",
    number: 2,
    title: "Gli archi e la spalla",
    kicker: "Archi",
    family: "Archi",
    accent: "--velvet",
    visual: { kind: "video", src: STRINGS, caption: "La spalla dà il La all'orchestra" },
    narrationUrl: null,
    script: [
      "Gli archi sono la famiglia più numerosa: violini primi e secondi, viole, violoncelli e contrabbassi. Il suono nasce dall'arco che sfrega le corde, o dalle dita che le pizzicano.",
      "Al primo leggio dei violini primi siede la spalla: è il primo violino dell'orchestra. Guida gli archi, decide insieme a loro le arcate e suona gli assoli dedicati al violino.",
      "Prima del concerto è la spalla a dare il La per l'accordatura: l'oboe lo intona e la spalla lo trasmette agli altri, così tutti suonano alla stessa altezza.",
      "Un tempo, in molte orchestre, il primo violino guidava l'insieme dall'interno e a volte faceva le veci di un direttore separato. Oggi il direttore dirige tutta l'orchestra, mentre la spalla coordina gli archi.",
    ],
    instruments: ["Violino", "Viola", "Violoncello", "Contrabbasso"],
    facts: [
      "La spalla entra in scena per ultima, poco prima del direttore.",
      "Il La di riferimento è spesso intorno ai 440–442 Hz.",
    ],
  },
  {
    id: "legni",
    number: 3,
    title: "I legni",
    kicker: "Legni",
    family: "Legni",
    accent: "--leaf",
    visual: { kind: "video", src: WOODWINDS, caption: "Flauti, oboi, clarinetti e fagotti" },
    narrationUrl: null,
    script: [
      "Ora ascoltiamo i legni: flauto, oboe, clarinetto e fagotto. Il suono nasce dal soffio del musicista dentro un tubo.",
      "Il flauto oggi è spesso di metallo, ma appartiene ancora ai legni per il modo in cui produce il suono. L'oboe e il fagotto usano un'ancia doppia, il clarinetto un'ancia semplice.",
      "I legni colorano la musica: possono imitare il canto degli uccelli, una brezza leggera o una danza vivace.",
    ],
    instruments: ["Flauto", "Oboe", "Clarinetto", "Fagotto"],
    facts: ["L'oboe dà il La all'orchestra prima dell'accordatura generale."],
  },
  {
    id: "ottoni",
    number: 4,
    title: "Gli ottoni",
    kicker: "Ottoni",
    family: "Ottoni",
    accent: "--brass",
    visual: { kind: "brass" },
    narrationUrl: null,
    script: [
      "Ecco gli ottoni, brillanti come l'oro della Fenice: tromba, corno, trombone e tuba.",
      "Il suono nasce dalla vibrazione delle labbra del musicista dentro un bocchino. Pistoni, cilindri o la coulisse del trombone cambiano la lunghezza del tubo e quindi la nota.",
      "Gli ottoni sanno essere potenti e solenni, ma anche morbidi e caldi, come il corno nei momenti più dolci.",
    ],
    instruments: ["Tromba", "Corno", "Trombone", "Tuba"],
    facts: ["Il tubo di un corno srotolato misura circa quattro metri."],
  },
  {
    id: "percussioni",
    number: 5,
    title: "Le percussioni",
    kicker: "Percussioni",
    family: "Percussioni",
    accent: "--ember",
    visual: { kind: "percussion" },
    narrationUrl: null,
    script: [
      "In fondo all'orchestra ci sono le percussioni: timpani, tamburo, piatti, triangolo e molti altri.",
      "I timpani sono grandi caldaie di rame con una pelle tesa: con un pedale il timpanista cambia la tensione e quindi la nota.",
      "Un colpo di piatti può far esplodere un finale; un tocco di triangolo può far brillare una melodia come una stella.",
    ],
    instruments: ["Timpani", "Tamburo", "Piatti", "Triangolo"],
    facts: ["Un percussionista può suonare molti strumenti diversi nello stesso brano."],
    resource: {
      label: "Approfondisci i timpani con la Philharmonia Orchestra",
      href: "https://philharmonia.co.uk/resources/instruments/timpani/",
    },
  },
  {
    id: "direttore",
    number: 6,
    title: "Il direttore",
    kicker: "Direttore",
    family: null,
    accent: "--gold",
    visual: { kind: "conductor" },
    narrationUrl: null,
    script: [
      "Sul podio sale il direttore d'orchestra. Con la bacchetta e con le mani indica il tempo, gli attacchi, i crescendo e i silenzi.",
      "Prima dei concerti il direttore studia la partitura e prova a lungo con l'orchestra: decide come interpretare la musica.",
      "Oggi è il direttore a guidare l'intero insieme. La spalla collabora con lui e coordina gli archi, facendo da ponte tra il podio e l'orchestra.",
    ],
    instruments: ["Bacchetta", "Partitura", "Podio"],
    facts: ["Il direttore stringe la mano alla spalla a nome di tutta l'orchestra."],
  },
  {
    id: "tutti",
    number: 7,
    title: "Tutti insieme",
    kicker: "Tutti",
    family: null,
    accent: "--velvet",
    visual: { kind: "tutti" },
    narrationUrl: null,
    script: [
      "Ora che conosciamo tutte le famiglie, ascoltiamole insieme: in italiano si dice “tutti”.",
      "Gli archi cantano, i legni colorano, gli ottoni risplendono e le percussioni danno energia. Il direttore unisce ogni voce e la spalla guida gli archi.",
      "Grazie per aver visitato la Fenice dentro l'orchestra. Applausi!",
    ],
    instruments: ["Archi", "Legni", "Ottoni", "Percussioni"],
    facts: ["La parola “tutti” è usata dai musicisti di tutto il mondo."],
  },
];
