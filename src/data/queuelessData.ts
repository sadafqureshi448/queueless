export type ServiceStatus = 'demo' | 'coming-soon';

export interface QueueLessService {
  id: string;
  number: string;
  title: string;
  description: string;
  status: ServiceStatus;
  statusLabel: string;
  availabilityNote: string;
  iconName: 'ticket' | 'calendar' | 'list-ordered' | 'clock' | 'bell';
}

export interface HowItWorksStep {
  number: string;
  title: string;
  detail: string;
  iconName: 'layout-grid' | 'map-pin' | 'ticket' | 'activity';
}

export interface TargetUserGroup {
  id: string;
  title: string;
  description: string;
  iconName: 'hospital' | 'landmark' | 'building' | 'briefcase' | 'users';
}

export interface DemoCategory {
  id: 'hospital' | 'bank' | 'government' | 'service';
  label: string;
  prefix: string;
  avgMinutesPerVisitor: number;
  locations: {
    id: string;
    name: string;
    area: string;
    sampleAhead: number;
  }[];
}

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_modern_queue_1798214067264.jpg',
  clinic: '/src/assets/images/clinic_reception_calm_1798214066289.jpg',
  serviceCenter: '/src/assets/images/service_center_lobby_1798214067123.jpg',
  workspace: '/src/assets/images/startup_team_workspace_1798214066582.jpg',
} as const;

export const SERVICES: QueueLessService[] = [
  {
    id: 'free-token-booking',
    number: '01.',
    title: 'Free Online Token Booking',
    description:
      'Reserve a digital queue token before arriving at the venue. All online token bookings are free initially, with no payment or subscription charges.',
    status: 'demo',
    statusLabel: 'Interactive Demo',
    availabilityNote: 'Free preview below · Live venue rollout coming soon',
    iconName: 'ticket',
  },
  {
    id: 'appointment-scheduling',
    number: '02.',
    title: 'Appointment Scheduling',
    description:
      'Plan visits ahead of time by choosing convenient time slots at participating hospitals, clinics, banks, and offices.',
    status: 'coming-soon',
    statusLabel: 'Coming Soon',
    availabilityNote: 'Planned for a future release',
    iconName: 'calendar',
  },
  {
    id: 'live-queue-tracking',
    number: '03.',
    title: 'Live Queue Position Tracking',
    description:
      'Monitor your position in line from your phone so you know when to step up to the counter instead of waiting in crowded halls.',
    status: 'demo',
    statusLabel: 'Simulated Preview',
    availabilityNote: 'Simulated in demo below · Live sync coming soon',
    iconName: 'list-ordered',
  },
  {
    id: 'estimated-waiting-time',
    number: '04.',
    title: 'Estimated Waiting Time',
    description:
      'View an estimated wait duration based on visitors currently ahead in line so you can organize your day more efficiently.',
    status: 'demo',
    statusLabel: 'Simulated Preview',
    availabilityNote: 'Sample estimate in demo · Real-time data coming soon',
    iconName: 'clock',
  },
  {
    id: 'queue-notifications',
    number: '05.',
    title: 'Queue Status Notifications',
    description:
      'Receive timely alerts when your queue moves forward or your turn is approaching, helping reduce missed tokens.',
    status: 'coming-soon',
    statusLabel: 'Coming Soon',
    availabilityNote: 'SMS and push alerts planned after launch',
    iconName: 'bell',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Choose a Service.',
    detail: 'Pick whether you are visiting a hospital, clinic, bank, government office, or service center.',
    iconName: 'layout-grid',
  },
  {
    number: '02',
    title: 'Select Your Location.',
    detail: 'Find the specific branch or facility you plan to visit before stepping out.',
    iconName: 'map-pin',
  },
  {
    number: '03',
    title: 'Book Your Token.',
    detail: 'Generate your digital token online at no cost. No payment is processed initially.',
    iconName: 'ticket',
  },
  {
    number: '04',
    title: 'Track Your Queue.',
    detail: 'Follow your queue position and estimated wait so you arrive right when your turn nears.',
    iconName: 'activity',
  },
];

export const TARGET_USERS: TargetUserGroup[] = [
  {
    id: 'hospitals',
    title: 'Hospitals and Clinics',
    description:
      'Help patients and caregivers avoid standing in crowded waiting rooms by organizing outpatient and diagnostic queues digitally.',
    iconName: 'hospital',
  },
  {
    id: 'banks',
    title: 'Banks',
    description:
      'Streamline branch traffic for account inquiries, teller services, and customer support desks with structured digital tokens.',
    iconName: 'landmark',
  },
  {
    id: 'government',
    title: 'Government Offices',
    description:
      'Make public counters and citizen documentation offices calmer, clearer, and easier to navigate for every visitor.',
    iconName: 'building',
  },
  {
    id: 'service-centers',
    title: 'Service Centers',
    description:
      'Bring order to telecom desks, utility offices, and maintenance centers where walk-in waiting lines build up quickly.',
    iconName: 'briefcase',
  },
  {
    id: 'individuals',
    title: 'Individuals and Customers',
    description:
      'Save valuable time on everyday errands by booking free tokens online and checking queue progress remotely.',
    iconName: 'users',
  },
];

export const DEMO_CATEGORIES: DemoCategory[] = [
  {
    id: 'hospital',
    label: 'Hospital / Clinic',
    prefix: 'H',
    avgMinutesPerVisitor: 6,
    locations: [
      { id: 'demo-clinic-opd', name: 'Sample Outpatient Clinic (Demo)', area: 'General Consultation Desk', sampleAhead: 4 },
      { id: 'demo-lab', name: 'Sample Diagnostic Desk (Demo)', area: 'Reception Wing', sampleAhead: 3 },
    ],
  },
  {
    id: 'bank',
    label: 'Bank',
    prefix: 'B',
    avgMinutesPerVisitor: 5,
    locations: [
      { id: 'demo-bank-teller', name: 'Sample Branch Counter (Demo)', area: 'Customer Services', sampleAhead: 5 },
      { id: 'demo-bank-desk', name: 'Sample Accounts Desk (Demo)', area: 'Main Lobby', sampleAhead: 2 },
    ],
  },
  {
    id: 'government',
    label: 'Government Office',
    prefix: 'G',
    avgMinutesPerVisitor: 7,
    locations: [
      { id: 'demo-gov-citizen', name: 'Sample Citizen Center (Demo)', area: 'Documentation Counter', sampleAhead: 6 },
      { id: 'demo-gov-info', name: 'Sample Public Help Desk (Demo)', area: 'Ground Floor', sampleAhead: 3 },
    ],
  },
  {
    id: 'service',
    label: 'Service Center',
    prefix: 'S',
    avgMinutesPerVisitor: 4,
    locations: [
      { id: 'demo-service-support', name: 'Sample Walk-in Support (Demo)', area: 'Front Desk', sampleAhead: 4 },
      { id: 'demo-service-billing', name: 'Sample Customer Care (Demo)', area: 'Counter Section', sampleAhead: 2 },
    ],
  },
];
