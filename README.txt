JOHANS MEDICAL AND HEALTH SCIENCE TRAINING INSTITUTE
Johans Medical College Portal
Release 2.0.1 - 28 November 2026

START HERE
1. Extract the complete ZIP file, keeping all folders and files together.
2. For a quick local preview, double-click index.html and use Microsoft Edge or Google Chrome.
3. For an installable app with offline support, upload the contents of this folder to the college's HTTP/HTTPS hosting. Open the site once online, then use the browser menu and choose "Install app" or "Add to Home screen".
4. The service worker caches the portal after the first online visit. Without cloud sync, each browser/device keeps its own local records.

IMPORTANT BEFORE LIVE USE
- The included accounts, students, units, marks and payments are sample data.
- Sign in and change every sample password in Settings before real use.
- Replace sample records with real college data through the portal's administration desks.
- Use HTTPS for production and configure cloud sync if records must be shared between devices.

SAMPLE SIGN-IN ACCOUNTS
System Owner: owner@johansmedicalcollege.ac.ke / Owner@2026
Director: director@johansmedicalcollege.ac.ke / Director@2026
College Admin: admin@johansmedicalcollege.ac.ke / Admin@2026
Secretary: secretary@johansmedicalcollege.ac.ke / Secretary@2026
Lecturer: j.ochieng@johansmedicalcollege.ac.ke / Lecturer@2026
Student: alex.mwangi@student.johansmedicalcollege.ac.ke / Student@2026

ROLE AND APPROVAL WORKFLOW
- Administrative registration offers Principal, Secretary, Registrar, College Admin, Exams Officer and Accounts.
- The Owner approves only the Director.
- The Director approves Principal, Secretary, Registrar, College Admin, Exams Officer, Accounts and Lecturers.
- The College Admin approves students. Only one College Admin account is allowed; only rejected or removed accounts free the slot.
- The Director may suspend, activate or remove lecturers only; the Director cannot suspend, activate or remove administrators.
- The Principal has read-only institutional oversight.
- The Registrar can edit academic settings and manage marks.
- The Exams Officer manages marks, assignments, timetables and results.
- The Secretary alone operates student check-in, check-out and biometric registration.
- The College Admin and Accounts offices manage payments, fees, balances and hostel requests.

LECTURER UNITS
1. A lecturer signs in and opens My units.
2. The lecturer enters the unit code, title, credits, programme, semester, weekday, time and room.
3. The portal selects active students with the same programme, semester/year and Kisumu Main Campus automatically.
4. The new unit appears on the lecturer's timetable and in the selected students' unit lists.

PAYMENTS AND PROOF
- Fees Pay Bill: 4005367.
- Account: the student's full name exactly as registered, with no K- prefix.
- Hostel Buy Goods till: 7210328; no account number is required.
- A student must attach a screenshot or supporting image/PDF before the Send option opens.
- The portal also rejects proof-less payments in the data layer.
- The College Admin or Accounts office verifies the payment and proof before the balance updates.

COLLEGE CONFIGURATION
- Campus: Kisumu Main Campus only.
- Location: Tom Mboya Estate, opposite Kenya Breweries Limited, along Pamba Road, Gate 2, Kisumu.
- Postal address: P.O Box 243-40100 Kisumu.
- Admissions email: info@johansmedicalcollege.ac.ke
- College phones: +254739216209 / +254742451676
- Website: www.johansmedicalcollege.ac.ke
- All 28 courses from the Johans flyer are available in the programme lists.
- The About/Admissions content includes TVETA registration, Full Time/Distance/Online modes, admission requirements, hostels and Germany internship information.

OPTIONAL CLOUD SYNC
- The server folder contains the optional MongoDB sync server. It requires Node.js 18+ and MongoDB on the ICT computer.
- Follow server/README.md to install and start it.
- In the portal, an authorised administrator opens Document vault > Cloud sync and enters the server address.
- The optional sync server has no end-user login. Keep it on a trusted college LAN, or place it behind HTTPS and access controls; do not expose it directly to the internet.
- supabase-setup.sql is provided as an alternative Supabase setup.

PORTAL SUPPORT
Email: dianagesare79@gmail.com
Phone/WhatsApp: +25411906352 / +254141797592

RELEASE CONTENTS
- index.html, manifest.webmanifest and sw.js: portal entry point and installable/offline app files.
- css/ and js/: portal code.
- assets/: Johans logo and PWA icons.
- server/: optional MongoDB sync server and its instructions.
- supabase-setup.sql: optional Supabase database setup.
- README.txt: this guide.
