import type {
  SiteSettings,
  HomePage,
  Event,
  Member,
  GalleryImage,
  Post,
  FAQ,
  Charity,
} from '@/sanity/types';

// --------- Mock data so the site looks complete out of the box ---------
// Content editors will replace this once Sanity is wired up.

export const mockCharities: Charity[] = [
  {
    _id: 'c1',
    name: 'Merakey School',
    url: 'https://www.merakey.org',
    description:
      'Merakey provides developmental, behavioral-health, and education services to children and adults across Pennsylvania. The Enola campus has been a core partner since 2011.',
    totalRaised: 48200,
  },
  {
    _id: 'c2',
    name: 'Shining Stars Therapeutic Ministries',
    url: 'https://shiningstarstherapeutic.org',
    description:
      'Gettysburg-based equine therapy program serving children and adults with special needs and veterans. Every proton stream fires for them.',
    totalRaised: 32750,
  },
  {
    _id: 'c3',
    name: 'Toys for Tots — Central PA',
    description:
      'Annual holiday toy drive. Our Ecto-1 has been hauling gifts since our first Christmas parade.',
    totalRaised: 21300,
  },
  {
    _id: 'c4',
    name: 'Four Diamonds (Penn State Children\u2019s Hospital)',
    description: 'Fighting pediatric cancer — THON weekend ride-alongs and fundraisers.',
    totalRaised: 18900,
  },
];

export const mockSiteSettings: SiteSettings = {
  title: 'Central PA Ghostbusters',
  tagline: 'Who you gonna call? The Keystone State\u2019s finest paranormal investigators.',
  description:
    'A 501(c)(3)-minded volunteer crew of Ghostbusters fans based in Central Pennsylvania. We do parades, charity drives, school visits, and conventions — all to raise money for families that need it.',
  contactEmail: 'contact@centralpaghostbusters.com',
  contactPhone: '(717) 555-0199',
  bookingEmail: 'bookings@centralpaghostbusters.com',
  location: 'Harrisburg, PA',
  social: {
    facebook: 'https://facebook.com/centralpaghostbusters',
    instagram: 'https://instagram.com/centralpaghostbusters',
    youtube: 'https://youtube.com/@centralpaghostbusters',
    email: 'contact@centralpaghostbusters.com',
  },
  stats: [
    { label: 'Raised for charity', value: '$120K+' },
    { label: 'Events since 2009', value: '480+' },
    { label: 'Counties served', value: '18' },
    { label: 'Active busters', value: '14' },
  ],
  charities: mockCharities,
};

export const mockHomePage: HomePage = {
  hero: {
    eyebrow: 'Keystone Division \u2022 Est. 2009',
    title: 'We\u2019re ready to believe you.',
    subtitle:
      'Central PA Ghostbusters is a volunteer charity crew bringing Proton Packs, Ecto-1 and a whole lot of heart to parades, fundraisers, schools and conventions all across Pennsylvania.',
    primaryCta: { label: 'Book an appearance', href: '/book' },
    secondaryCta: { label: 'See upcoming events', href: '/events' },
    alertTicker: [
      'PKE levels elevated near Hershey \u2014 Class 5 sighting logged.',
      'NEW \u2014 2026 convention schedule just dropped. Check Events.',
      'Ecto-1 back on the road after full containment rebuild.',
      '$120,000+ raised for Central PA charities since 2009.',
    ],
  },
  mission: {
    title: 'More than costumes.',
    body: [
      {
        _type: 'block',
        _key: 'a1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's1',
            text: 'Every Proton Pack you see on our shoulders was hand-built in a Central PA garage. Every dollar we earn from appearances goes back out the door to families that need it: the Merakey School, Shining Stars Therapeutic Ministries, Four Diamonds, Toys for Tots and more. We are kids at heart doing grown-up work \u2014 with neutrona wands.',
            marks: [],
          },
        ],
      },
    ],
  },
  testimonials: [
    {
      quote:
        'They absolutely made our day. Kids were running up, parents were crying, Ecto-1 was rolling through town \u2014 it was magic. The donation check at the end was the cherry on top.',
      author: 'Andrea H.',
      role: 'Event Director',
      organization: 'Merakey School, Enola',
    },
    {
      quote:
        'Professional, punctual, in character, and generous with their time. We\u2019ve had them at four events and they raise the roof every single time.',
      author: 'Tom R.',
      role: 'Parade Coordinator',
      organization: 'Hershey Halloween Parade',
    },
    {
      quote:
        'Our riders got to ring the bell on the siren. Twelve-year-old me would have lost it. Eight-year-old patient actually lost it \u2014 in the best way.',
      author: 'Dr. Lisa P.',
      role: 'Pediatric Nurse Practitioner',
      organization: 'Four Diamonds',
    },
  ],
};

