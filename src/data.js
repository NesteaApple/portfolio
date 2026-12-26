// All portfolio content lives here. To add a project, add one object to `projects`.

export const layers = [
  { id: 'interface', name: 'Interface', role: 'What people see and touch',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Three.js', 'Flutter'] },
  { id: 'application', name: 'Application', role: 'The rules that make it work',
    skills: ['PHP', 'Laravel', 'Livewire', 'Filament', 'RESTful APIs', 'Git and GitHub'] },
  { id: 'data', name: 'Data', role: 'What it remembers',
    skills: ['MySQL', 'SQLite', 'PostgreSQL'] },
  { id: 'hardware', name: 'Hardware and networks', short: 'Hardware', role: 'What it all runs on',
    skills: ['ESP32', 'Arduino', 'LoRa', 'Windows Server', 'Active Directory', 'DHCP and DNS', 'Cisco Packet Tracer', 'PC and network troubleshooting'] },
];

export const projects = [
  {
    title: 'Cebu Event Check-in',
    summary: 'Event registration with QR tickets. Attendees register on their phones, and door staff scan them in with a camera.',
    detail: 'The server decides who gets the last seat, so two people registering at the same moment can never both take it.',
    role: 'Solo project',
    tech: ['Laravel', 'Tailwind CSS', 'PostgreSQL', 'SQLite', 'Docker'],
    layers: ['interface', 'application', 'data'],
    images: {
      desktop: { src: 'images/event-checkin-desktop.webp', width: 1600, height: 900, alt: 'Door check-in screen showing a green Checked in result' },
      phone: { src: 'images/event-checkin-phone.webp', width: 390, height: 844, alt: 'Event ticket with a QR code on a phone' },
    },
    links: [
      { label: 'Open live app', href: 'https://cebu-event-checkin.onrender.com' },
      { label: 'View code', href: 'https://github.com/NesteaApple/cebu-event-checkin' },
    ],
    note: 'The live app runs on free hosting and can take up to a minute to wake up. If you see an error, wait a moment and refresh.',
  },
  {
    title: 'S.Y.E.N.S.I.Y.A.',
    summary: 'An exam-review web app that turns PDF reviewers into validated multiple-choice quizzes.',
    detail: 'Pilot tested with an institutional client, 3 educators and student users.',
    role: 'Lead full-stack developer, team of 3',
    tech: ['Laravel', 'Livewire 3', 'Tailwind CSS', 'MySQL', 'Three.js'],
    layers: ['interface', 'application', 'data'],
    images: {
      desktop: { src: 'images/syensiya-desktop.webp', width: 1366, height: 768, alt: 'SYENSIYA welcome page: Review for scholarship and entrance exams' },
      phone: { src: 'images/syensiya-phone.webp', width: 390, height: 844, alt: 'Practice results on a phone showing 11 of 16 correct' },
    },
    links: [
      { label: 'Open live app', href: 'https://syensiya.site' },
    ],
    note: 'The code is private, and the app needs an account past the welcome page. Screens show test data.',
  },
  {
    title: 'Folio',
    summary: 'A calm Android notebook for subjects, one-line tasks, sub-tasks, notes, links and photos. It works 100% offline.',
    detail: 'Tasks stay short on the board and open into a read-only detail sheet, so nothing changes by accident. Hold and drag to reorder, and back up everything to one .zip file that shows a preview before it restores. It asks for no Android runtime permissions and passes 200+ automated tests.',
    role: 'Solo project',
    tech: ['Flutter', 'Dart', 'SQLite (sqflite)', 'ChangeNotifier', 'Android'],
    layers: ['interface', 'application', 'data'],
    phones: [
      { src: 'images/folio-board-light.webp', width: 560, height: 1245, alt: 'Folio subjects board in the light theme, with one-line tasks grouped by subject' },
      { src: 'images/folio-detail-light.webp', width: 560, height: 1245, alt: 'Folio read-only detail sheet showing a due date, notes and links' },
      { src: 'images/folio-board-dark.webp', width: 560, height: 1245, alt: 'The same Folio subjects board in the dark theme' },
    ],
    links: [
      { label: 'See Folio', href: 'https://nesteaapple.github.io/folio-releases/' },
      { label: 'Release notes', href: 'https://github.com/NesteaApple/folio-releases/releases' },
    ],
    note: 'For Android only. The code is private. The Folio page has install steps and the SHA-256 checksum to verify the download.',
  },
  {
    title: 'Sentinel Gateway',
    summary: 'A three-node wireless security network that sends sensor alerts over LoRa radio, built for difficult terrain.',
    detail: 'Alerts keep moving as long as the nodes can reach each other. I led the firmware, circuit wiring and integration, including the cooldown that stops repeated alerts.',
    role: 'Lead systems developer, team of 6',
    tech: ['C/C++', 'ESP32', 'LoRa', 'GPS', 'HTML/CSS/JS'],
    layers: ['interface', 'application', 'hardware'],
    flow: [
      { layer: 'hardware', title: 'Ultrasonic sensing', text: 'Detects movement' },
      { layer: 'hardware', title: 'LoRa relay with GPS', text: 'Carries the alert and location' },
      { layer: 'interface', title: 'Local Wi-Fi dashboard', text: 'Shows alerts in real time' },
    ],
    links: [],
  },
  {
    title: 'Budget Tracker',
    summary: 'A mobile expense tracker that keeps working without a connection.',
    detail: 'Entries save on the phone first, then sync to the server when the network returns.',
    role: 'Lead full-stack developer, team of 3',
    tech: ['Flutter', 'SQLite', 'Laravel', 'MySQL', 'REST API'],
    layers: ['interface', 'application', 'data'],
    flow: [
      { layer: 'interface', title: 'Add an expense', text: 'Even while offline' },
      { layer: 'data', title: 'Saved on the phone', text: 'SQLite keeps it safe' },
      { layer: 'application', title: 'Synced by the API', text: 'Laravel updates MySQL' },
    ],
    links: [
      { label: 'View app code', href: 'https://github.com/NesteaApple/budget-tracker' },
      { label: 'View API code', href: 'https://github.com/NesteaApple/budget-backend' },
    ],
  },
];

// Contact form delivery (web3forms.com). This access key is meant to be public:
// it can only send messages to the owner's inbox, never read them.
export const contact = {
  email: 'henreaidenrysaludo16@gmail.com',
  accessKey: '6b388544-23d3-4483-9ee5-66e584c94ba5',
};

// Repositories to feature. Language and last update come live from GitHub.
export const github = {
  user: 'NesteaApple',
  repos: [
    { name: 'portfolio', text: 'This website' },
    { name: 'folio-releases', text: 'Folio Android app releases' },
    { name: 'cebu-event-checkin', text: 'Event registration and QR check-in' },
    { name: 'budget-backend', text: 'Budget Tracker API' },
    { name: 'budget-tracker', text: 'Budget Tracker mobile app' },
  ],
};
