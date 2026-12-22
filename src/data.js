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
      desktop: { src: 'images/event-checkin-desktop.webp', alt: 'Door check-in screen showing a green Checked in result' },
      phone: { src: 'images/event-checkin-phone.webp', alt: 'Event ticket with a QR code on a phone' },
    },
    links: [
      { label: 'Open live app', href: 'https://cebu-event-checkin.onrender.com' },
      { label: 'View code', href: 'https://github.com/NesteaApple/cebu-event-checkin' },
    ],
    note: 'The live app runs on free hosting and can take up to a minute to wake up.',
  },
  {
    title: 'S.Y.E.N.S.I.Y.A.',
    summary: 'An exam-review web app that turns PDF reviewers into validated multiple-choice quizzes.',
    detail: 'Pilot tested with an institutional client, 3 educators and student users.',
    role: 'Lead full-stack developer, team of 3',
    tech: ['Laravel', 'Livewire 3', 'Tailwind CSS', 'MySQL', 'Three.js'],
    layers: ['interface', 'application', 'data'],
    flow: [
      { layer: 'data', title: 'PDF reviewer', text: 'Study material goes in' },
      { layer: 'application', title: 'Validated questions', text: "Tagged by Bloom's Taxonomy" },
      { layer: 'interface', title: 'Adaptive quiz', text: 'Students review and see progress' },
    ],
    links: [],
    note: 'The code is private.',
  },
  {
    title: 'Sentinel Gateway',
    summary: 'A three-node wireless security network that sends sensor alerts over LoRa radio.',
    detail: 'I led the firmware, circuit wiring and integration, including the cooldown that stops repeated alerts.',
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