const imgPlaceholder = (id: string, label: string) => ({
  _type: 'image' as const,
  asset: { _ref: id, _type: 'reference' as const },
  alt: label,
  caption: label,
});

export const mockUpcomingEvents: Event[] = [
  {
    _id: 'e1',
    title: 'Harrisburg Halloween Parade 2026',
    slug: { _type: 'slug', current: 'harrisburg-halloween-parade-2026' },
    startsAt: '2026-10-24T18:00:00-04:00',
    endsAt: '2026-10-24T21:00:00-04:00',
    location: 'Front Street, Downtown Harrisburg',
    city: 'Harrisburg',
    state: 'PA',
    summary:
      'Ecto-1 leads the parade with a full crew of busters, plus a roaming Slimer and a Stay-Puft on stilts. Candy throws and donation buckets along the route.',
    category: 'parade',
    costToAttend: 'Free \u2014 donations welcome',
    rsvpUrl: 'https://www.harrisburgpa.gov/events',
    status: 'confirmed',
    tags: ['Halloween', 'Parade', 'Family'],
  },
  {
    _id: 'e2',
    title: 'Gettysburg Paracon Weekend',
    slug: { _type: 'slug', current: 'gettysburg-paracon-2026' },
    startsAt: '2026-06-13T10:00:00-04:00',
    endsAt: '2026-06-14T18:00:00-04:00',
    location: 'Allstar Events Complex',
    city: 'Gettysburg',
    state: 'PA',
    summary:
      'Meet the crew, photo ops with the Ecto-1, live ghost-trap demos on the main stage, and panels with franchise superfans. 100% of appearance fees benefit Shining Stars Therapeutic Ministries.',
    category: 'convention',
    costToAttend: '$25 weekend pass',
    rsvpUrl: 'https://gettysburgparacon.com',
    status: 'confirmed',
    tags: ['Convention', 'Panel', 'Charity'],
  },
  {
    _id: 'e3',
    title: 'Hershey Charity 5K \u2014 Busters on the Course',
    slug: { _type: 'slug', current: 'hershey-charity-5k-2026' },
    startsAt: '2026-05-02T09:00:00-04:00',
    location: 'Hersheypark Stadium',
    city: 'Hershey',
    state: 'PA',
    summary:
      'We\u2019re running the course in full uniform (yes, with packs) to raise money for Four Diamonds. Cheer squad welcome at every mile marker.',
    category: 'charity',
    costToAttend: '$35 registration',
    rsvpUrl: 'https://4diamonds.org',
    status: 'confirmed',
    tags: ['5K', 'Charity', 'Four Diamonds'],
  },
  {
    _id: 'e4',
    title: 'Carlisle Children\u2019s Hospital Visit',
    slug: { _type: 'slug', current: 'carlisle-hospital-visit-2026' },
    startsAt: '2026-07-12T13:00:00-04:00',
    location: 'UPMC Carlisle',
    city: 'Carlisle',
    state: 'PA',
    summary:
      'Closed-door hospital visit to the pediatric wing \u2014 photos, gifts, and a ghost-trap demo in the atrium.',
    category: 'appearance',
    status: 'tentative',
    tags: ['Hospital', 'Private'],
  },
  {
    _id: 'e5',
    title: 'Lancaster Comic Con',
    slug: { _type: 'slug', current: 'lancaster-comic-con-2026' },
    startsAt: '2026-08-22T10:00:00-04:00',
    endsAt: '2026-08-23T17:00:00-04:00',
    location: 'Lancaster Convention Center',
    city: 'Lancaster',
    state: 'PA',
    summary:
      'Vendor table + Ecto-1 photo ops. Come say hi, grab a patch, and donate to a good cause.',
    category: 'convention',
    costToAttend: '$20/day',
    status: 'confirmed',
    tags: ['Con', 'Merch', 'Ecto-1'],
  },
  {
    _id: 'e6',
    title: 'State College Holiday Parade',
    slug: { _type: 'slug', current: 'state-college-holiday-parade-2026' },
    startsAt: '2026-11-21T17:00:00-05:00',
    location: 'Allen Street',
    city: 'State College',
    state: 'PA',
    summary:
      'Ecto-1 in full holiday lights. Toys for Tots collection along the route.',
    category: 'parade',
    costToAttend: 'Free',
    status: 'confirmed',
    tags: ['Holiday', 'Parade', 'Toys for Tots'],
  },
];

