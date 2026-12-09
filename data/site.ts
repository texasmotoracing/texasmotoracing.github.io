/**
 * Everything editable about the site lives here.
 * Change copy, links and numbers in this file — not in the components.
 */

/** Prefixes a /public path with the deploy base path (e.g. /TexasMotoRacing on a GitHub project site). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;

/** True once a link has been filled in (not blank and not the "#" placeholder). */
export const hasLink = (url: string) => url !== '' && url !== '#';

export const site = {
  name: 'Texas Moto Racing',
  short: 'TMR',
  // The live address, used for link previews, the sitemap and search engines. Change it when the custom
  // domain (see CNAME) is pointed at GitHub Pages.
  url: 'https://texasmotoracing.github.io',
  // Naming rule: the team is "at" the university — never written as the university's possession.
  // Never use the university's or a department's name as if it were part of the team name.
  tagline: 'the first motorcycle engineering team at The University of Texas at Austin',
  university: 'The University of Texas at Austin',
  // Team address. It isn't stored in the code: the build reads it from the CONTACT_EMAIL repository variable
  // (GitHub → Settings → Secrets and variables → Actions → Variables). For a local build, put
  // NEXT_PUBLIC_CONTACT_EMAIL=… in a .env.local file. Keep a personal address off the site.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
  bikeNumber: '40',
  // Credit for the hero illustration. Leave empty to hide the credit line.
  artist: '',
  edition: 'IX MotoStudent International Competition · 2026–27',

  // TODO: paste your real links. Until you do, the buttons point at "#".
  links: {
    interestForm: 'https://docs.google.com/forms/d/e/1FAIpQLSc89B1AfRKKasxbUqfGXaV42CE8RPRzphLMGyNOvnRMPZ_96Q/viewform',
    application: 'https://docs.google.com/forms/d/e/1FAIpQLSdz_d1V0xsM_rPFiV7LIxhrIZdoXmOgDgBvj9ObmGnOziaGJw/viewform',
    instagram: 'https://www.instagram.com/texasmotoracing/',
    linkedin: '#',
    // A payment link (Stripe, Venmo, UT giving page…). The Donate buttons stay hidden until this is set.
    donate: '',
  },

  // The next regulation deadline the hero and the deadlines section count down to.
  // Product Definition window closes 28 Feb 2027 (Art. A.6.4.2), Central Time.
  // When it is submitted, point this at the next entry in `milestones` and move `current` there too.
  nextDeadline: {
    label: 'MS1 Milestone 2 — Product definition',
    dueISO: '2027-02-28T23:59:59-06:00',
    dueText: 'due 28 Feb 2027',
  },

  // Program cost figure shown on the sponsorship section. Remove if you'd rather keep it private.
  programCost: '$95,000',
  // The sponsor packet (PDF) lives in public/docs/. Replace the file to update it; keep the name.
  sponsorPacket: '/docs/TMR_Sponsor_Packet.pdf',

  // Interest-form responses to date. Update as it grows — it appears on the Team section.
  interestCount: 23,
};

/** Who we are — the home page's about section. */
export const about = {
  statement:
    'Texas Moto Racing is a student engineering team at The University of Texas at Austin designing, building and racing a prototype motorcycle in the MotoStudent International Competition.',
  body: [
    'Every team in MotoStudent gets the same sealed four-stroke engine and the same slick tyres. Everything else — frame, swingarm, suspension, brakes, fuel system, wiring, bodywork — is designed, analysed and manufactured by students, then defended in front of an international jury before it is allowed on track.',
    'Half the score is the industrial project: the plan, the engineering, the drawings, the budget and the pitch. The other half is the stopwatch at MotorLand Aragón. Both reward the same thing — doing the work properly and on time.',
  ],
  mission:
    'Give UT students the full engineering cycle on a real vehicle — concept, CAD, analysis, manufacturing, testing and racing — and put a Texas bike on an international grid for the first time.',
  belief:
    'You do not need to have ridden a motorcycle to build one. You need to finish what you start. Every major has a seat on this team, and the business work is graded alongside the engineering.',
};

