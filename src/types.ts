export type AppView = 'form' | 'summary' | 'source' | 'guidelines';

export interface ApplicationFormData {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  program: string;
  qualification: string;
  institution: string;
  graduationYear: string;
  gpa: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  skills: string[];
  portfolioUrl: string;
  statement: string;
  photoDataUrl: string;
  declaration: boolean;
}

export interface SubmittedApplication extends ApplicationFormData {
  referenceId: string;
  submittedAt: string;
  formattedDob: string;
  formattedAddress: string;
}

export const PROGRAMS = [
  'B.S. Computer Science',
  'M.S. Software Engineering',
  'M.S. Data Science & Analytics',
  'Full-Stack Web Engineering Diploma',
  'Cybersecurity & Cloud Systems Certificate',
  'Human-Computer Interaction Program',
] as const;

export const QUALIFICATIONS = [
  'High School Diploma / Higher Secondary',
  'Associate Degree / Polytechnic Diploma',
  "Bachelor's Degree (B.S. / B.E. / B.Tech / B.A.)",
  "Master's Degree (M.S. / M.E. / M.Tech / M.A.)",
  'Doctoral / Post-Graduate Research',
] as const;

export const GENDER_OPTIONS = [
  'Female',
  'Male',
  'Non-binary',
  'Prefer not to say',
] as const;

export const SKILL_OPTIONS = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'jQuery',
  'PHP',
  'SQL / MySQL',
  'React',
  'Python',
  'Git & GitHub',
  'Cloud Deployment',
] as const;

export const EMPTY_FORM_DATA: ApplicationFormData = {
  fullName: '',
  email: '',
  phone: '',
  dob: '',
  gender: '',
  program: '',
  qualification: '',
  institution: '',
  graduationYear: '',
  gpa: '',
  street: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
  skills: [],
  portfolioUrl: '',
  statement: '',
  photoDataUrl: '',
  declaration: false,
};

export const SAMPLE_FORM_DATA: ApplicationFormData = {
  fullName: 'Ananya Deshmukh',
  email: 'ananya.deshmukh@example.edu',
  phone: '+1 (415) 555-0194',
  dob: '2004-05-14',
  gender: 'Female',
  program: 'M.S. Software Engineering',
  qualification: "Bachelor's Degree (B.S. / B.E. / B.Tech / B.A.)",
  institution: 'Pacific Institute of Technology',
  graduationYear: '2026',
  gpa: '3.88 / 4.00',
  street: '410 Alderbrook Terrace, Apt 4B',
  city: 'Seattle',
  state: 'Washington',
  postalCode: '98109',
  country: 'United States',
  skills: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'PHP', 'SQL / MySQL'],
  portfolioUrl: 'https://example.edu/ananya-deshmukh',
  statement:
    'During my undergraduate studies in Computer Science, I designed accessible web portals and server-rendered registration systems using PHP, MySQL, and jQuery. I am applying to the Software Engineering program to deepen my expertise in distributed web architecture, secure application design, and cloud deployment practices.',
  photoDataUrl: '',
  declaration: true,
};