export const mockPastEvents: Event[] = [
  {
    _id: 'pe1',
    title: 'Merakey Family Fun Day 2025',
    slug: { _type: 'slug', current: 'merakey-family-fun-day-2025' },
    startsAt: '2025-09-20T11:00:00-04:00',
    location: 'Merakey School Enola Campus',
    city: 'Enola',
    state: 'PA',
    summary:
      'Full-day family festival. Busters ran PKE treasure hunts and a trap-toss game. $4,800 raised for the Merakey School art room rebuild.',
    category: 'charity',
    tags: ['Merakey', 'Family'],
  },
  {
    _id: 'pe2',
    title: 'Hershey Halloween Parade 2025',
    slug: { _type: 'slug', current: 'hershey-halloween-parade-2025' },
    startsAt: '2025-10-18T18:30:00-04:00',
    location: 'Chocolate Ave.',
    city: 'Hershey',
    state: 'PA',
    summary:
      'Ecto-1 lit up Chocolate Ave. with a six-buster crew + walking Slimer. An estimated 40,000 spectators.',
    category: 'parade',
    tags: ['Parade', 'Ecto-1', 'Halloween'],
  },
  {
    _id: 'pe3',
    title: 'Shining Stars Benefit Gala 2025',
    slug: { _type: 'slug', current: 'shining-stars-gala-2025' },
    startsAt: '2025-04-12T18:00:00-04:00',
    location: 'Liberty Mountain Resort',
    city: 'Fairfield',
    state: 'PA',
    summary:
      'Black-tie gala appearance. Silent-auctioned a signed replica trap \u2014 $2,400 to Shining Stars. Yes, we wore the packs with the tux.',
    category: 'charity',
    tags: ['Gala', 'Charity'],
  },
  {
    _id: 'pe4',
    title: 'Lancaster Comic Con 2024',
    slug: { _type: 'slug', current: 'lancaster-comic-con-2024' },
    startsAt: '2024-08-25T10:00:00-04:00',
    location: 'Lancaster Convention Center',
    city: 'Lancaster',
    state: 'PA',
    summary:
      'Vendor booth + photo ops. First year hosting the trap-toss booth. Raised $1,100 for Toys for Tots.',
    category: 'convention',
    tags: ['Con', 'Comic Con'],
  },
  {
    _id: 'pe5',
    title: 'Mechanicsburg Jubilee Day 2024',
    slug: { _type: 'slug', current: 'mechanicsburg-jubilee-2024' },
    startsAt: '2024-06-20T10:00:00-04:00',
    location: 'Main Street',
    city: 'Mechanicsburg',
    state: 'PA',
    summary:
      'PA\u2019s biggest one-day street fair. Ecto-1 on display, meet-and-greets all afternoon.',
    category: 'community',
    tags: ['Street Fair'],
  },
  {
    _id: 'pe6',
    title: 'Penn State THON 2024',
    slug: { _type: 'slug', current: 'penn-state-thon-2024' },
    startsAt: '2024-02-17T09:00:00-05:00',
    location: 'Bryce Jordan Center',
    city: 'University Park',
    state: 'PA',
    summary:
      '46-hour dance marathon appearance alongside Four Diamonds families. Ecto-1 was on the floor.',
    category: 'charity',
    tags: ['THON', 'Four Diamonds'],
  },
];