/**
 * "Strip it down" — the scroll-driven 3D section on the home page.
 * The model is public/models/tmr_bike.glb, exported from the master CAD (see lib/bikeStage.js).
 *
 * `cameras` holds one pose per screen: title, "taken apart", the five chapters, closing line.
 * az = degrees around the bike (0 = right side, 90 = front, -90 = rear), el = degrees up, r = distance (m),
 * tx/ty = point looked at (m, vehicle axes), shift = how far right the bike sits on wide screens (fraction of width).
 * Each chapter's callouts name parts by a fragment of their node name in the GLB.
 */
export const examine = {
  kicker: 'The machine · No. 40',
  title: 'Strip it down',
  beat: 'Five systems. One frame. Scroll.',
  close: 'Every part drawn, analysed and built by students',
  cameras: [
    { az: 52, el: 9, r: 4.7, tx: -0.72, ty: 0.58, shift: 0.16 },
    { az: 32, el: 18, r: 6.2, tx: -0.68, ty: 0.64, shift: 0.1 },
    { az: 28, el: 22, r: 5.0, tx: -0.75, ty: 0.64, shift: 0.08 },
    { az: 62, el: 12, r: 4.7, tx: -0.6, ty: 0.6, shift: 0.08 },
    { az: 46, el: 8, r: 4.9, tx: -0.5, ty: 0.56, shift: 0.08 },
    { az: -40, el: 24, r: 4.9, tx: -0.8, ty: 0.7, shift: 0.06 },
    { az: 30, el: 14, r: 5.7, tx: -0.65, ty: 0.72, shift: 0.08 },
    { az: 52, el: 8, r: 4.7, tx: -0.72, ty: 0.58, shift: 0.16 },
  ],
  chapters: [
    {
      team: 'Chassis',
      title: 'Steel trellis frame',
      text: '4130 chromoly tube, fishmouthed and TIG-welded, with the engine bolted in as a stressed member.',
      callouts: [{ match: 'structure', label: 'Frame' }, { match: 'swingarm', label: 'Swingarm' }, { match: 'seat_subframe', label: 'Subframe' }],
    },
    {
      team: 'Powertrain',
      title: 'Kit eFuel single',
      text: "The organiser's sealed four-stroke. We design the intake, fuel system, exhaust, cooling and final drive around it.",
      callouts: [{ match: 'solo_motor|engine', label: 'Engine' }, { match: 'fuel_tank', label: 'Fuel tank' }, { match: 'chain_adjusters', label: 'Chain adjusters' }],
    },
    {
      team: 'Dynamics',
      title: 'Suspension and brakes',
      text: '23.5° of rake and 95 mm of trail up front; a rising-rate rocker linkage on the rear shock.',
      callouts: [{ match: 'horquilla|fork', label: 'Fork' }, { match: 'amortisseur|shock', label: 'Rear shock' }, { match: 'brakes|disc', label: 'Brake disc' }],
    },
    {
      team: 'Ergonomics',
      title: 'Rider triangle',
      text: 'Seat, pegs and clip-ons placed for a 1.80 m rider in a full racing tuck.',
      callouts: [{ match: 'seat_pad', label: 'Seat' }, { match: 'rearset', label: 'Rearsets' }, { match: 'horquilla|clamp', label: 'Clip-ons', system: 'ergonomics' }],
    },
    {
      team: 'Bodywork',
      title: 'Fairing',
      text: 'Sized around the rider, the engine and the 50° lean-angle rule, at 590 mm wide.',
      callouts: [{ match: 'carenat', label: 'Upper fairing' }, { match: 'side_fairing|:r', label: 'Side panel' }, { match: 'tail_structure', label: 'Tail' }],
    },
  ] as { team: string; title: string; text: string; callouts: { match: string; label: string; system?: string }[] }[],
};

/**
 * Vehicle dimensions: two line drawings rendered from the same CAD model (public/drawings/), with dimension
 * lines drawn on top. `px` is the drawing scale (pixels per metre); x0/y1 are the metres at the image's
 * left and top edges. Lengths in metres, measured in the master CAD.
 */
