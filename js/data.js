/* Johans Medical College Portal — institution content and seed reference data */
const APP = {
  name: 'Johans Medical College Portal',
  school: 'JOHANS MEDICAL AND HEALTH SCIENCE TRAINING INSTITUTE',
  short: 'JMHSTI',
  version: '2.0.1',
  build: '28 November 2026',
  domain: 'www.johansmedicalcollege.ac.ke',
  websiteUrl: 'https://www.johansmedicalcollege.ac.ke',
  supportEmail: 'dianagesare79@gmail.com',
  supportPhone: '+25411906352',
  supportPhoneDisplay: '+25411906352',
  supportPhoneSecond: '+254141797592',
  supportPhoneSecondDisplay: '+254141797592',
  officeEmail: 'info@johansmedicalcollege.ac.ke',
  officePhone: '+254739216209',
  officePhoneDisplay: '+254739216209',
  officePhoneTel: '+254739216209',
  officePhoneSecond: '+254742451676',
  address: 'P.O Box 243-40100 Kisumu',
  location: 'Tom Mboya Estate, opposite Kenya Breweries Limited, along Pamba Road, Gate 2, Kisumu'
};

const CONTENT = {
  about: 'Johans Medical College is a TVETA-registered training institute in Kisumu offering practical programmes in health sciences and social sciences. Programmes are examined by KNEC and TVET CDACC, with short skills courses offered by the institute.',
  purpose: 'To train competent, ethical and employable health and social science professionals who improve lives in their communities through accessible, practical and accredited education at our Kisumu Main Campus.',
  mission: 'To provide quality, accessible and practical education in health and social sciences through competent staff, modern learning resources, industry partnerships and a learner-centred environment.',
  vision: 'To be a leading centre of excellence in health sciences training, recognised for producing skilled, compassionate and innovative professionals.',
  objectives: [
    'Deliver accredited, competency-based programmes in health and social sciences.',
    'Equip learners with practical skills through laboratories, clinical exposure and attachment.',
    'Promote research, innovation, digital literacy and lifelong learning among students and staff.',
    'Instil professional ethics, integrity and compassionate service in every graduate.',
    'Widen access to training through full-time, distance and online study modes.',
    'Work with examining bodies, employers and communities to keep training relevant and responsive.'
  ],
  values: [
    { name: 'Integrity', text: 'We uphold honesty, fairness and accountability in all that we do.' },
    { name: 'Excellence', text: 'We pursue high standards in teaching, assessment and service.' },
    { name: 'Compassion', text: 'We put the wellbeing of our learners and communities first.' },
    { name: 'Innovation', text: 'We embrace practical solutions, technology and continuous improvement.' },
    { name: 'Inclusivity', text: 'We create opportunities for learners from all backgrounds.' }
  ],
  intakes: 'January · May · September',
  modes: ['Full Time', 'Distance', 'Online'],
  requirements: ['Application form', 'Academic certificates', 'Registration fee: Ksh. 1,000'],
  germanyInternship: 'Explore international practical exposure through Johans internship opportunities in Germany. Ask admissions about eligibility, available placements and application requirements.',
  terms: [
    { title: '1. Acceptance of terms', text: 'By creating an account or signing in to the Johans Medical College Portal you agree to these User Agreement Terms and to the policies of JOHANS MEDICAL AND HEALTH SCIENCE TRAINING INSTITUTE. If you do not agree, do not use the portal.' },
    { title: '2. Accounts and eligibility', text: 'The portal is for registered students, lecturers, student council members and authorised administrators. New student, lecturer and administrator accounts are activated after review by the approving office. You must provide accurate details, keep your password private and never share your account. You are responsible for activity carried out under your account.' },
    { title: '3. Acceptable use', text: 'Use the portal only for lawful academic and institutional purposes. You must not attempt to access another person’s records, disrupt the service, upload malicious content, impersonate any person, or use attendance codes on behalf of another student. Misuse may lead to suspension and disciplinary action.' },
    { title: '4. Academic records', text: 'Marks, results and transcripts are prepared by authorised academic staff. Published results are provisional until confirmed by the College Admin. Transcripts printed from the portal are unofficial unless signed and stamped by the institution. Queries about marks should be raised through the College Admin within the stated period.' },
    { title: '5. Fees and payments', text: 'Fee statements and balances shown in the portal are for guidance. Pay fees through the official M-Pesa Pay Bill 4005367 using your full student name as the account number. Hostel accommodation is paid through the official M-Pesa Buy Goods till 7210328; no account number is required for Buy Goods. Keep your M-Pesa confirmation code and attach a screenshot or supporting document. A payment is only confirmed after the College Admin or Accounts office verifies the transaction reference and proof.' },
    { title: '6. Attendance', text: 'Class sign-in codes are issued by lecturers during a live session. Signing in for another student, sharing a code publicly or falsifying attendance is an academic offence. Lecturers may close a session at any time and correct attendance records.' },
    { title: '7. Privacy and data', text: 'The portal displays only the information needed for academic and administrative purposes. Personal data is handled in line with the institution’s data protection obligations. This demonstration copy stores data locally on your device; a production deployment must use a secure server, access controls and appropriate retention policies.' },
    { title: '8. Notifications and device permissions', text: 'You may enable or disable notifications, location, camera and microphone in Settings. The portal requests device permissions only when you enable the related feature. You can revoke browser-level permissions at any time in your device or browser settings.' },
    { title: '9. Intellectual property', text: 'Course materials, institutional branding, the portal design and its content remain the property of Johans Medical College or their respective owners. You may download your own academic records for personal use. Commercial copying or redistribution is not permitted.' },
    { title: '10. Availability and liability', text: 'The portal is provided on an “as available” basis. The institution aims for reliable service but does not guarantee uninterrupted access. To the extent permitted by law, Johans Medical College is not liable for loss arising from network failures, device problems or unauthorised access caused by poor password practice.' },
    { title: '11. Changes to these terms', text: 'These terms may be updated as the portal develops. Material changes will be announced in the portal. Continued use after an update means you accept the revised terms.' },
    { title: '12. Contact', text: 'For portal support contact ' + APP.supportEmail + ' or call/WhatsApp ' + APP.supportPhoneDisplay + ' / ' + APP.supportPhoneSecondDisplay + '. For admissions and official academic matters contact ' + APP.officeEmail + ', call ' + APP.officePhone + ' or ' + APP.officePhoneSecond + ', or visit ' + APP.domain + '. Postal address: ' + APP.address + '. Physical location: ' + APP.location + '.' }
  ]
};