export const mockTeam: Member[] = [
  {
    _id: 'm1',
    name: 'Ray Delaney',
    slug: { _type: 'slug', current: 'ray-delaney' },
    role: 'Commanding Officer / Founder',
    callSign: 'Venkman-1',
    joinedYear: 2009,
    bio: 'Ray started the Central PA crew in his garage in 2009 with one hand-built pack and a borrowed Crown Vic. Now he runs a crew of 14 and still does most of the welding.',
    gear: ['Proton Pack', 'Neutrona Wand', 'PKE Meter', 'Ghost Trap'],
    favoriteGhost: 'Library Ghost',
    isFounder: true,
    isActive: true,
  },
  {
    _id: 'm2',
    name: 'Dana Chen',
    slug: { _type: 'slug', current: 'dana-chen' },
    role: 'Operations Officer',
    callSign: 'Spengler-2',
    joinedYear: 2011,
    bio: 'Runs logistics, bookings, and \u2014 most importantly \u2014 the Ecto-1\u2019s very particular restoration schedule. Don\u2019t touch the siren.',
    gear: ['Proton Pack', 'Ecto-Goggles', 'Trap Cart'],
    favoriteGhost: 'Slimer',
    isActive: true,
  },
  {
    _id: 'm3',
    name: 'Miguel Ortiz',
    slug: { _type: 'slug', current: 'miguel-ortiz' },
    role: 'Fabrication Lead',
    callSign: 'Zeddemore-3',
    joinedYear: 2014,
    bio: 'Builds every pack, every trap, and every bit of lighting in the crew. Day job: HVAC tech. Garage: a full-on containment unit replica.',
    gear: ['Custom Proton Pack', 'Ghost Trap', 'Wall Scanner'],
    favoriteGhost: 'Stay-Puft',
    isActive: true,
  },
  {
    _id: 'm4',
    name: 'Priya Kapoor',
    slug: { _type: 'slug', current: 'priya-kapoor' },
    role: 'Medic & Safety Officer',
    callSign: 'Stantz-4',
    joinedYear: 2018,
    bio: 'ER nurse by day. Keeps us hydrated, buckled in, and in character. Also the best at kid interactions on the crew.',
    gear: ['Proton Pack', 'Field Med Kit', 'PKE Meter'],
    favoriteGhost: 'Class 3 Vapor',
    isActive: true,
  },
  {
    _id: 'm5',
    name: 'Jordan Walsh',
    slug: { _type: 'slug', current: 'jordan-walsh' },
    role: 'Media & Engagement',
    callSign: 'Tully-5',
    joinedYear: 2020,
    bio: 'Photographer, videographer, and the one who finally got our Instagram over 10K. Also flies a mean drone over parade routes.',
    gear: ['Camera Rig', 'Drone', 'Trap (off-duty)'],
    favoriteGhost: 'Vigo',
    isActive: true,
  },
  {
    _id: 'm6',
    name: 'Sam Reeves',
    slug: { _type: 'slug', current: 'sam-reeves' },
    role: 'Rookie Technician',
    callSign: 'Phoebe-6',
    joinedYear: 2023,
    bio: 'Freshly trained, freshly certified. Can strip a pack down to the bones and back together in 22 minutes flat.',
    gear: ['Proton Pack', 'PKE Meter'],
    favoriteGhost: 'Muncher',
    isActive: true,
  },
];

export const mockGallery: GalleryImage[] = Array.from({ length: 12 }).map((_, i) => ({
  _id: `g${i + 1}`,
  title: `Archive frame ${String(i + 1).padStart(2, '0')}`,
  image: imgPlaceholder(`gallery-${i}`, `Gallery image ${i + 1}`),
  caption: [
    'Ecto-1 rolling down Front Street at dusk.',
    'Miguel\u2019s backyard pack-building session, 2024.',
    'Kid mid-scream getting handed a replica trap.',
    'Dana firing a full proton stream in slow motion.',
    'Priya high-fiving the entire pediatric wing.',
    'Pre-parade safety check. Every. Single. Time.',
    'Ray explaining gear specs to the world\u2019s most patient 8-year-old.',
    'Jordan\u2019s drone shot over the Hershey parade route.',
    'Slimer takes the mic at Lancaster Comic Con.',
    'Full crew shot at the Shining Stars Gala.',
    'The bench seat. Chewed bubble gum included.',
    'Containment unit test \u2014 it held. Again.',
  ][i],
  tags: [
    i % 2 === 0 ? 'Ecto-1' : 'Gear',
    i % 3 === 0 ? 'Parade' : 'Crew',
  ].filter(Boolean),
}));