export const dimensions = {
  caption: "Measured from the team's CAD model of the 2026–27 bike.",
  side: { src: '/drawings/side-blueprint.png', w: 2240, h: 1330, px: 1000, x0: -1.72, y1: 1.3,
    frontAxle: -0.006, rearAxle: -1.35, front: 0.282, rear: -1.651, height: 1.251 },
  front: { src: '/drawings/front-blueprint.png', w: 1000, h: 1330, px: 1000, x0: -0.5, y1: 1.3, left: -0.351, right: 0.378 },
  specs: [
    { k: 'Wheelbase', mm: 1344 },
    { k: 'Overall length', mm: 1933 },
    { k: 'Overall width', mm: 729 },
    { k: 'Overall height', mm: 1251 },
    { k: 'Seat height', mm: 961 },
    { k: 'Ground clearance', mm: 108 },
    { k: 'Front tyre diameter', mm: 576 },
    { k: 'Rear tyre diameter', mm: 602 },
    { k: 'Trail', mm: 95 },
    { k: 'Rake', v: '23.5°' },
  ] as { k: string; mm?: number; v?: string }[],
};

/** Pages in the header and footer, in order. */
export const sections = [
  ['/bike/', 'The bike'],
  ['/competition/', 'Competition'],
  ['/calendar/', 'Calendar'],
  ['/team/', 'Team'],
  ['/sponsor/', 'Sponsor'],
  ['/join/', 'Join'],
  ['/contact/', 'Contact'],
] as const;

/** The tiles on the home page: one per page, in order. `wide` tiles span two columns. */
export const tiles = [
  { href: '/bike/', title: 'The bike', blurb: 'Strip the 2026–27 bike down system by system in 3D, then read the blueprint and the spec sheet.', image: '/film/hero-poster.jpg', cta: 'Explore the bike', wide: true },
  { href: '/competition/', title: 'The competition', blurb: 'One engine kit, eighteen months, a jury and a Grand Prix circuit.', image: '/photos/motorland-aragon.jpg', cta: 'How it works' },
  { href: '/team/', title: 'The team', blurb: 'Six subteams, the officers leading them, and the seats still open.', image: '/renders/sys-chassis.jpg', cta: 'Meet the team' },
  { href: '/sponsor/', title: 'Sponsor', blurb: 'Put your name on the first Texas bike in MotoStudent.', image: '/renders/sys-bodywork.jpg', cta: 'Sponsorship' },
  { href: '/join/', title: 'Join', blurb: 'No experience required. Every major welcome.', image: '/renders/sys-powertrain.jpg', cta: 'How to join' },
];

/** The machine section's spec sheet, under the drawings. */
export const specs = [
  { k: 'Category', v: 'MotoStudent eFuel — internal combustion' },
  { k: 'Engine', v: 'Supplied by the organiser under lease-for-use' },
  { k: 'Bike number', v: '40 — the Forty Acres' },
  { k: 'Chassis', v: 'Designed, welded and assembled by the team' },
  { k: 'Circuit', v: 'MotorLand Aragón, Alcañiz, Spain' },
  { k: 'Registered crew', v: 'Ten students, two faculty tutors' },
];

export const stats = [
  { value: '6', label: 'Subteams' },
  { value: String(site.interestCount), label: 'Students signed up' },
  { value: '7', label: 'Graded milestones' },
  { value: '0', label: 'Texas teams before us' },
];

/**
 * The series in numbers, shown on the home page. Every figure needs a source you can point to —
 * update them when MEF publishes the IX edition's entry list.
 */
export const series = {
  figures: [
    { value: '85', label: 'Teams at the VIII edition' },
    { value: '19', label: 'Countries represented' },
    { value: '2009', label: 'Year the series began' },
    { value: '2', label: 'Classes: eFuel and Electric' },
  ],
  source: 'VIII MotoStudent International Competition, MotorLand Aragón, 15–19 October 2025 (EFE).',
};

/**
 * Team news for the home page, newest first. The section stays hidden until there is at least one entry.
 * Only post things that happened: a date, a headline, and a sentence or two.
 * e.g. { date: '2026-09-01', title: 'Registered for MotoStudent IX', body: 'Our entry is in for the 2026–27 edition.' }
 */
export const updates: { date: string; title: string; body: string }[] = [];