const DEPARTMENTS = [
  'Department of Health Sciences',
  'Department of Social Sciences'
];

const COURSES = [
  { dept: 'Department of Health Sciences', name: 'Certified Nursing Assistant', duration: '6 Months', grade: 'D-', body: 'NITA/TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Diploma in Orthopedic and Trauma Medicine', duration: '9 Terms', grade: 'C', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Diploma in Perioperative Theater Technology Level 6', duration: '6 Terms', grade: 'C-', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Diploma in Nutrition & Dietetics', duration: '6 Terms', grade: 'C-', body: 'KNDI/KNEC' },
  { dept: 'Department of Health Sciences', name: 'Diploma in Health Records & IT', duration: '9 Terms', grade: 'C', body: 'KNEC/TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Diploma in Home Care Management', duration: '6 Terms', grade: 'C-', body: 'KNEC' },
  { dept: 'Department of Health Sciences', name: 'Diploma in Community Health Level 6', duration: '6 Terms', grade: 'C-', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'German Language all Levels', duration: '3 Terms', grade: 'C-', body: 'KNEC' },
  { dept: 'Department of Health Sciences', name: 'Diploma in Medical Catering', duration: '6 Terms', grade: 'C-', body: 'KNEC' },
  { dept: 'Department of Health Sciences', name: 'Diploma in Mortuary Science', duration: '6 Terms', grade: 'C-', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Diploma in Ophthalmic Technology', duration: '9 Terms', grade: 'C', body: 'KNEC/TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Certificate in Mortuary Science', duration: '3 Terms', grade: 'D+', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Certificate in Orthopedic and Trauma Medicine', duration: '6 Terms', grade: 'C-', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Certificate in Perioperative Theater Technology Level 5', duration: '3 Terms', grade: 'D', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Certificate in Health Service Support', duration: '3 Terms', grade: 'D-', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Certificate in Nutrition and Dietetics', duration: '4 Terms', grade: 'D-', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Certificate in Health Records & IT', duration: '6 Terms', grade: 'C-', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Certificate in Community Health Level 5', duration: '3 Terms', grade: 'D-', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'HIV Counseling & Testing', duration: '3 Terms', grade: 'D', body: 'TVETCDACC' },
  { dept: 'Department of Health Sciences', name: 'Certificate in Home Care Management', duration: '3 Terms', grade: 'D', body: 'KNEC' },
  { dept: 'Department of Health Sciences', name: 'Certificate in Medical Catering', duration: '3 Terms', grade: 'D+', body: 'KNEC' },
  { dept: 'Department of Social Sciences', name: 'Diploma in Community Development & Social Work', duration: '6 Terms', grade: 'C-', body: 'KNEC' },
  { dept: 'Department of Social Sciences', name: 'Diploma in Counseling Psychology', duration: '6 Terms', grade: 'C-', body: 'KNEC' },
  { dept: 'Department of Social Sciences', name: 'Diploma in Community Health Development', duration: '3 Terms', grade: 'C-', body: 'KNEC' },
  { dept: 'Department of Social Sciences', name: 'Certificate in Community Development & Social Work', duration: '3 Terms', grade: 'D', body: 'KNEC' },
  { dept: 'Department of Social Sciences', name: 'Certificate in Community Health and Development', duration: '3 Terms', grade: 'D', body: 'KNEC' },
  { dept: 'Department of Social Sciences', name: 'Bridging per subject', duration: '3 Months', grade: 'C-/D+', body: 'KNEC' },
  { dept: 'Department of Social Sciences', name: 'Basic Life Support/ACLS', duration: '1 Week', grade: '—', body: 'JMHSTI' }
];

const EXAM_BODIES = [
  ['KNEC', 'Kenya National Examinations Council'],
  ['TVETCDACC', 'TVET Curriculum Development, Assessment & Certification Council'],
  ['KNDI', 'Kenya Nutritionists and Dieticians Institute'],
  ['NITA', 'National Industrial Training Authority'],
  ['JMHSTI', 'Johans Medical and Health Science Training Institute']
];

function programmeFee(tuition, examination) {
  return { tuition, examination, library: 700, activity: 800 };
}

const PORTAL_PROGRAMMES = [
  'CNA6M', 'DOT9', 'DPT6', 'DND6', 'DHR9', 'DHM6', 'DCH6', 'DGA3', 'DMC6', 'DMS6',
  'DOP9', 'CMS3', 'COT6', 'CPT5', 'CHS3', 'CND4', 'CHR6', 'CCH5', 'HCT3', 'DHM3',
  'CMC3', 'DCD6', 'DCP6', 'DHD3', 'CCD3', 'CHD3', 'BRG3', 'BLS1'
].map((code, i) => {
  const course = COURSES[i];
  const level = /^(Certificate|Certified|HIV|Basic)/.test(course.name) ? 'Certificate' : (/^Bridging/.test(course.name) ? 'Bridging' : 'Diploma');
  const tuition = level === 'Diploma' ? 18000 : (level === 'Bridging' ? 8000 : 12000);
  return {
    code, name: course.name,
    short: course.name.replace(/^(Diploma in |Certificate in |Certified )/, ''),
    dept: course.dept, duration: course.duration, examBody: course.body, level,
    fee: programmeFee(tuition, level === 'Diploma' ? 2500 : 1500)
  };
});

const UNIT_DEFS = [
  // Community Health — current
  { code: 'CHT101', title: 'Community Health Practice I', credits: 12, programme: 'DCH6', year: 1, lecturer: 'u_lec1', type: 'Core', day: 'Mon', time: '08:00 - 10:00', room: 'LH 1' },
  { code: 'ANA102', title: 'Anatomy & Physiology', credits: 10, programme: 'DCH6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Tue', time: '10:00 - 12:00', room: 'Science Lab 2' },
  { code: 'PHN103', title: 'Public Health & Epidemiology', credits: 10, programme: 'DCH6', year: 1, lecturer: 'u_lec1', type: 'Core', day: 'Wed', time: '08:00 - 10:00', room: 'LH 2' },
  { code: 'COM104', title: 'Communication Skills & Professional Ethics', credits: 6, programme: 'DCH6', year: 1, lecturer: 'u_lec3', type: 'Core', day: 'Thu', time: '14:00 - 16:00', room: 'LH 1' },
  { code: 'ICT105', title: 'Health Informatics', credits: 8, programme: 'DCH6', year: 1, lecturer: 'u_lec1', type: 'Core', day: 'Fri', time: '08:00 - 10:00', room: 'ICT Lab' },
  // Nutrition
  { code: 'NUT201', title: 'Nutrition Science', credits: 10, programme: 'DND6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Mon', time: '10:00 - 12:00', room: 'Nutrition Lab' },
  { code: 'FDS202', title: 'Food Service Systems', credits: 8, programme: 'DND6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Wed', time: '14:00 - 16:00', room: 'Kitchen Lab' },
  { code: 'BIO203', title: 'Biochemistry', credits: 10, programme: 'DND6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Tue', time: '08:00 - 10:00', room: 'Science Lab 1' },
  { code: 'DIE204', title: 'Dietetics Practice', credits: 8, programme: 'DND6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Thu', time: '10:00 - 12:00', room: 'Nutrition Lab' },
  // Mortuary
  { code: 'MOR301', title: 'Mortuary Practice I', credits: 12, programme: 'DMS6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Mon', time: '14:00 - 16:00', room: 'Mortuary Lab' },
  { code: 'ANA302', title: 'Applied Anatomy', credits: 10, programme: 'DMS6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Tue', time: '08:00 - 10:00', room: 'Science Lab 2' },
  { code: 'EMB303', title: 'Embalming Science', credits: 8, programme: 'DMS6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Wed', time: '10:00 - 12:00', room: 'Mortuary Lab' },
  { code: 'OSH304', title: 'Occupational Safety & Ethics', credits: 6, programme: 'DMS6', year: 1, lecturer: 'u_lec3', type: 'Core', day: 'Fri', time: '10:00 - 12:00', room: 'LH 3' },
  // Perioperative
  { code: 'PER401', title: 'Perioperative Practice I', credits: 12, programme: 'DPT6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Mon', time: '08:00 - 10:00', room: 'Theatre Lab' },
  { code: 'ASE402', title: 'Aseptic Technique', credits: 8, programme: 'DPT6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Tue', time: '14:00 - 16:00', room: 'Theatre Lab' },
  { code: 'SUR403', title: 'Surgical Anatomy', credits: 10, programme: 'DPT6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Thu', time: '08:00 - 10:00', room: 'Science Lab 1' },
  { code: 'CSS404', title: 'Central Sterile Services', credits: 8, programme: 'DPT6', year: 1, lecturer: 'u_lec2', type: 'Core', day: 'Fri', time: '10:00 - 12:00', room: 'CSSD Lab' },
  // Counseling
  { code: 'PSY501', title: 'Counseling Theories', credits: 10, programme: 'DCP6', year: 1, lecturer: 'u_lec3', type: 'Core', day: 'Mon', time: '10:00 - 12:00', room: 'LH 4' },
  { code: 'DEV502', title: 'Human Growth & Development', credits: 8, programme: 'DCP6', year: 1, lecturer: 'u_lec3', type: 'Core', day: 'Wed', time: '08:00 - 10:00', room: 'LH 4' },
  { code: 'ETH503', title: 'Professional Ethics in Counseling', credits: 6, programme: 'DCP6', year: 1, lecturer: 'u_lec3', type: 'Core', day: 'Thu', time: '14:00 - 16:00', room: 'LH 2' },
  { code: 'PRA504', title: 'Counseling Practicum I', credits: 12, programme: 'DCP6', year: 1, lecturer: 'u_lec3', type: 'Core', day: 'Fri', time: '08:00 - 12:00', room: 'Clinic' },
  // Archived community health units (for transcripts)
  { code: 'CHT011', title: 'Foundations of Community Health', credits: 10, programme: 'DCH6', year: 1, lecturer: 'u_lec1', type: 'Core', current: false, termCode: '2026-T2', termLabel: 'January – April 2026' },
  { code: 'BIO012', title: 'Human Biology', credits: 10, programme: 'DCH6', year: 1, lecturer: 'u_lec2', type: 'Core', current: false, termCode: '2026-T2', termLabel: 'January – April 2026' },
  { code: 'COM013', title: 'Study Skills & Communication', credits: 6, programme: 'DCH6', year: 1, lecturer: 'u_lec3', type: 'Core', current: false, termCode: '2026-T2', termLabel: 'January – April 2026' },
  { code: 'PHC014', title: 'Primary Health Care', credits: 8, programme: 'DCH6', year: 1, lecturer: 'u_lec1', type: 'Core', current: false, termCode: '2026-T2', termLabel: 'January – April 2026' }
];

const UNITS = UNIT_DEFS.map(u => Object.assign({ current: true, termCode: '2026-T3', termLabel: 'September – December 2026' }, u));

/* End-of-term examination calendar. Papers are generated from the current unit
   allocation so the schedule always matches what is taught this term. No
   programme sits two papers in one session and no venue is double-booked. */
const EXAM_SESSIONS = [
  { start: '09:00', end: '11:00' },
  { start: '11:30', end: '13:30' },
  { start: '14:00', end: '16:00' }
];
const EXAM_VENUES = ['Main Hall', 'LH 1', 'LH 2', 'LH 3', 'Science Lab 1'];
const EXAM_WINDOW = { start: '2026-12-07', end: '2026-12-10', label: '7 – 10 December 2026' };

const EXAM_CALENDAR = (function buildExamCalendar() {
  const days = [];
  const cursor = new Date('2026-12-07T00:00:00');
  while (days.length < 4) {
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) {
      days.push({
        date: `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  const queue = UNITS.filter(u => u.current).map(u => u.code);
  const calendar = [];
  const maxPapersPerSession = 3;
  let slot = 0;
  while (queue.length) {
    const session = EXAM_SESSIONS[slot % EXAM_SESSIONS.length];
    const day = days[Math.floor(slot / EXAM_SESSIONS.length) % days.length];
    const seated = new Set();
    let venue = 0;
    for (let i = 0; i < queue.length && seated.size < maxPapersPerSession;) {
      const unit = UNITS.find(u => u.code === queue[i]);
      if (seated.has(unit.programme)) { i++; continue; }
      queue.splice(i, 1);
      seated.add(unit.programme);
      calendar.push({
        unitCode: unit.code, programme: unit.programme, date: day.date,
        start: session.start, end: session.end,
        venue: EXAM_VENUES[venue++ % EXAM_VENUES.length], type: 'Main exam'
      });
    }
    slot++;
  }
  return calendar;
})();

const HOSTELS = [
  { id: 'HST', name: 'Johans Medical College Hostel', room: 'Shared room', perTerm: 16000, description: 'Shared room with study desk, Wi-Fi and shared washrooms. Meals optional.' }
];

const CAMPUSES = ['Kisumu Main Campus'];
const ALL_CAMPUSES = 'Kisumu Main Campus';

const ADMIN_ROLE_OPTIONS = [
  { code: 'principal', label: 'Principal', office: "Principal's Office" },
  { code: 'secretary', label: 'Secretary', office: 'Secretariat' },
  { code: 'registrar', label: 'Registrar', office: 'Registry' },
  { code: 'admin', label: 'College Admin', office: 'Administration' },
  { code: 'exams_officer', label: 'Exams Officer', office: 'Examinations' },
  { code: 'accounts', label: 'Accounts', office: 'Finance' }
];
const EXEC_ROLE_OPTIONS = [
  { code: 'director', label: 'Director', office: 'Directorate' }
];
const ADMIN_ROLES = ['owner', 'director', 'principal', 'registrar', 'admin', 'exams_officer', 'accounts'];
const EXEC_ROLES = ['director'];
const STAFF_ROLES = ['lecturer', 'secretary'].concat(ADMIN_ROLES);

const APPROVER_BY_ROLE = {
  student: 'admin',
  lecturer: 'director',
  principal: 'director',
  secretary: 'director',
  registrar: 'director',
  admin: 'director',
  exams_officer: 'director',
  accounts: 'director',
  director: 'owner'
};
const ROLE_RANK = {
  owner: 100, director: 90, principal: 85, registrar: 70,
  exams_officer: 65, admin: 60, accounts: 55, lecturer: 40,
  secretary: 35, council: 30, student: 20
};
const ROLE_LABELS = {
  owner: 'System Owner', director: 'Director', principal: 'Principal',
  registrar: 'Registrar', admin: 'College Admin', exams_officer: 'Exams Officer',
  accounts: 'Accounts', lecturer: 'Lecturer', secretary: 'Secretary',
  student: 'Student', council: 'Student Council'
};

function isAdminRole(role) { return ADMIN_ROLES.indexOf(role) !== -1; }
function isExecRole(role) { return EXEC_ROLES.indexOf(role) !== -1; }
function isStaffRole(role) { return STAFF_ROLES.indexOf(role) !== -1; }
function isCampusRole(role) { return isAdminRole(role) && role !== 'owner' && role !== 'director'; }
function canManageCloud(user) {
  return !!user && (user.role === 'owner' || user.role === 'director' || user.role === 'admin' || user.role === 'registrar');
}
function canReviewSubmissions(user) {
  return !!user && ['owner', 'director', 'principal', 'registrar', 'admin', 'exams_officer'].includes(user.role);
}
function canManageFinance(user) {
  return !!user && (user.role === 'admin' || user.role === 'accounts');
}
function canViewAcademics(user) {
  return !!user && ['director', 'principal', 'registrar', 'admin', 'exams_officer'].includes(user.role);
}
function canEditAcademics(user) {
  return !!user && (user.role === 'admin' || user.role === 'registrar');
}
function canManageAssignments(user) {
  return !!user && ['lecturer', 'registrar', 'exams_officer'].includes(user.role);
}
function canManageMarks(user) {
  return !!user && ['lecturer', 'admin', 'registrar', 'exams_officer'].includes(user.role);
}
function canPublishAnnouncements(user) {
  return !!user && user.role !== 'principal' && (isStaffRole(user.role) || user.role === 'council');
}
function canDeleteAnnouncements(user) {
  return canPublishAnnouncements(user) && isAdminRole(user.role) && user.role !== 'owner';
}
function canManageDocuments(user) {
  return !!user && user.role !== 'principal' && isStaffRole(user.role);
}
const TIMETABLE_DOC_SLOTS = {
  class: { label: 'Class timetable', hint: 'Weekly teaching timetable for the term' },
  exam: { label: 'Examination timetable', hint: 'Exam dates, times and venues' }
};
function canPublishTimetable(user) {
  return !!user && ['director', 'registrar', 'admin', 'exams_officer'].includes(user.role);
}
function canPublishResults(user) {
  return !!user && ['lecturer', 'registrar', 'admin', 'exams_officer'].includes(user.role);
}
function roleCodeFromLabel(label) {
  const all = ADMIN_ROLE_OPTIONS.concat(EXEC_ROLE_OPTIONS);
  const found = all.find(r => r.label === label || r.code === label);
  return found ? found.code : null;
}
function roleOffice(role) {
  const found = ADMIN_ROLE_OPTIONS.concat(EXEC_ROLE_OPTIONS).find(r => r.code === role);
  return found ? found.office : 'Administration';
}

const DEFAULT_PAYBILLS = {
  fees: {
    channel: 'paybill',
    paybill: '4005367',
    name: 'Johans Medical College Fees',
    accountMode: 'student-name',
    accountHint: 'Account: the student’s full name, exactly as registered.',
    demo: false
  },
  hostel: {
    channel: 'buygoods',
    paybill: '7210328',
    name: 'Johans Medical College Hostel',
    accountMode: 'none',
    accountHint: 'No account number is needed for Buy Goods.',
    demo: false
  }
};

const STAFF_MEMBERS = [
  { id: 'u_owner', name: 'Office of the Proprietor', role: 'owner', title: 'System Owner', email: 'owner@johansmedicalcollege.ac.ke', phone: '+254739216209', department: 'Ownership', campus: ALL_CAMPUSES },
  { id: 'u_director', name: 'Dr. Joseph Mwangi', role: 'director', title: 'College Director', email: 'director@johansmedicalcollege.ac.ke', phone: '+254739216209', department: 'Directorate', campus: ALL_CAMPUSES },
  { id: 'u_admin', name: 'Dr. Mary Wambui', role: 'admin', title: 'College Admin', email: 'admin@johansmedicalcollege.ac.ke', phone: '+254739216209', department: 'Administration', campus: CAMPUSES[0] },
  { id: 'u_secretary', name: 'Ms. Lucy Njeri', role: 'secretary', title: 'Secretary', email: 'secretary@johansmedicalcollege.ac.ke', phone: '+254739216209', department: 'Secretariat', campus: CAMPUSES[0], staffNo: 'JMH/SEC/001' },
  { id: 'u_council', name: 'Brian Otieno', role: 'council', title: 'Student Council President', email: 'council@johansmedicalcollege.ac.ke', phone: '+254742451676', department: 'Student Council', campus: CAMPUSES[0] },
  { id: 'u_council2', name: 'Faith Wanjiku', role: 'council', title: 'Student Council — Academic Affairs', email: 'academics.council@johansmedicalcollege.ac.ke', phone: '+254742451676', department: 'Student Council', campus: CAMPUSES[0] },
  { id: 'u_lec1', name: 'Ms. Jane Ochieng', role: 'lecturer', title: 'Lecturer, Community Health', email: 'j.ochieng@johansmedicalcollege.ac.ke', phone: '+254739216209', department: 'Department of Health Sciences', campus: CAMPUSES[0], staffNo: 'JMH/LEC/001' },
  { id: 'u_lec2', name: 'Dr. Peter Kamau', role: 'lecturer', title: 'Senior Lecturer, Health Sciences', email: 'p.kamau@johansmedicalcollege.ac.ke', phone: '+254742451676', department: 'Department of Health Sciences', campus: CAMPUSES[0], staffNo: 'JMH/LEC/002' },
  { id: 'u_lec3', name: 'Ms. Grace Achieng', role: 'lecturer', title: 'Lecturer, Social Sciences', email: 'g.achieng@johansmedicalcollege.ac.ke', phone: '+254742451676', department: 'Department of Social Sciences', campus: CAMPUSES[0], staffNo: 'JMH/LEC/003' }
];

const STUDENT_NAMES = [
  ['Alex Mwangi', 'JMHSTI/CH/2026/001'],
  ['Mercy Wanjiru', 'JMHSTI/CH/2026/002'],
  ['Kevin Odhiambo', 'JMHSTI/CH/2026/003'],
  ['Faith Njeri', 'JMHSTI/CH/2026/004'],
  ['Daniel Kiptoo', 'JMHSTI/CH/2026/005'],
  ['Sharon Akinyi', 'JMHSTI/CH/2026/006'],
  ['Brian Mutua', 'JMHSTI/CH/2026/007'],
  ['Cynthia Chebet', 'JMHSTI/CH/2026/008'],
  ['Victor Omondi', 'JMHSTI/CH/2026/009'],
  ['Esther Nyambura', 'JMHSTI/CH/2026/010'],
  ['Joshua Kilonzo', 'JMHSTI/CH/2026/011'],
  ['Lydia Atieno', 'JMHSTI/CH/2026/012']
];

const DEMO_ACCOUNTS = [
  { role: 'student', label: 'Student', identifier: 'JMHSTI/CH/2026/001', password: 'Student@2026' },
  { role: 'lecturer', label: 'Lecturer', identifier: 'j.ochieng@johansmedicalcollege.ac.ke', password: 'Lecturer@2026' },
  { role: 'owner', label: 'Owner', identifier: 'owner@johansmedicalcollege.ac.ke', password: 'Owner@2026' },
  { role: 'director', label: 'Director', identifier: 'director@johansmedicalcollege.ac.ke', password: 'Director@2026' },
  { role: 'admin', label: 'College Admin', identifier: 'admin@johansmedicalcollege.ac.ke', password: 'Admin@2026' },
  { role: 'secretary', label: 'Secretary', identifier: 'secretary@johansmedicalcollege.ac.ke', password: 'Secretary@2026' },
  { role: 'council', label: 'Student Council', identifier: 'council@johansmedicalcollege.ac.ke', password: 'Council@2026' }
];