export const mockPosts: Post[] = [
  {
    _id: 'p1',
    title: 'Inside the Ecto-1 Restoration: 8 Months, 3 Transmissions, 1 Siren That Won\u2019t Quit',
    slug: { _type: 'slug', current: 'ecto-1-restoration' },
    excerpt:
      'When the Ecto-1 went in for its off-season tune-up, we thought we\u2019d be out in six weeks. Reader, we were not.',
    publishedAt: '2026-03-18T09:00:00-04:00',
    author: { name: 'Jordan Walsh', role: 'Media & Engagement' },
    tags: ['Behind the scenes', 'Ecto-1'],
  },
  {
    _id: 'p2',
    title: 'We Raised $120,000 for Central PA. Here\u2019s Where It Went.',
    slug: { _type: 'slug', current: '120k-milestone' },
    excerpt:
      'Fifteen years, four core charity partners, and a spreadsheet we are surprisingly proud of.',
    publishedAt: '2026-02-01T09:00:00-05:00',
    author: { name: 'Dana Chen', role: 'Operations Officer' },
    tags: ['Milestone', 'Charity'],
  },
  {
    _id: 'p3',
    title: 'How We Build a Proton Pack (Without Blowing the Garage Up)',
    slug: { _type: 'slug', current: 'proton-pack-build' },
    excerpt:
      'A full parts list, wiring diagram, and the one thing that nearly cost Miguel an eyebrow in 2019.',
    publishedAt: '2025-12-02T09:00:00-05:00',
    author: { name: 'Miguel Ortiz', role: 'Fabrication Lead' },
    tags: ['Gear', 'Build logs'],
  },
  {
    _id: 'p4',
    title: 'New Rookie Class Just Strapped In',
    slug: { _type: 'slug', current: 'rookie-class-2025' },
    excerpt:
      'Welcome Sam Reeves to the crew. Certification complete, pack tuned, Slimer warned.',
    publishedAt: '2025-10-10T09:00:00-04:00',
    author: { name: 'Ray Delaney', role: 'Commanding Officer' },
    tags: ['Team', 'Announcement'],
  },
];

export const mockFaqs: FAQ[] = [
  {
    _id: 'f1',
    question: 'Do you charge for appearances?',
    answer: [
      {
        _type: 'block',
        _key: 'a',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's',
            marks: [],
            text: 'For non-profit events and charity fundraisers, no \u2014 but we always pass a donation bucket. For private events and sponsored appearances, we charge a travel/appearance fee that is split 50% to our charity partners.',
          },
        ],
      },
    ],
    category: 'Booking',
  },
  {
    _id: 'f2',
    question: 'How far will you travel?',
    answer: [
      {
        _type: 'block',
        _key: 'a',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's',
            marks: [],
            text: 'Anywhere in Pennsylvania, southern NY, northern MD, DE, and eastern OH. If you\u2019re further out, reach out anyway \u2014 we love a road trip.',
          },
        ],
      },
    ],
    category: 'Booking',
  },
  {
    _id: 'f3',
    question: 'Can we take the Ecto-1 for a photo op?',
    answer: [
      {
        _type: 'block',
        _key: 'a',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's',
            marks: [],
            text: 'Absolutely, and we encourage it \u2014 just no climbing on the hood and please don\u2019t touch the roof rack. It\u2019s wired.',
          },
        ],
      },
    ],
    category: 'Events',
  },
  {
    _id: 'f4',
    question: 'How do I join the crew?',
    answer: [
      {
        _type: 'block',
        _key: 'a',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's',
            marks: [],
            text: 'We onboard rookies once a year, usually in February. You\u2019ll attend three ride-alongs before full certification. Apply via the contact form.',
          },
        ],
      },
    ],
    category: 'About',
  },
  {
    _id: 'f5',
    question: 'Where does the money go?',
    answer: [
      {
        _type: 'block',
        _key: 'a',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's',
            marks: [],
            text: 'All net proceeds go to our charity partners \u2014 Merakey, Shining Stars, Four Diamonds, and Toys for Tots. Full books are open on request.',
          },
        ],
      },
    ],
    category: 'Donations',
  },
  {
    _id: 'f6',
    question: 'Are the proton packs real?',
    answer: [
      {
        _type: 'block',
        _key: 'a',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 's',
            marks: [],
            text: 'Depends on what you mean by real. Fully functional, hand-built, LED-lit, totally screen-accurate? Yes. Actually able to contain a free-roaming Class 5? Ask us after the next sighting.',
          },
        ],
      },
    ],
    category: 'Costumes & Props',
  },
];