export const phases = {
  ms1: {
    tag: 'MS1 · Engineering & management',
    items: [
      'Team plan and internal organisation',
      'Product definition, with supporting safety calculations',
      'Innovation submission',
      'Full 3D CAD model and manufacturing drawing package',
      'Economic plan and budget control',
      'Pitch presentation',
      'Final defense before an international jury',
    ],
  },
  ms2: {
    tag: 'MS2 · Dynamic & performance',
    items: [
      "Technical scrutineering — pass or you don't run",
      'Dynamic safety check',
      'Free practice and qualifying',
      'Wheel-to-wheel racing at MotorLand Aragón',
    ],
    note: 'Autumn 2027. Both phases score independently toward the overall classification.',
  },
};

/** Straight from the MS2627 regulations. Update if the organiser amends the calendar. */
export const milestones: { when: string; what: string; article: string; current?: boolean; done?: boolean }[] = [
  { when: '1–30 Nov 2026', what: 'MS1 1 — Team plan', article: 'A.6.4.1', done: true },
  { when: '1–28 Feb 2027', what: 'MS1 2 — Product definition and safety calculations', article: 'A.6.4.2', current: true },
  { when: '1–30 Apr 2027', what: 'MS1 3 — Innovation', article: 'A.6.4.3' },
  { when: '1–31 May 2027', what: 'MS1 4 — Prototype CAD and technical drawings', article: 'A.6.4.4' },
  { when: '1–31 May 2027', what: 'MS1 5 — Economical plan', article: 'A.6.4.5' },
  { when: '1–30 Jun 2027', what: 'MS1 6 — Pitch presentation', article: 'A.6.4.6' },
  { when: '1–31 Aug 2027', what: 'Rider eligibility declaration', article: 'A.6.6.1' },
  { when: 'Autumn 2027', what: 'Final Event — scrutineering, jury defense, MS2 racing', article: 'A.6.7.1' },
];

export const subteams: { name: string; short: string; blurb: string; owns: string[]; image?: string; open: boolean }[] = [
  {
    name: 'Chassis & structures',
    short: 'Chassis',
    blurb: 'Frame, swingarm and subframe. FEA, fixturing, welding, and the manufacturing drawing package.',
    owns: ['4130 steel trellis frame', 'Underslung swingarm', 'Seat subframe and rearsets', 'Structural FEA (Art. F.4.8)'],
    image: '/renders/sys-chassis.jpg',
    open: true,
  },
  {
    name: 'Vehicle dynamics',
    short: 'Dynamics',
    blurb: 'Steering geometry, suspension, mass distribution, brake balance and tyre behaviour.',
    owns: ['Rake, trail and wheelbase', 'Rear linkage and shock', 'Brakes and wheels', 'Load cases (Art. F.4.7)'],
    image: '/renders/sys-dynamics.jpg',
    open: true,
  },
  {
    name: 'Powertrain integration',
    short: 'Powertrain',
    blurb: 'Installing the kit engine: intake, exhaust, cooling, fuel system and final drive.',
    owns: ['Engine mounting', 'Airbox, fuel system and tank', 'Exhaust and cooling', 'Final drive and quickshifter'],
    image: '/renders/sys-powertrain.jpg',
    open: true,
  },
  {
    name: 'Electronics & data',
    short: 'Electronics',
    blurb: 'Wiring harness, ECU calibration, sensors, and the data acquisition that makes testing mean something.',
    owns: ['Harness and 12 V system', 'ECU calibration', 'Data logger and sensors', 'Dash and kill switch'],
    open: true,
  },
  {
    name: 'Bodywork & aero',
    short: 'Bodywork',
    blurb: 'Fairing design, CFD, mould making and composite layup.',
    owns: ['Fairing, screen and tail', 'Rider ergonomics', 'CFD and drag estimate', 'Moulds and composite layup'],
    image: '/renders/sys-bodywork.jpg',
    open: true,
  },
  {
    name: 'Business & operations',
    short: 'Business',
    blurb: "Budget control, sponsorship, freight and customs, travel, and the team's public face.",
    owns: ['Sponsorship and partners', 'Economical plan (MS1 5)', 'Freight, customs and travel', 'Media and the website'],
    open: true,
  },
];

/**
 * Leadership shown on the Team page. Fill in name and photo as roles are filled — a blank name
 * shows the role as open and links to the member application. Photos go in public/team/.
 */
export const leadership: { role: string; name: string; photo?: string }[] = [
  { role: 'Team Principal', name: 'Mario T Hernandez Jr', photo: '/team/mario-hernandez.jpg' },
  { role: 'Technical Director', name: 'John Paul Moreno', photo: '/team/john-paul-moreno.jpg' },
  ...subteams.map((t) => ({ role: `${t.name} lead`, name: '' })),
  { role: 'Faculty tutor', name: 'Dr. Adrian Rodriguez', photo: '/team/adrian-rodriguez.jpg' },
];

/**
 * Sponsor logos, grouped by tier on the home page and the Sponsor page. `tier` is a tier name from
 * `tiers` below, or 'Partner' for in-kind and software partners.
 * Logos go in public/sponsors/ — e.g. { name: 'Acme', logo: '/sponsors/acme.png', url: 'https://acme.com', tier: 'Grid' }.
 * Record every sponsor's contribution at value in the budget too (Art. F.7.3.7).
 */
export const sponsors: { name: string; logo: string; url?: string; tier: string }[] = [];

/** Sponsorship tiers. These amounts are placeholders — set them to what you actually want. */
export const tiers = [
  { name: 'Paddock', amount: '$1,000+', perks: ['Logo on the website and team media', 'Season updates and build photos', 'Invitation to the roll-out'] },
  { name: 'Grid', amount: '$5,000+', perks: ['Logo on the fairing and pit board', 'Everything in Paddock', 'Resume book and a recruiting visit'], lead: true },
  { name: 'Works', amount: '$15,000+', perks: ['Title placement on the bike and team truck', 'Everything in Grid', 'Design reviews with the team, on your terms'] },
];

export const wordmark = { src: asset('/logos/bike.png'), alt: 'Texas Moto Racing bike wordmark', caption: 'Wordmark · the bike' };

export const marks = [
  { src: asset('/logos/crest.png'), alt: 'Crest', caption: 'Crest · official' },
  { src: asset('/logos/plate.png'), alt: 'Number board', caption: 'Number board · livery' },
  { src: asset('/logos/speed.png'), alt: 'Speed mark', caption: 'Speed mark · apparel' },
];

/**
 * Photos of the series, shown in a band on the Competition page.
 * Put the files in public/photos/ and list them here. Leave the list empty to hide the band.
 * Use real MotoStudent photos: ask the organiser (MEF) for press images and their usage rules,
 * and credit them. See public/photos/README.md.
 */
export const photos: { src: string; alt: string; credit: string; source?: string }[] = [
  {
    src: '/photos/motostudent-grid.jpg',
    alt: 'The front of the electric grid at MotoStudent VI, MotorLand Aragón',
    credit: 'Photo: Sorianico, CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Parrilla_electric_MotoStudent_VI.jpg',
  },
  {
    src: '/photos/motostudent-electric.jpg',
    alt: "HTWG Konstanz's eLaketric bike leaving the MotoStudent pit lane",
    credit: 'Photo: David.RXR23, CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Rennmotorrad_Moto_Student_Electric.jpg',
  },
  {
    src: '/photos/motorland-aragon.jpg',
    alt: 'MotorLand Aragón, the MotoStudent circuit in Alcañiz, Spain',
    credit: 'Photo: Willtron, CC BY-SA 3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Panoramica_Motorland_Arag%C3%B3n.jpg',
  },
];

/**
 * Organiser and sanctioning-body logos, shown in a strip on the Competition page.
 * Ask MEF for the official files and their usage rules before adding them. Leave empty to hide.
 */
export const partners: { name: string; src: string; href: string }[] = [
  // { name: 'MotoStudent International Competition', src: '/partners/motostudent.png', href: 'https://www.motostudent.com' },
  // { name: 'FIM', src: '/partners/fim.png', href: 'https://www.fim-moto.com' },
];

/** The HornsLink registration answers, shown to prospective members. */
export const membership = [
  { k: 'Commitment', v: '4–8 hours a week in normal build periods; 10–15 in the weeks before a competition deadline.' },
  { k: 'Dues', v: 'None. Membership is free.' },
  { k: 'Who can join', v: 'Any major, any year, any experience level. No riding background needed.' },
  { k: 'How to join', v: 'Interest form, then a short written application. Decisions in 1–2 weeks. No audition, no probationary period.' },
  { k: 'Recruiting', v: 'First three weeks of fall, a smaller round in early spring, and rolling year-round as subteams need people.' },
];
