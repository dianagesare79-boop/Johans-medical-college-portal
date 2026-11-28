/* Johans Medical College Portal — staff, administration, about and settings views */

function staffUnits(user) {
  if (!user) return [];
  if (user.role === 'lecturer') return DB.unitsForLecturer(user.id);
  return DB.data.units.filter(u => u.current);
}


function markFor(studentId, unitCode) {
  return DB.data.marks.find(m => m.studentId === studentId && m.unitCode === unitCode && m.termCode === DB.data.meta.termCode) || null;
}

function resultSheetCard(unit, user, readOnly) {
  const canPublish = !readOnly && canPublishResults(user);
  const doc = DB.resultSheet(unit.code, user);
  const detail = doc
    ? `${doc.title} · ${fmtDate(doc.createdAt)} · ${documentSizeLabel(doc)}`
    : canPublish ? 'No results sheet uploaded for this unit this term' : 'The lecturer has not uploaded a results sheet for this term yet';
  return `<div class="card doc-slot-card">
    <div class="card-head"><div><h2>Results sheet (PDF)</h2><p class="card-sub">${esc(unit.code)} · ${esc(unit.title)} · ${esc(DB.data.meta.termLabel)}</p></div>${icon('file')}</div>
    <div class="task-list"><div class="task-row doc-slot-row">
      <span class="task-icon">${icon('file')}</span>
      <span class="task-copy"><strong>Signed results sheet</strong><small>${esc(detail)}</small></span>
      <span class="doc-slot-actions">
        ${doc ? `<button type="button" class="btn btn-ghost btn-sm" data-action="document-open" data-document="${doc.id}">${icon('eye')} Open</button>
        <button type="button" class="btn btn-ghost btn-sm" data-action="document-download" data-document="${doc.id}">${icon('download')} Download</button>` : ''}
        ${canPublish ? `<button type="button" class="btn ${doc ? 'btn-ghost' : 'btn-primary'} btn-sm" data-action="results-upload" data-unit="${esc(unit.code)}">${icon('upload')} ${doc ? 'Replace PDF' : 'Upload PDF'}</button>` : ''}
      </span>
    </div></div>
    ${canPublish ? `<p class="page-note">${icon('info')} Upload the signed results sheet as a PDF. It is stored in the vault under “Results” and can be opened by this unit’s students and the examinations office.</p>` : ''}
  </div>`;
}

function renderMarks(user) {
  if (user.role === 'student') return renderResults(user);
  if (!canManageMarks(user) && user.role !== 'director' && user.role !== 'principal') return renderHome(user);
  const readOnly = user.role === 'director' || user.role === 'principal';
  const units = staffUnits(user);
  let selected = units.find(u => u.code === PORTAL_STATE.marks.unitCode);
  if (!selected && units.length) { selected = units[0]; PORTAL_STATE.marks.unitCode = selected.code; }
  if (!selected) return `${pageHead(I18N.t('Marks studio'), 'Enter, randomise and publish results')} <div class="card">${emptyState('marks', 'No units available', 'You need a unit allocation before you can enter marks.')}</div>`;

  const students = DB.studentsForUnit(selected.code);
  const marks = DB.marksForUnit(selected.code, DB.data.meta.termCode);
  const markMap = {};
  marks.forEach(m => { markMap[m.studentId] = m; });
  let rows = students.slice();
  if (PORTAL_STATE.marks.sort === 'name') rows.sort((a, b) => a.name.localeCompare(b.name));
  else if (PORTAL_STATE.marks.sort === 'random' && PORTAL_STATE.marks.order) {
    rows.sort((a, b) => PORTAL_STATE.marks.order.indexOf(a.id) - PORTAL_STATE.marks.order.indexOf(b.id));
  } else rows.sort((a, b) => String(a.admissionNo || '').localeCompare(String(b.admissionNo || '')));
  const publishedCount = students.filter(s => { const m = markMap[s.id]; return m && m.published; }).length;
  const allPublished = students.length > 0 && publishedCount === students.length;
  const anyPublished = publishedCount > 0;
  const programme = programmeFor(selected.programme);

  return `${pageHead(I18N.t('Marks studio'), `${esc(selected.code)} · ${esc(selected.title)} · ${esc(programme.name)}`,
    readOnly
      ? `<span class="chip chip-soft">${icon('eye')} ${user.role === 'principal' ? 'Principal oversight · read only' : 'Directorate oversight · read only'}</span>`
      : `<button type="button" class="btn btn-ghost btn-sm" data-action="marks-export">${icon('download')} CSV</button>
     <button type="button" class="btn btn-ghost btn-sm" data-action="marks-import">${icon('file')} Import CSV</button>
     <button type="button" class="btn btn-ghost btn-sm" data-action="marks-randomize">${icon('sparkles')} ${esc(I18N.t('Randomize marks'))}</button>
     <button type="button" class="btn btn-primary btn-sm" data-action="marks-save">${icon('check')} ${esc(I18N.t('Save marks'))}</button>`)}
  <div class="status-banner ${allPublished ? 'open' : 'closed'}">
    <div class="status-banner-icon">${icon(allPublished ? 'checkCircle' : 'marks')}</div>
    <div><strong>${allPublished ? 'Results are published' : anyPublished ? 'Some results are published' : 'Marks are not published'}</strong><span>${students.length} students registered · ${publishedCount} results published · ${selected.credits} credits</span></div>
    <div class="inline-actions">
      ${readOnly ? '' : `<button type="button" class="btn btn-ghost btn-sm" data-action="marks-randomize-all">${icon('sparkles')} ${esc(I18N.t('Randomize all units'))}</button>
      <button type="button" class="btn ${allPublished ? 'btn-ghost' : 'btn-primary'} btn-sm" data-action="marks-publish" ${marks.length ? '' : 'disabled'}>${icon(allPublished ? 'eye' : 'checkCircle')} ${esc(allPublished ? I18N.t('Unpublish results') : I18N.t('Publish results'))}</button>`}
    </div>
  </div>
  <div class="toolbar">
    <label class="search-field">${icon('search')}<input id="marks-search" type="search" placeholder="${esc(I18N.t('Search') + ' by ' + I18N.t('Admission no.') + ' or name')}" aria-label="Search students"></label>
    <label class="inline-select"><span>${esc(I18N.t('Sort by'))}</span><select id="marks-sort" class="control">
      <option value="admission" ${PORTAL_STATE.marks.sort === 'admission' ? 'selected' : ''}>${esc(I18N.t('Admission no.'))}</option>
      <option value="name" ${PORTAL_STATE.marks.sort === 'name' ? 'selected' : ''}>${esc(I18N.t('Name'))}</option>
      <option value="random" ${PORTAL_STATE.marks.sort === 'random' ? 'selected' : ''}>${esc(I18N.t('Random order'))}</option>
    </select></label>
    <select id="marks-unit" class="control" aria-label="Select unit">${units.map(u => `<option value="${u.code}" ${u.code === selected.code ? 'selected' : ''}>${esc(u.code)} · ${esc(u.title)}</option>`).join('')}</select>
  </div>
  ${resultSheetCard(selected, user, readOnly)}
  <div class="card table-card marks-card">
    <div class="card-head"><div><h2>${esc(selected.title)}</h2><p class="card-sub">Enter CAT 1 (30), CAT 2 (30) and Exam (70). The CAT average plus the exam gives the total out of 100.</p></div><span class="chip chip-soft">${students.length} students</span></div>
    ${students.length ? `<div class="table-wrap"><table class="data-table marks-table">
      <thead><tr><th>Student</th><th>Admission no.</th><th>CAT 1<br><small>/30</small></th><th>CAT 2<br><small>/30</small></th><th>Exam<br><small>/70</small></th><th>Total</th><th>Grade</th></tr></thead>
      <tbody>${rows.map(s => {
        const m = markMap[s.id] || {};
        return `<tr data-search-row data-search-text="${esc((s.name + ' ' + (s.admissionNo || '')).toLowerCase())}" data-student-row="${s.id}">
          <td><span class="person-cell">${avatar(s, 'xs')} <strong>${esc(s.name)}</strong></span></td>
          <td><code class="admission-code">${esc(s.admissionNo || '—')}</code></td>
          <td><input class="mark-input" type="number" min="0" max="30" inputmode="numeric" data-mark-field="cat1" data-student="${s.id}" value="${m.cat1 !== undefined ? m.cat1 : ''}" aria-label="CAT 1 for ${esc(s.name)}" ${readOnly ? 'disabled' : ''}></td>
          <td><input class="mark-input" type="number" min="0" max="30" inputmode="numeric" data-mark-field="cat2" data-student="${s.id}" value="${m.cat2 !== undefined ? m.cat2 : ''}" aria-label="CAT 2 for ${esc(s.name)}" ${readOnly ? 'disabled' : ''}></td>
          <td><input class="mark-input" type="number" min="0" max="70" inputmode="numeric" data-mark-field="exam" data-student="${s.id}" value="${m.exam !== undefined ? m.exam : ''}" aria-label="Exam for ${esc(s.name)}" ${readOnly ? 'disabled' : ''}></td>
          <td><strong class="row-total" data-row-total>${m.total !== undefined ? m.total : '—'}</strong></td>
          <td><span class="grade-pill grade-${m.grade || 'none'}" data-row-grade>${m.grade || '—'}</span></td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>` : emptyState('users', 'No students registered', 'Students who register this unit will appear here for marks entry.')}
  </div>
  <div class="info-grid">
    <div class="info-card">${icon('sparkles')}<div><strong>Randomised marks</strong><p>“${esc(I18N.t('Randomize marks'))}” places a score against every registered student’s admission number or name for this unit. Use “${esc(I18N.t('Randomize all units'))}” to do it across every unit in the programme.</p></div></div>
    <div class="info-card">${icon('eye')}<div><strong>Publication control</strong><p>Students only see marks after you publish. You can unpublish, correct scores and publish again. Publishing sends a portal notification to each registered student.</p></div></div>
    <div class="info-card">${icon('shield')}<div><strong>Academic integrity</strong><p>Marks are provisional until confirmed by the College Admin. Always verify entered scores before publishing results or printing transcripts.</p></div></div>
  </div>`;
}

function renderAcademics(user) {
  if (!canViewAcademics(user)) return renderHome(user);
  const canEdit = canEditAcademics(user);
  const office = user.role === 'registrar' ? 'Registrar’s office'
    : user.role === 'exams_officer' ? 'Examinations office'
      : user.role === 'principal' ? 'Principal’s office'
        : user.role === 'director' ? 'Directorate' : 'College Admin’s office';
  const meta = DB.data.meta;
  const regs = DB.data.registrations.filter(r => r.termCode === meta.termCode);
  return `${pageHead(I18N.t('Academics'), `${office} — ${canEdit ? 'term dates, unit registration window and curriculum' : 'academic overview — curriculum and registration window'}`,
    `<a class="btn btn-ghost btn-sm" href="#/marks">${icon('marks')} ${esc(I18N.t('Marks studio'))}</a>`)}
  <div class="stats-grid">
    ${statCard('Registration window', meta.registrationOpen ? 'Open' : 'Closed', `Deadline ${fmtDate(meta.registrationDeadline)}`, 'calendar', meta.registrationOpen ? 'green' : 'amber')}
    ${statCard('Current units', String(DB.data.units.filter(u => u.current).length), 'Across all programmes', 'book', '')}
    ${statCard('Programmes', String(PORTAL_PROGRAMMES.length), 'With published curricula', 'academics', 'maroon')}
    ${statCard('Registrations', String(regs.length), 'Unit registrations this term', 'approvals', 'green')}
  </div>
  <div class="dash-grid">
    <div class="card">
      <div class="card-head"><div><h2>Unit registration window</h2><p class="card-sub">Changes apply immediately to all students</p></div>${statusBadge(meta.registrationOpen ? 'open' : 'closed')}</div>
      <form data-form="save-academic" class="form-grid two">
        <fieldset class="form-grid two form-span" ${canEdit ? '' : 'disabled'}>
        <label class="field"><span>Academic year</span><input name="academicYear" value="${esc(meta.academicYear)}" required></label>
        <label class="field"><span>Current term label</span><input name="termLabel" value="${esc(meta.termLabel)}" required></label>
        <label class="field"><span>Term code</span><input name="termCode" value="${esc(meta.termCode)}" required></label>
        <label class="field"><span>Registration deadline</span><input name="registrationDeadline" type="date" value="${esc(meta.registrationDeadline)}" required></label>
        <label class="checkline form-span"><input type="checkbox" name="registrationOpen" ${meta.registrationOpen ? 'checked' : ''}> <span>Allow students to register or drop units</span></label>
        <div class="form-span"><button type="submit" class="btn btn-primary" ${canEdit ? '' : 'disabled'}>${icon('check')} ${esc(I18N.t('Save settings'))}</button></div>
        </fieldset>
      </form>
    </div>
    <div class="card">
      <div class="card-head"><div><h2>Programme overview</h2><p class="card-sub">Students and current units</p></div></div>
      <div class="table-wrap"><table class="data-table compact"><thead><tr><th>Programme</th><th>Units</th><th>Students</th></tr></thead>
        <tbody>${PORTAL_PROGRAMMES.map(p => { const st = DB.programmeStats(p.code); return `<tr><td><strong>${esc(p.code)}</strong><small class="cell-sub">${esc(p.short)}</small></td><td>${st.units}</td><td>${st.students}</td></tr>`; }).join('')}</tbody>
      </table></div>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><div><h2>Current curriculum</h2><p class="card-sub">All published units · ${esc(meta.termLabel)}</p></div><span class="chip chip-soft">${DB.data.units.filter(u => u.current).length} units</span></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Code</th><th>Unit</th><th>Programme</th><th>Lecturer</th><th>Schedule</th><th>Registered</th></tr></thead>
      <tbody>${DB.data.units.filter(u => u.current).map(u => { const lec = DB.user(u.lecturer); const count = DB.data.registrations.filter(r => r.unitCode === u.code && r.termCode === meta.termCode).length; return `<tr><td><code class="admission-code">${esc(u.code)}</code></td><td><strong>${esc(u.title)}</strong><small class="cell-sub">${u.credits} credits · ${esc(u.type)}</small></td><td>${esc(u.programme)}</td><td>${esc(lec ? lec.name : '—')}</td><td>${esc(u.day)} ${esc(u.time)}<small class="cell-sub">${esc(u.room)}</small></td><td>${count}</td></tr>`; }).join('')}</tbody>
    </table></div>
  </div>
  <p class="page-note">${icon('info')} New programmes or units can be added by extending the curriculum seed. In a production deployment, these forms would write to a secure academic database.</p>`;
}

/* ---------------- Role home workspaces ---------------- */

function officePendingCard(user, pending) {
  return `<div class="card">
    <div class="card-head"><div><h2>${esc(I18N.t('Pending registrations'))}</h2><p class="card-sub">Accounts awaiting your approval</p></div><a class="card-link" href="#/approvals">${esc(I18N.t('View all'))}</a></div>
    ${pending.length ? `<div class="task-list">${pending.slice(0, 4).map(u => `<div class="task-row">${avatar(u, 'sm')}<span class="task-copy"><strong>${esc(u.name)}</strong><small>${esc(roleLabel(u.role))} · ${esc(u.email)}</small></span><button type="button" class="btn btn-primary btn-xs" data-action="approval-approve" data-user="${u.id}">${esc(I18N.t('Approve'))}</button></div>`).join('')}</div>` : `<div class="inline-success">${icon('checkCircle')} No registrations are waiting for your approval.</div>`}
  </div>`;
}

function renderAdministrativeWorkspaceHome(user) {
  const qa = DB.qualitySnapshot();
  const finance = DB.financeSummary(CAMPUSES[0]);
  const pendingPayments = DB.data.payments.filter(p => p.status === 'pending');
  const pendingBookings = DB.hostelBookingsForCampus(CAMPUSES[0]).filter(b => b.status === 'pending').length;
  const lecturers = DB.data.users.filter(u => u.role === 'lecturer' && u.status === 'active').length;
  const registrations = DB.data.registrations.filter(r => r.termCode === DB.data.meta.termCode).length;
  const workspaces = {
    principal: {
      eyebrow: 'Principal’s office', heading: 'Institutional oversight', heroClass: 'admin-hero',
      description: 'Review academic performance, staffing and institutional service across Kisumu Main Campus.',
      action: { route: 'academics', label: 'Academic overview', icon: 'academics' },
      metric: { label: 'Results published', value: qa.published + '%', note: qa.publishedTotal + ' marks recorded' },
      stats: [
        ['Active students', String(qa.students), CAMPUSES[0], 'graduation', 'green'],
        ['Active staff', String(qa.staff), lecturers + ' lecturers', 'users', ''],
        ['Current units', String(qa.units), DB.data.meta.termLabel, 'book', 'maroon'],
        ['Pending approvals', String(qa.pendingApprovals), 'Across approval offices', 'approvals', qa.pendingApprovals ? 'amber' : '']
      ],
      tools: [
        ['academics', 'Academic overview', 'Curriculum, registration window and programme totals', 'academics'],
        ['users', 'Staff directory', 'Read-only institutional user overview', 'users'],
        ['marks', 'Marks oversight', 'Review published and provisional results', 'marks'],
        ['quality', 'Service quality', 'Attendance, results and operational indicators', 'shield']
      ]
    },
    registrar: {
      eyebrow: 'Registry', heading: 'Academic registration', heroClass: 'admin-hero',
      description: 'Coordinate academic settings, unit registration, records and examination operations.',
      action: { route: 'academics', label: 'Academic settings', icon: 'academics' },
      metric: { label: 'Unit registrations', value: String(registrations), note: DB.data.meta.termLabel },
      stats: [
        ['Unit registrations', String(registrations), 'Current term', 'approvals', 'green'],
        ['Active students', String(qa.students), CAMPUSES[0], 'graduation', ''],
        ['Current units', String(qa.units), 'Published curriculum', 'book', 'maroon'],
        ['Active lecturers', String(lecturers), 'Teaching staff', 'users', '']
      ],
      tools: [
        ['academics', 'Academic settings', 'Term dates and student registration window', 'academics'],
        ['users', 'User directory', 'Read-only student and staff records', 'users'],
        ['marks', 'Marks studio', 'Enter and publish academic results', 'marks'],
        ['assignments', 'Coursework', 'Assignments and submission records', 'clipboard']
      ]
    },
    exams_officer: {
      eyebrow: 'Examinations office', heading: 'Assessment operations', heroClass: 'admin-hero',
      description: 'Manage marks, signed result sheets, coursework and examination timetables.',
      action: { route: 'marks', label: 'Open marks studio', icon: 'marks' },
      metric: { label: 'Submissions to grade', value: String(qa.ungraded), note: 'Across all units' },
      stats: [
        ['Submissions to grade', String(qa.ungraded), 'Coursework queue', 'clipboard', qa.ungraded ? 'amber' : 'green'],
        ['Results published', qa.published + '%', qa.publishedTotal + ' marks recorded', 'chart', 'maroon'],
        ['Current units', String(qa.units), 'Assessment scope', 'book', ''],
        ['Exam papers', String(EXAM_CALENDAR.length), EXAM_WINDOW.label, 'file', 'green']
      ],
      tools: [
        ['marks', 'Marks studio', 'Enter, import and publish results', 'marks'],
        ['assignments', 'Coursework', 'Review assignments and submissions', 'clipboard'],
        ['timetable', 'Timetable & exams', 'Publish timetables and review clashes', 'calendar'],
        ['quality', 'Quality indicators', 'Results publication and assessment trends', 'shield']
      ]
    },
    accounts: {
      eyebrow: 'Finance office', heading: 'Student accounts', heroClass: 'staff-hero',
      description: 'Verify proof-backed M-Pesa payments, set fee balances and manage hostel payment records.',
      action: { route: 'payments', label: 'Payments desk', icon: 'wallet' },
      metric: { label: 'Payments to verify', value: String(pendingPayments.length), note: 'Proof-backed submissions' },
      stats: [
        ['Payments to verify', String(pendingPayments.length), money(pendingPayments.reduce((sum, p) => sum + p.amount, 0)) + ' pending', 'clock', pendingPayments.length ? 'amber' : 'green'],
        ['Verified payments', money(finance.verified), finance.verifiedCount + ' receipts confirmed', 'checkCircle', 'green'],
        ['Outstanding fees', money(Math.max(0, finance.billed - finance.verified)), 'Billed less verified payments', 'wallet', 'maroon'],
        ['Hostel requests', String(pendingBookings), 'Pending review', 'bed', '']
      ],
      tools: [
        ['payments', 'Payments desk', 'Verify receipts and review hostel requests', 'wallet'],
        ['feesdesk', 'Fees desk', 'Student invoices and balances', 'finance'],
        ['finance', 'Finance overview', 'Totals, payment channels and exports', 'chart']
      ]
    }
  };
  const workspace = workspaces[user.role];
  return `${pageHead(`${greeting()}, ${user.name.split(' ')[0]}`, `${workspace.eyebrow} · ${esc(CAMPUSES[0])}`,
    `<a class="btn btn-primary btn-sm" href="#/${workspace.action.route}">${icon(workspace.action.icon)} ${esc(workspace.action.label)}</a>`)}
  <div class="hero-card ${workspace.heroClass}">
    <div class="hero-copy"><span class="eyebrow light">${esc(workspace.eyebrow)}</span><h2>${esc(workspace.heading)}</h2><p>${esc(workspace.description)}</p><div class="hero-actions"><a class="btn btn-light btn-sm" href="#/${workspace.action.route}">${icon(workspace.action.icon)} ${esc(workspace.action.label)}</a><a class="btn btn-outline-light btn-sm" href="#/announcements">${icon('megaphone')} Announcements</a></div></div>
    <div class="hero-metric"><span>${esc(workspace.metric.label)}</span><strong class="smaller">${esc(workspace.metric.value)}</strong><small>${esc(workspace.metric.note)}</small></div>
  </div>
  <div class="stats-grid">${workspace.stats.map(([label, value, note, iconName, tone]) => statCard(label, value, note, iconName, tone)).join('')}</div>
  <div class="dash-grid">
    <div class="card"><div class="card-head"><div><h2>${esc(workspace.eyebrow)} tools</h2><p class="card-sub">Your role-specific portal workspace</p></div>${icon(workspace.action.icon)}</div><div class="stack-actions">${workspace.tools.map(([route, title, detail, iconName]) => `<a class="list-action" href="#/${route}">${icon(iconName)}<span><strong>${esc(title)}</strong><small>${esc(detail)}</small></span>${icon('chevron')}</a>`).join('')}</div></div>
    <div class="card"><div class="card-head"><div><h2>${esc(I18N.t('Announcements'))}</h2><p class="card-sub">Recent notices</p></div><a class="card-link" href="#/announcements">${esc(I18N.t('View all'))}</a></div>${announcementList(user, 3)}</div>
  </div>`;
}

function renderOfficeHome(user) {
  const pending = DB.pendingUsersFor(user);
  const qa = DB.qualitySnapshot();

  if (user.role === 'owner') {
    return `${pageHead(`${greeting()}, ${user.name.split(' ')[0]}`, 'System Owner · Johans portal governance',
      `<a class="btn btn-primary btn-sm" href="#/approvals">${icon('approvals')} Director approvals${pending.length ? ` (${pending.length})` : ''}</a>`)}
    <div class="hero-card admin-hero">
      <div class="hero-copy"><span class="eyebrow light">System owner</span><h2>${esc(APP.school)}</h2><p>You approve only the Director. The Director approves administrative staff and Lecturers; the College Admin approves Students.</p><div class="hero-actions"><a class="btn btn-light btn-sm" href="#/approvals">${icon('approvals')} Review Director</a><a class="btn btn-outline-light btn-sm" href="#/settings">${icon('settings')} Portal settings</a></div></div>
      <div class="hero-metric"><span>Awaiting Director approval</span><strong class="smaller">${pending.length}</strong><small>Owner approval queue</small></div>
    </div>
    <div class="stats-grid">
      ${statCard('Active students', String(qa.students), CAMPUSES[0], 'graduation', 'green')}
      ${statCard('Active staff', String(qa.staff), 'Directorate, administration & lecturers', 'users', '')}
      ${statCard('Current units', String(qa.units), DB.data.meta.termLabel, 'book', 'maroon')}
      ${statCard('Pending approvals', String(qa.pendingApprovals), 'Across approval offices', 'approvals', qa.pendingApprovals ? 'amber' : '')}
    </div>
    <div class="dash-grid">
      ${officePendingCard(user, pending)}
      <div class="card"><div class="card-head"><div><h2>Approval structure</h2><p class="card-sub">Johans access control</p></div>${icon('shield')}</div><div class="qa-list"><div class="qa-row"><span>Owner</span><strong>Director</strong></div><div class="qa-row"><span>Director</span><strong>Administrative staff &amp; Lecturers</strong></div><div class="qa-row"><span>College Admin</span><strong>Student</strong></div><div class="qa-row"><span>Secretary</span><strong>Student check-in & biometrics</strong></div></div></div>
    </div>`;
  }

  if (user.role === 'director') {
    return `${pageHead(`${greeting()}, ${user.name.split(' ')[0]}`, 'Director · Johans institutional oversight',
      `<a class="btn btn-primary btn-sm" href="#/approvals">${icon('approvals')} Staff approvals${pending.length ? ` (${pending.length})` : ''}</a>`)}
    <div class="hero-card admin-hero">
      <div class="hero-copy"><span class="eyebrow light">Directorate</span><h2>${esc(DB.data.meta.termLabel)}</h2><p>${CAMPUSES[0]} · ${qa.students} active students · ${qa.staff} staff · ${qa.units} units. You approve the Principal, Secretary, Registrar, College Admin, Exams Officer, Accounts and Lecturers. You may suspend, reactivate or remove Lecturers only.</p><div class="hero-actions"><a class="btn btn-light btn-sm" href="#/approvals">${icon('approvals')} Approvals</a><a class="btn btn-outline-light btn-sm" href="#/users">${icon('users')} Lecturer access</a><a class="btn btn-outline-light btn-sm" href="#/marks">${icon('marks')} Marks oversight</a></div></div>
      <div class="hero-metric"><span>Attendance</span><strong>${qa.attendance}%</strong>${progress(qa.attendance)}<small>${qa.held} sessions recorded</small></div>
    </div>
    <div class="stats-grid">
      ${statCard('Campus', '1', CAMPUSES[0], 'academics', 'green')}
      ${statCard('Active students', String(qa.students), CAMPUSES[0], 'graduation', '')}
      ${statCard('Awaiting your approval', String(pending.length), 'Administrative staff & Lecturer accounts', 'approvals', pending.length ? 'amber' : '')}
      ${statCard('Results published', qa.published + '%', `${qa.publishedTotal} marks recorded`, 'chart', 'maroon')}
    </div>
    <div class="dash-grid">
      ${officePendingCard(user, pending)}
      <div class="card"><div class="card-head"><div><h2>Directorate tools</h2><p class="card-sub">Oversight and staff management</p></div></div><div class="stack-actions"><a class="list-action" href="#/campuses">${icon('academics')}<span><strong>Campus overview</strong><small>Students, staff and attendance</small></span>${icon('chevron')}</a><a class="list-action" href="#/quality">${icon('shield')}<span><strong>Service quality</strong><small>Academic and operational indicators</small></span>${icon('chevron')}</a><a class="list-action" href="#/users">${icon('users')}<span><strong>Lecturer access</strong><small>Approve, suspend or reactivate lecturers</small></span>${icon('chevron')}</a><a class="list-action" href="#/marks">${icon('marks')}<span><strong>Marks oversight</strong><small>Read-only academic review</small></span>${icon('chevron')}</a></div></div>
    </div>
    <div class="dash-grid"><div class="card"><div class="card-head"><div><h2>${esc(I18N.t('Announcements'))}</h2><p class="card-sub">Recent notices</p></div><a class="card-link" href="#/announcements">${esc(I18N.t('View all'))}</a></div>${announcementList(user, 3)}</div>${leadershipCard(user)}</div>`;
  }

  if (user.role === 'admin') {
    const pendingPay = DB.data.payments.filter(p => p.status === 'pending');
    const bookings = DB.hostelBookingsForCampus(CAMPUSES[0]).filter(b => b.status === 'pending');
    return `${pageHead(`${greeting()}, ${user.name.split(' ')[0]}`, 'College Admin · Kisumu Main Campus',
      `<a class="btn btn-primary btn-sm" href="#/payments">${icon('wallet')} Payments desk${pendingPay.length ? ` (${pendingPay.length})` : ''}</a><a class="btn btn-ghost btn-sm" href="#/feesdesk">${icon('finance')} Fees desk</a>`)}
    <div class="hero-card staff-hero">
      <div class="hero-copy"><span class="eyebrow light">College administration</span><h2>${esc(DB.data.meta.termLabel)}</h2><p>${qa.students} students · ${pending.length} student registrations to approve · ${bookings.length} hostel requests. You verify student fees and manage academic operations.</p><div class="hero-actions"><a class="btn btn-light btn-sm" href="#/approvals">${icon('approvals')} Approve students</a><a class="btn btn-outline-light btn-sm" href="#/users">${icon('users')} Student users</a><a class="btn btn-outline-light btn-sm" href="#/academics">${icon('academics')} Academics</a></div></div>
      <div class="hero-metric"><span>Payments to verify</span><strong class="smaller">${pendingPay.length}</strong><small>Proof-backed M-Pesa submissions</small></div>
    </div>
    <div class="stats-grid">
      ${statCard('Active students', String(qa.students), CAMPUSES[0], 'graduation', 'green')}
      ${statCard('Student registrations', String(pending.length), pending.length ? 'Awaiting your approval' : 'All reviewed', 'approvals', pending.length ? 'amber' : '')}
      ${statCard('Payments to verify', String(pendingPay.length), 'Screenshot or supporting document required', 'wallet', pendingPay.length ? 'amber' : '')}
      ${statCard('Hostel requests', String(bookings.length), 'Pending review', 'bed', 'maroon')}
    </div>
    <div class="dash-grid">
      ${officePendingCard(user, pending)}
      <div class="card"><div class="card-head"><div><h2>${esc(I18N.t('Announcements'))}</h2><p class="card-sub">Recent notices</p></div><a class="card-link" href="#/announcements">${esc(I18N.t('View all'))}</a></div>${announcementList(user, 3)}</div>
    </div>`;
  }

  if (['principal', 'registrar', 'exams_officer', 'accounts'].includes(user.role)) {
    return renderAdministrativeWorkspaceHome(user);
  }

  const today = DB.checkinStatus().date;
  const checkedIn = DB.data.checkins.filter(c => c.date === today && c.checkInAt).length;
  return `${pageHead(`${greeting()}, ${user.name.split(' ')[0]}`, 'Secretary · student attendance at the college gate',
    `<a class="btn btn-primary btn-sm" href="#/checkin">${icon('check')} Check-in desk</a>`)}
  <div class="hero-card council-hero">
    <div class="hero-copy"><span class="eyebrow light">Secretariat</span><h2>${esc(DB.data.meta.termLabel)}</h2><p>You control student check-in, check-out and biometric registration. Other portal roles cannot perform these actions.</p><div class="hero-actions"><a class="btn btn-light btn-sm" href="#/checkin">${icon('check')} Open check-in desk</a><a class="btn btn-outline-light btn-sm" href="#/users">${icon('users')} Student directory</a></div></div>
    <div class="hero-metric"><span>Checked in today</span><strong class="smaller">${checkedIn}</strong><small>of ${qa.students} active students</small></div>
  </div>
  <div class="stats-grid">
    ${statCard('Active students', String(qa.students), CAMPUSES[0], 'graduation', 'green')}
    ${statCard('Checked in today', String(checkedIn), today, 'check', '')}
    ${statCard('Biometric records', String(DB.data.users.filter(u => u.role === 'student' && u.bioCredentialId).length), 'Registered students', 'shield', 'maroon')}
    ${statCard('Open sessions', String(qa.openSessions), 'Class attendance sessions', 'clock', 'amber')}
  </div>
  <div class="dash-grid"><div class="card"><div class="card-head"><div><h2>${esc(I18N.t('Announcements'))}</h2><p class="card-sub">Recent notices</p></div><a class="card-link" href="#/announcements">${esc(I18N.t('View all'))}</a></div>${announcementList(user, 3)}</div>${leadershipCard(user)}</div>`;
}

/* ---------------- Approvals & users ---------------- */

function renderApprovals(user) {
  if (!user || (user.role !== 'owner' && user.role !== 'director' && user.role !== 'admin')) return renderHome(user);
  const pending = DB.pendingUsersFor(user);
  const subtitle = user.role === 'owner' ? 'Director accounts awaiting System Owner approval'
    : user.role === 'director' ? 'Administrative staff and Lecturer accounts awaiting Director approval'
      : `Student accounts for ${CAMPUSES[0]}`;
  const approvedRoles = user.role === 'owner'
    ? ['director']
    : user.role === 'director'
      ? ['lecturer'].concat(ADMIN_ROLE_OPTIONS.map(role => role.code))
      : ['student'];
  const visibleUsers = DB.data.users.filter(u => approvedRoles.indexOf(u.role) !== -1);
  const processed = visibleUsers.filter(u => u.approvedAt || u.rejectedAt).sort((a, b) => new Date(b.approvedAt || b.rejectedAt) - new Date(a.approvedAt || a.rejectedAt)).slice(0, 6);
  return `${pageHead(I18N.t('Approvals'), subtitle,
    `${user.role === 'admin' || user.role === 'director' ? `<a class="btn btn-ghost btn-sm" href="#/users">${icon('users')} ${esc(I18N.t('Users'))}</a>` : ''}`)}
  <div class="stats-grid three">
    ${statCard('Awaiting your approval', String(pending.length), pending.length ? 'Waiting for review' : 'All reviewed', 'approvals', pending.length ? 'amber' : 'green')}
    ${statCard('Active accounts you can see', String(visibleUsers.filter(u => u.status === 'active').length), CAMPUSES[0], 'users', '')}
    ${statCard('Rejected', String(visibleUsers.filter(u => u.status === 'rejected').length), 'In your approval scope', 'alert', 'maroon')}
  </div>
  ${pending.length ? `<div class="approval-list">${pending.map(u => `<article class="approval-card">
    <div class="approval-head"><div class="approval-person">${avatar(u)}<div><strong>${esc(u.name)}</strong><span>${esc(roleLabel(u.role))} · registered ${esc(fmtDate(u.createdAt))}</span></div></div>${statusBadge('pending')}</div>
    <div class="approval-details">
      ${u.admissionNo ? detailRow('Admission number', esc(u.admissionNo)) : ''}
      ${u.staffNo ? detailRow('Staff number', esc(u.staffNo)) : ''}
      ${u.programme ? detailRow('Programme', esc(programmeFor(u.programme).name)) : ''}
      ${u.department ? detailRow('Department', esc(u.department)) : ''}
      ${u.campus ? detailRow('Campus', esc(u.campus)) : ''}
      ${detailRow('Email', `<a href="mailto:${esc(u.email)}">${esc(u.email)}</a>`)}
      ${detailRow('Phone', esc(u.phone || '—'))}
    </div>
    <div class="approval-actions">
      <button type="button" class="btn btn-danger-ghost btn-sm" data-action="approval-reject" data-user="${u.id}">${icon('x')} ${esc(I18N.t('Reject'))}</button>
      <button type="button" class="btn btn-primary btn-sm" data-action="approval-approve" data-user="${u.id}">${icon('check')} ${esc(I18N.t('Approve user'))}</button>
    </div>
  </article>`).join('')}</div>` : `<div class="card">${emptyState('approvals', 'All caught up', 'There are no registrations waiting for your approval. New requests will appear here.')}</div>`}
  <div class="card">
    <div class="card-head"><div><h2>Recently reviewed</h2><p class="card-sub">Latest account decisions</p></div></div>
    ${processed.length ? `<div class="task-list">${processed.map(u => `<div class="task-row">${avatar(u, 'sm')}<span class="task-copy"><strong>${esc(u.name)}</strong><small>${esc(roleLabel(u.role))} · ${esc(u.approvedAt ? 'approved ' + relative(u.approvedAt) : 'rejected ' + relative(u.rejectedAt))}</small></span>${u.status === 'active' ? statusBadge('approved') : statusBadge('rejected')}</div>`).join('')}</div>` : `<p class="muted-text">No accounts have been reviewed yet.</p>`}
  </div>`;
}

function canManageUser(actor, target) {
  if (!actor || !target || actor.id === target.id) return false;
  if (target.status !== 'active' && target.status !== 'suspended') return false;
  if (actor.role === 'admin') return target.role === 'student';
  if (actor.role === 'director') return target.role === 'lecturer';
  return false;
}

function renderUsers(user) {
  if (!['admin', 'director', 'secretary', 'principal', 'registrar'].includes(user.role)) return renderHome(user);
  const readOnly = user.role === 'secretary' || user.role === 'principal' || user.role === 'registrar';
  const allUsers = DB.usersForCampus(CAMPUSES[0]).filter(u => u.status !== 'removed');
  const users = readOnly && user.role !== 'secretary'
    ? allUsers.slice().sort((a, b) => a.name.localeCompare(b.name))
    : allUsers.filter(u => u.role === (user.role === 'director' ? 'lecturer' : 'student')).sort((a, b) => a.name.localeCompare(b.name));
  const counts = user.role === 'secretary' || user.role === 'admin'
    ? { all: users.length, student: users.length, lecturer: 0 }
    : user.role === 'director'
      ? { all: users.length, student: 0, lecturer: users.length }
      : {
        all: users.length,
        student: users.filter(u => u.role === 'student').length,
        lecturer: users.filter(u => u.role === 'lecturer' || u.role === 'secretary').length,
        admin: users.filter(u => isAdminRole(u.role)).length
      };
  const subtitle = user.role === 'secretary' ? `Read-only student directory · ${CAMPUSES[0]}`
    : user.role === 'director' ? `Lecturer accounts · ${CAMPUSES[0]}`
      : user.role === 'admin' ? `Student accounts · ${CAMPUSES[0]}`
        : `Read-only institutional directory · ${CAMPUSES[0]}`;
  return `${pageHead(I18N.t('Users'), subtitle,
    `${!readOnly ? `<button type="button" class="btn btn-ghost btn-sm" data-action="users-import">${icon('upload')} Import CSV</button><button type="button" class="btn btn-ghost btn-sm" data-action="users-export">${icon('download')} Export CSV</button>` : ''}${!readOnly ? `<a class="btn btn-ghost btn-sm" href="#/approvals">${icon('approvals')} ${esc(I18N.t('Approvals'))}</a>` : ''}`)}
  <div class="toolbar">
    <label class="search-field">${icon('search')}<input id="users-search" type="search" placeholder="Search name, email or number" aria-label="Search users"></label>
    ${!readOnly ? `<div class="filter-row" data-user-filters>
      ${[['all', 'All'], ['student', 'Students'], ['lecturer', 'Lecturers']].map(([key, label]) => `<button type="button" class="chip ${key === 'all' ? 'active' : ''}" data-action="user-filter" data-filter="${key}">${esc(label)} <span class="chip-count">${counts[key]}</span></button>`).join('')}
    </div>` : user.role !== 'secretary' ? `<div class="filter-row" data-user-filters>
      ${[['all', 'All'], ['student', 'Students'], ['lecturer', 'Teaching staff'], ['admin', 'Administrators']].map(([key, label]) => `<button type="button" class="chip ${key === 'all' ? 'active' : ''}" data-action="user-filter" data-filter="${key}">${esc(label)} <span class="chip-count">${counts[key]}</span></button>`).join('')}
    </div>` : ''}
  </div>
  <div class="card table-card"><div class="table-wrap"><table class="data-table users-table">
    <thead><tr><th>Name</th><th>Identifier</th><th>Role</th><th>Programme / department</th><th>Status</th><th>Last seen</th><th></th></tr></thead>
    <tbody>${users.map(u => {
      const presence = DB.presenceOf(u.id);
      const identifier = u.admissionNo || u.staffNo || u.email;
      return `<tr data-user-row data-role="${esc(u.role)}" data-role-group="${u.role === 'student' ? 'student' : ['lecturer', 'secretary'].includes(u.role) ? 'lecturer' : isAdminRole(u.role) ? 'admin' : 'other'}" data-search-text="${esc((u.name + ' ' + u.email + ' ' + identifier).toLowerCase())}">
        <td><span class="person-cell">${avatar(u, 'xs')} <strong>${esc(u.name)}</strong>${u.id === user.id ? '<span class="you-tag">You</span>' : ''}</span></td>
        <td><code class="admission-code">${esc(identifier)}</code></td>
        <td><span class="role-pill role-${esc(u.role)}">${esc(roleLabel(u.role))}</span></td>
        <td>${esc(u.programme ? programmeFor(u.programme).short : (u.department || '—'))}</td>
        <td>${statusBadge(u.status === 'active' ? 'active' : u.status)}</td>
        <td>${u.status === 'pending' ? '—' : presence.online ? `<span class="online-text">Online</span>` : (presence.lastSeen ? esc(relative(presence.lastSeen)) : '—')}</td>
        <td class="row-actions"><div class="inline-actions">${canManageUser(user, u) ? `<button type="button" class="btn ${u.status === 'active' ? 'btn-danger-ghost' : 'btn-primary'} btn-xs" data-action="user-toggle" data-user="${u.id}" data-status="${u.status === 'active' ? 'suspended' : 'active'}">${u.status === 'active' ? 'Suspend' : 'Activate'}</button>` : u.status === 'pending' ? `<a class="btn btn-ghost btn-xs" href="#/approvals">Review</a>` : ''}${DB.canRemove(user, u) ? `<button type="button" class="btn btn-danger-ghost btn-xs" data-action="user-remove" data-user="${u.id}">${icon('trash')} Remove</button>` : ''}</div></td>
      </tr>`;
    }).join('')}</tbody>
  </table></div></div>
  <p class="page-note">${icon('shield')} ${user.role === 'director' ? 'You may suspend, reactivate or remove Lecturers only. Administrative staff and the Director cannot be suspended or removed here.' : user.role === 'admin' ? 'You may suspend, reactivate or remove Students only. Lecturers and administrative staff are managed by the Director.' : user.role === 'secretary' ? 'Student check-in and biometric registration remain the Secretary’s responsibility. This student directory is read-only.' : 'This institutional directory is read-only. Account approvals and access changes remain with the Owner, Director and College Admin.'}</p>`;
}

function renderCheckin(user) {
  if (!user || user.role !== 'secretary') return renderHome(user);
  const status = DB.checkinStatus();
  const roster = DB.usersForCampus(user.campus).filter(u => u.role === 'student' && u.status === 'active')
    .slice().sort((a, b) => a.name.localeCompare(b.name));
  const map = {};
  DB.checkinsFor(status.date).forEach(c => { map[c.studentId] = c; });
  const stats = { in: 0, out: 0, late: 0, missing: 0 };
  roster.forEach(s => {
    const c = map[s.id];
    if (!c || !c.checkInAt) { stats.missing++; return; }
    stats.in++;
    if (c.checkOutAt) stats.out++;
    if (c.late) stats.late++;
  });
  const w = status.windows;
  const registered = roster.filter(s => s.bioCredentialId).length;
  return `${pageHead('Check-in desk', `${esc(user.campus)} campus · ${esc(status.date)} · ${esc(status.now)}`,
    `<button type="button" class="btn btn-ghost btn-sm" data-action="checkin-export">${icon('download')} Export CSV</button><button type="button" class="btn btn-primary btn-sm" data-action="checkin-refresh">${icon('refresh')} Refresh</button>`)}
  <div class="stats-grid">
    ${statCard('Checked in', String(stats.in), stats.late + ' late', 'check', 'green')}
    ${statCard('Checked out', String(stats.out), 'gone home', 'logout', '')}
    ${statCard('Not yet in', String(stats.missing), roster.length + ' students on roll', 'clock', stats.missing ? 'amber' : '')}
    ${statCard('Biometric registered', String(registered), 'of ' + roster.length + ' students', 'shield', '')}
  </div>
  <div class="card">
    <div class="card-head"><div><h2>Gate windows</h2><p class="card-sub">You control when self-service is open</p></div>${icon('clock')}</div>
    <div class="payment-list">
      <div class="payment-row">
        <div class="payment-person"><div><strong>Check-in</strong><small>${esc(hmLabel(w.inStart))} – ${esc(hmLabel(w.inEnd))}</small></div></div>
        <div class="payment-ref"><span>Status</span>${status.pausedIn ? '<span class="badge badge-warn">Paused</span>' : status.inOpen ? '<span class="badge badge-success">Open now</span>' : '<span class="chip chip-soft">Closed</span>'}</div>
        <div class="inline-actions"><button type="button" class="btn ${status.pausedIn ? 'btn-primary' : 'btn-danger-ghost'} btn-xs" data-action="checkin-pause" data-kind="in" data-value="${status.pausedIn ? '0' : '1'}">${status.pausedIn ? 'Resume' : 'Pause'}</button></div>
      </div>
      <div class="payment-row">
        <div class="payment-person"><div><strong>Check-out</strong><small>${esc(hmLabel(w.outStart))} – ${esc(hmLabel(w.outEnd))}</small></div></div>
        <div class="payment-ref"><span>Status</span>${status.pausedOut ? '<span class="badge badge-warn">Paused</span>' : status.outOpen ? '<span class="badge badge-success">Open now</span>' : '<span class="chip chip-soft">Closed</span>'}</div>
        <div class="inline-actions"><button type="button" class="btn ${status.pausedOut ? 'btn-primary' : 'btn-danger-ghost'} btn-xs" data-action="checkin-pause" data-kind="out" data-value="${status.pausedOut ? '0' : '1'}">${status.pausedOut ? 'Resume' : 'Pause'}</button></div>
      </div>
      <div class="payment-row">
        <div class="payment-person"><div><strong>Biometric check-in</strong><small>${registered} student(s) registered · students verify with fingerprint/face</small></div></div>
        <div class="payment-ref"><span>Mode</span>${w.biometricRequired ? '<span class="badge badge-success">Required</span>' : '<span class="chip chip-soft">Optional</span>'}</div>
        <div class="inline-actions"><button type="button" class="btn ${w.biometricRequired ? 'btn-danger-ghost' : 'btn-primary'} btn-xs" data-action="checkin-biometric" data-value="${w.biometricRequired ? '0' : '1'}">${w.biometricRequired ? 'Make optional' : 'Require'}</button></div>
      </div>
    </div>
    <form data-form="save-checkin-windows" class="form-grid">
      <label class="field"><span>Check-in from</span><input type="time" name="inStart" value="${esc(w.inStart)}" required></label>
      <label class="field"><span>Check-in until</span><input type="time" name="inEnd" value="${esc(w.inEnd)}" required></label>
      <label class="field"><span>Check-out from</span><input type="time" name="outStart" value="${esc(w.outStart)}" required></label>
      <label class="field"><span>Check-out until</span><input type="time" name="outEnd" value="${esc(w.outEnd)}" required></label>
      <div class="form-span"><button type="submit" class="btn btn-ghost btn-sm">${icon('check')} Save windows</button></div>
    </form>
    <p class="demo-note">${icon('info')} Desk check-ins below override the windows — students' self-service always follows them.</p>
  </div>
  <div class="card">
    <div class="card-head"><div><h2>Record at the desk</h2><p class="card-sub">For students without a working phone or sensor</p></div></div>
    <div class="inline-actions">
      <input id="checkin-adm" class="control" type="text" placeholder="Admission no. e.g. JMHSTI/CH/2026/001" style="flex:1;min-width:220px" autocomplete="off">
      <button type="button" class="btn btn-primary" data-action="checkin-desk-in" data-kind="in">${icon('check')} Check in</button>
      <button type="button" class="btn btn-ghost" data-action="checkin-desk-out" data-kind="out">${icon('logout')} Check out</button>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><div><h2>Biometric registration</h2><p class="card-sub">Enrol a student's fingerprint on this device — they then check in and out with it</p></div>${icon('shield')}</div>
    <div class="inline-actions">
      <input id="bio-adm" class="control" type="text" placeholder="Admission no. e.g. JMHSTI/CH/2026/001" style="flex:1;min-width:220px" autocomplete="off">
      <button type="button" class="btn btn-primary" data-action="bio-desk-register">${icon('shield')} Register fingerprint</button>
      <button type="button" class="btn btn-danger-ghost" data-action="bio-desk-clear">Clear registration</button>
    </div>
    <p class="demo-note">${icon('info')} The student places their finger on this device when prompted. ${registered} student(s) enrolled so far. Re-registering replaces an earlier one. When a student has a fingerprint enrolled, check-in and check-out ask for it.</p>
  </div>
  <div class="card table-card">
    <div class="card-head"><div><h2>Today's roll</h2><p class="card-sub">${roster.length} students · ${esc(DB.data.meta.termLabel)}</p></div><span class="chip chip-soft">${stats.in}/${roster.length} in</span></div>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Student</th><th>Check-in</th><th>Check-out</th><th>Method</th><th>Status</th></tr></thead>
      <tbody>${roster.map(s => {
        const c = map[s.id];
        const method = c ? (c.checkOutAt ? (c.outMethod || '') : (c.inMethod || '')) : '';
        const methodLabel = method === 'biometric' ? 'Biometric' : method === 'desk' ? 'Desk' : method === 'self' ? 'Self' : '—';
        return `<tr data-search-text="${esc((s.name + ' ' + (s.admissionNo || '')).toLowerCase())}">
          <td><span class="person-cell">${avatar(s, 'xs')} <strong>${esc(s.name)}</strong></span><br><code class="admission-code">${esc(s.admissionNo || '')}</code></td>
          <td>${c && c.checkInAt ? esc(fmtTime(c.checkInAt)) + (c.late ? ' <span class="badge badge-warn">Late</span>' : '') : '<span class="muted-text">—</span>'}</td>
          <td>${c && c.checkOutAt ? esc(fmtTime(c.checkOutAt)) : '<span class="muted-text">—</span>'}</td>
          <td>${esc(methodLabel)}</td>
          <td>${c && c.checkOutAt ? '<span class="badge badge-success">Out</span>' : c && c.checkInAt ? '<span class="badge badge-info">In</span>' : '<span class="chip chip-soft">Not in</span>'}</td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>
  </div>
  <p class="page-note">${icon('shield')} Only the secretary registers fingerprints and checks students in or out; students can only view their own check-in records. Records sync to other devices when cloud sync is connected; otherwise they stay on this device.</p>`;
}

function renderFeesDesk(user) {
  if (!canManageFinance(user)) return renderHome(user);
  const scope = CAMPUSES[0];
  const roster = DB.usersForCampus(scope).filter(u => u.role === 'student' && u.status === 'active')
    .slice().sort((a, b) => a.name.localeCompare(b.name));
  let billed = 0, paid = 0, pending = 0, balance = 0, invoiced = 0;
  const rows = roster.map(s => {
    const f = DB.feeSummary(s.id);
    billed += f.billed; paid += f.paid; pending += f.pending; balance += f.balance;
    if (f.billed > 0) invoiced++;
    return `<tr data-fee-row data-search-text="${esc((s.name + ' ' + (s.admissionNo || '') + ' ' + (s.campus || '')).toLowerCase())}">
      <td><span class="person-cell">${avatar(s, 'xs')} <strong>${esc(s.name)}</strong></span><br><code class="admission-code">${esc(s.admissionNo || '')}</code></td>
      <td>${esc(s.campus || '—')}</td>
      <td>${esc(String(s.semester || '—'))}</td>
      <td class="right">${money(f.billed)}</td>
      <td class="right">${money(f.paid)}</td>
      <td class="right">${f.pending ? `<span class="muted-text">${money(f.pending)} pending</span>` : '<span class="muted-text">—</span>'}</td>
      <td class="right"><strong>${money(f.balance)}</strong></td>
      <td class="row-actions"><div class="inline-actions"><button type="button" class="btn btn-primary btn-xs" data-action="feesdesk-open" data-student="${s.id}">${icon('finance')} Fees</button><button type="button" class="btn btn-ghost btn-xs" data-action="feesdesk-balance" data-student="${s.id}">${icon('wallet')} Set balance</button></div></td>
    </tr>`;
  }).join('');
  return `${pageHead('Fees desk', `${esc(scope)} · ${esc(DB.data.meta.termLabel)}`,
    `<button type="button" class="btn btn-ghost btn-sm" data-action="feesdesk-export">${icon('download')} Export CSV</button>`)}
  <div class="stats-grid">
    ${statCard('Fee per semester (billed)', money(billed), invoiced + ' of ' + roster.length + ' invoiced', 'finance', '')}
    ${statCard('Verified paid', money(paid), 'M-Pesa receipts confirmed', 'checkCircle', 'green')}
    ${statCard('Awaiting verification', money(pending), 'College Admin or Accounts confirms', 'clock', pending ? 'amber' : '')}
    ${statCard('Outstanding balance', money(balance), `across students at ${esc(scope)}`, 'wallet', balance > 0 ? 'amber' : 'green')}
  </div>
  <div class="toolbar">
    <label class="search-field">${icon('search')}<input id="fees-search" type="search" placeholder="Search name, admission no. or campus" aria-label="Search fee balances"></label>
    <span class="chip chip-soft">${roster.length} student${roster.length === 1 ? '' : 's'}</span>
  </div>
  <div class="card table-card"><div class="table-wrap"><table class="data-table">
    <thead><tr><th>Student</th><th>Campus</th><th>Semester</th><th class="right">Fee (semester)</th><th class="right">Paid</th><th class="right">Pending</th><th class="right">Balance</th><th></th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  <p class="page-note">${icon('info')} Tap <strong>Fees</strong> to set what a student is charged this semester — every item and amount. Tap <strong>Set balance</strong> to enter a student’s fee balance directly. The balance is the fee minus verified M-Pesa payments; the student is notified whenever you change it.</p>`;
}

function renderFinance(user) {
  if (!canManageFinance(user)) return renderHome(user);
  const campus = CAMPUSES[0];
  const finance = DB.financeSummary(campus);
  const verified = DB.paymentsForCampus(campus).filter(p => p.status === 'verified').sort((a, b) => new Date(b.verifiedAt || b.createdAt) - new Date(a.verifiedAt || a.createdAt)).slice(0, 14);
  const pending = DB.recentPendingPayments(campus);
  const paybills = DB.data.meta.paybills;
  return `${pageHead(I18N.t('Finance'), esc(campus) + ' finance — verified payments, cash awaiting verification and billed totals',
    `<button type="button" class="btn btn-ghost btn-sm" data-action="payments-export">${icon('download')} Export CSV</button>${user.role === 'accounts' ? `<a class="btn btn-ghost btn-sm" href="#/feesdesk">${icon('finance')} Fees desk</a>` : `<a class="btn btn-ghost btn-sm" href="#/users">${icon('users')} Student accounts</a>`}`)}
  <div class="stats-grid">
    ${statCard('Verified payments', money(finance.verified), finance.verifiedCount + ' receipts confirmed', 'checkCircle', 'green')}
    ${statCard('Cash awaiting verification', money(finance.pending), finance.pendingCount + ' payments', 'clock', finance.pendingCount ? 'amber' : '')}
    ${statCard('Billed (' + campus + ' students)', money(finance.billed), 'Current invoices', 'file', 'maroon')}
    ${statCard('Collection rate', finance.billed ? Math.round(finance.verified / finance.billed * 100) + '%' : '—', 'Verified against billed', 'chart', '')}
  </div>
  <div class="dash-grid finance-dash">
    <div class="card">
      <div class="card-head"><div><h2>Cash awaiting verification</h2><p class="card-sub">Open the Payments desk to verify receipts and attached proof</p></div><span class="badge badge-warn">${pending.length}</span></div>
      ${pending.length ? `<div class="payment-list">${pending.slice(0, 8).map(p => { const s = DB.user(p.studentId); return `<div class="payment-row">
        <div class="payment-person">${avatar(s, 'sm')}<div><strong>${esc(s ? s.name : 'Student')}</strong><small>${esc(s ? s.admissionNo : '')} · ${esc(relative(p.createdAt))}</small></div></div>
        <div class="payment-ref"><span>Reference</span><code>${esc(p.reference)}</code></div>
        <div class="payment-amount"><strong>${money(p.amount)}</strong><span>${esc(p.method)}</span></div>
        <div class="inline-actions">${p.proofFileId ? `<button type="button" class="btn btn-ghost btn-xs" data-action="payment-proof" data-payment="${p.id}">${icon('eye')} Proof</button>` : ''}</div>
      </div>`; }).join('')}</div>` : `<div class="inline-success">${icon('checkCircle')} No cash is awaiting verification.</div>`}
    </div>
    <div class="card">
      <div class="card-head"><div><h2>Payment channels</h2><p class="card-sub">Fees use a paybill; hostel uses Buy Goods</p></div>${icon('finance')}</div>
      <form data-form="save-paybills" class="form-grid">
        <label class="field form-span"><span>Fees paybill number</span><input name="feesPaybill" value="${esc(paybills.fees.paybill)}" required inputmode="numeric"></label>
        <label class="field"><span>Fees paybill name</span><input name="feesName" value="${esc(paybills.fees.name)}" required></label>
        <label class="field"><span>Fees account rule</span><input value="Student full name — no prefix" disabled></label>
        <label class="field form-span"><span>Fees account hint</span><input name="feesHint" value="${esc(paybills.fees.accountHint)}"></label>
        <label class="field form-span"><span>Hostel Buy Goods (Till) number</span><input name="hostelPaybill" value="${esc(paybills.hostel.paybill)}" required inputmode="numeric"></label>
        <label class="field"><span>Hostel channel name</span><input name="hostelName" value="${esc(paybills.hostel.name)}" required></label>
        <label class="field"><span>Hostel account rule</span><input value="No account number required" disabled></label>
        <label class="field form-span"><span>Hostel payment hint</span><input name="hostelHint" value="${esc(paybills.hostel.accountHint)}"></label>
        <div class="form-span"><button type="submit" class="btn btn-primary">${icon('check')} ${esc(I18N.t('Save settings'))}</button></div>
      </form>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><div><h2>Verified payments</h2><p class="card-sub">Latest confirmed receipts for the ${esc(campus)} campus</p></div><span class="chip chip-soft">${verified.length} shown</span></div>
    ${verified.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Student</th><th>Admission no.</th><th>Campus</th><th>Reference</th><th>Date</th><th class="right">Amount</th><th>Status</th></tr></thead>
      <tbody>${verified.map(p => { const s = DB.user(p.studentId); return `<tr><td><span class="person-cell">${avatar(s, 'xs')} ${esc(s ? s.name : '—')}</span></td><td>${esc(s ? s.admissionNo : '—')}</td><td>${esc(s ? s.campus || '—' : '—')}</td><td><code>${esc(p.reference)}</code></td><td>${esc(fmtDate(p.createdAt))}</td><td class="right">${money(p.amount)}</td><td>${statusBadge(p.status)}</td></tr>`; }).join('')}</tbody>
    </table></div>` : `<div class="inline-success">${icon('checkCircle')} No verified payments yet.</div>`}
  </div>
  <p class="page-note">${icon('lock')} Finance totals cover ${esc(campus)} only. The College Admin or Accounts office verifies individual student payments from the Payments desk after checking the attached screenshot or supporting document.</p>`;
}

function renderPayments(user) {
  if (!canManageFinance(user)) return renderHome(user);
  const scope = CAMPUSES[0];
  const canVerify = true;
  const payments = DB.paymentsForCampus(scope).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const pending = payments.filter(p => p.status === 'pending');
  const bookings = DB.hostelBookingsForCampus(scope).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return `${pageHead(I18N.t('Payments'), `${esc(scope)} — verify student M-Pesa payments and hostel bookings`,
    `<button type="button" class="btn btn-ghost btn-sm" data-action="payments-export">${icon('download')} Export CSV</button>${user.role === 'accounts' ? `<a class="btn btn-ghost btn-sm" href="#/feesdesk">${icon('finance')} Fees desk</a>` : `<a class="btn btn-ghost btn-sm" href="#/users">${icon('users')} Students</a>`}`)}
  <div class="stats-grid three">
    ${statCard('Awaiting verification', String(pending.length), pending.length ? 'Confirm each reference' : 'Queue is clear', 'clock', pending.length ? 'amber' : 'green')}
    ${statCard('Payments handled', String(payments.filter(p => p.status !== 'pending').length), 'Verified or rejected', 'checkCircle', '')}
    ${statCard('Hostel requests', String(bookings.filter(b => b.status === 'pending').length), 'Pending review', 'bed', '')}
  </div>
  <div class="card">
    <div class="card-head"><div><h2>Payments to verify</h2><p class="card-sub">Confirm the M-Pesa reference against the student account before accepting</p></div><span class="badge badge-warn">${pending.length}</span></div>
    ${pending.length ? `<div class="payment-list">${pending.map(p => { const s = DB.user(p.studentId); return `<div class="payment-row">
      <div class="payment-person">${avatar(s, 'sm')}<div><strong>${esc(s ? s.name : 'Student')}</strong><small>${esc(s ? s.admissionNo : '')} · ${esc(relative(p.createdAt))}</small></div></div>
      <div class="payment-ref"><span>Reference</span><code>${esc(p.reference)}</code></div>
      <div class="payment-amount"><strong>${money(p.amount)}</strong><span>${esc(p.method)}</span></div>
      <div class="inline-actions">${p.proofFileId ? `<button type="button" class="btn btn-ghost btn-xs" data-action="payment-proof" data-payment="${p.id}">${icon('eye')} Proof</button>${canVerify ? `<button type="button" class="btn btn-primary btn-xs" data-action="payment-verify" data-payment="${p.id}">${icon('check')} ${esc(I18N.t('Verify'))}</button><button type="button" class="btn btn-danger-ghost btn-xs" data-action="payment-reject" data-payment="${p.id}">${esc(I18N.t('Reject'))}</button>` : ''}` : '<span class="badge badge-warn">Proof missing</span>'}</div>
    </div>`; }).join('')}</div>` : `<div class="inline-success">${icon('checkCircle')} No payments are waiting for verification.</div>`}
  </div>
  <div class="card">
    <div class="card-head"><div><h2>Hostel booking requests</h2><p class="card-sub">Approve when a room is available</p></div><span class="chip chip-soft">${bookings.length} requests</span></div>
    ${bookings.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Student</th><th>Accommodation</th><th>Term</th><th>Requested</th><th>Status</th><th></th></tr></thead>
      <tbody>${bookings.map(b => { const s = DB.user(b.studentId); const h = HOSTELS.find(x => x.id === b.hostelId); return `<tr><td><span class="person-cell">${avatar(s, 'xs')} ${esc(s ? s.name : '—')}</span><small class="cell-sub">${esc(s ? s.admissionNo : '')}</small></td><td>${esc(h ? h.name + ' — ' + h.room : '—')}<small class="cell-sub">${money(h ? h.perTerm : 0)}</small></td><td>${esc(b.termCode)}</td><td>${esc(fmtDate(b.createdAt))}</td><td>${statusBadge(b.status)}</td><td><div class="inline-actions">${canVerify && b.status === 'pending' ? `<button type="button" class="btn btn-primary btn-xs" data-action="booking-status" data-booking="${b.id}" data-status="approved">${esc(I18N.t('Approve'))}</button><button type="button" class="btn btn-danger-ghost btn-xs" data-action="booking-status" data-booking="${b.id}" data-status="rejected">${esc(I18N.t('Reject'))}</button>` : ''}</div></td></tr>`; }).join('')}</tbody>
    </table></div>` : emptyState('bed', 'No hostel requests', 'Student booking requests will appear here.')}
  </div>
  <p class="page-note">${icon('shield')} The College Admin and Accounts office verify payments. Every payment must include a screenshot or supporting document before its confirmation code can be submitted or verified.</p>`;
}

function renderCampuses(user) {
  if (!user || !['admin', 'director', 'principal', 'registrar'].includes(user.role)) return renderHome(user);
  const rows = DB.campusSummary();
  const totals = rows.reduce((a, r) => ({
    students: a.students + r.students, staff: a.staff + r.staff, pending: a.pending + r.pending,
    hostel: a.hostel + r.hostelRequests, pendingPayments: a.pendingPayments + r.pendingPayments
  }), { students: 0, staff: 0, pending: 0, hostel: 0, pendingPayments: 0 });
  return `${pageHead('Campus', 'Johans institutional oversight · Kisumu Main Campus',
    `<a class="btn btn-ghost btn-sm" href="#/users">${icon('users')} ${esc(I18N.t('Users'))}</a>`)}
  <div class="stats-grid">
    ${statCard('Students', String(totals.students), 'Active at Kisumu Main Campus', 'graduation', 'green')}
    ${statCard('Staff', String(totals.staff), 'Active staff at Kisumu Main Campus', 'users', '')}
    ${statCard('Pending approvals', String(totals.pending), 'Kisumu Main Campus', 'approvals', totals.pending ? 'amber' : '')}
    ${statCard('Hostel requests', String(totals.hostel), 'Awaiting College Admin or Accounts review', 'bed', 'maroon')}
  </div>
  <div class="card">
    <div class="card-head"><div><h2>Campus performance</h2><p class="card-sub">Enrolment, staffing, attendance and pending work</p></div><span class="chip chip-soft">1 campus</span></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Campus</th><th>Students</th><th>Staff</th><th>Attendance</th><th>Pending approvals</th><th>Hostel requests</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td><strong>${esc(r.campus)}</strong></td><td>${r.students}</td><td>${r.staff}</td><td>${r.attendance}%${progress(r.attendance)}</td><td>${r.pending}</td><td>${r.hostelRequests}</td></tr>`).join('')}</tbody>
    </table></div>
  </div>
  ${auditTrailCard(12)}
  <p class="page-note">${icon('info')} Johans operates one campus: Kisumu Main Campus. The College Admin and Accounts office handle finance and payment verification; the Secretary handles student check-in and biometrics.</p>`;
}

/* ---------------- Analytics & audit ---------------- */

const AUDIT_LABELS = {
  'account.approve': 'Account approved', 'account.reject': 'Registration rejected',
  'account.remove': 'Account removed', 'account.suspend': 'Account suspended', 'account.activate': 'Account activated',
  'marks.save': 'Marks saved', 'marks.import': 'Marks imported',
  'results.publish': 'Results published', 'results.unpublish': 'Results unpublished',
  'assignment.create': 'Assignment created', 'assignment.grade': 'Submission graded',
  'payment.verify': 'Payment verified', 'payment.reject': 'Payment rejected',
  'finance.paybills': 'Paybill updated', 'hostel.approved': 'Hostel approved', 'hostel.rejected': 'Hostel declined',
  'notice.create': 'Announcement posted', 'notice.delete': 'Announcement deleted',
  'registry.update': 'Academic settings', 'document.add': 'Document added', 'document.delete': 'Document removed'
};

function auditIconFor(action) {
  if (action.indexOf('payment') === 0 || action.indexOf('finance') === 0) return 'wallet';
  if (action.indexOf('marks') === 0 || action.indexOf('results') === 0) return 'marks';
  if (action.indexOf('account') === 0) return 'users';
  if (action.indexOf('document') === 0) return 'file';
  if (action.indexOf('notice') === 0) return 'megaphone';
  if (action.indexOf('hostel') === 0) return 'bed';
  if (action.indexOf('assignment') === 0) return 'clipboard';
  return 'shield';
}

function auditTrailCard(limit) {
  const entries = DB.auditLog(limit || 24);
  return `<div class="card">
    <div class="card-head"><div><h2>Audit trail</h2><p class="card-sub">Administrative actions recorded in this portal</p></div><span class="chip chip-soft">${entries.length} recent</span></div>
    ${entries.length ? `<div class="audit-list">${entries.map(e => `<div class="audit-row">
      <span class="audit-glyph">${icon(auditIconFor(e.action))}</span>
      <span class="audit-copy"><strong>${esc(AUDIT_LABELS[e.action] || e.action)}</strong><small>${esc(e.detail)}</small><em>${esc(e.actorName)}${e.campus && e.campus !== ALL_CAMPUSES ? ' · ' + esc(e.campus) : ''} · ${esc(relative(e.at))}</em></span>
    </div>`).join('')}</div>` : emptyState('shield', 'No audit entries yet', 'Approvals, payment verification, marks changes and document uploads are recorded here.')}
    <p class="page-note">${icon('lock')} The trail keeps the latest ${AUDIT_LIMIT} actions on this device. It records who did what, when and for which campus.</p>
  </div>`;
}

function passRateCard() {
  const trend = DB.passRateTrend();
  const latest = trend[trend.length - 1];
  return `<div class="card">
    <div class="card-head"><div><h2>Pass-rate trend</h2><p class="card-sub">Marks at 50% and above, by term</p></div><span class="chip chip-soft">${trend.length} term${trend.length === 1 ? '' : 's'} of data</span></div>
    ${trend.length ? `<div class="trend-list">${trend.map(t => `<div class="trend-row">
      <div class="trend-head"><strong>${esc(t.termLabel)}</strong><span>${t.passed}/${t.total} passed · average ${t.average}%</span></div>
      ${progress(t.rate, t.rate >= 60 ? '' : 'amber')}
      <small>${t.rate}% pass rate</small>
    </div>`).join('')}</div>
    ${latest ? `<p class="page-note">${icon('chart')} Current pass rate is <strong>${latest.rate}%</strong> with an average score of <strong>${latest.average}%</strong>. Marks below 40 are recorded as E.</p>` : ''}`
    : emptyState('chart', 'No marks to analyse', 'Pass rates appear once marks are entered and published.')}
  </div>`;
}

function atRiskCard() {
  const rows = DB.atRiskStudents();
  return `<div class="card">
    <div class="card-head"><div><h2>Students needing support</h2><p class="card-sub">Attendance below 75% or average below 50%</p></div><span class="badge ${rows.length ? 'badge-warn' : 'badge-success'}">${rows.length}</span></div>
    ${rows.length ? `<div class="table-wrap"><table class="data-table compact"><thead><tr><th>Student</th><th>Campus</th><th>Average</th><th>Attendance</th><th>Reasons</th></tr></thead><tbody>
      ${rows.slice(0, 8).map(r => `<tr><td><span class="person-cell">${avatar(r.student, 'xs')} <strong>${esc(r.student.name)}</strong></span><small class="cell-sub">${esc(r.student.admissionNo || '')}</small></td><td>${esc(r.student.campus || '—')}</td><td>${r.average === null ? '—' : r.average + '%'}</td><td>${r.attendance}%</td><td><span class="reason-tags">${r.reasons.map(x => `<span class="chip chip-soft">${esc(x)}</span>`).join('')}</span></td></tr>`).join('')}
    </tbody></table></div>` : `<div class="inline-success">${icon('checkCircle')} No students are currently below the support thresholds.</div>`}
  </div>`;
}

function lecturerWorkloadCard() {
  const rows = DB.lecturerWorkload();
  return `<div class="card">
    <div class="card-head"><div><h2>Lecturer workload</h2><p class="card-sub">Units, registered students and marking queues</p></div><span class="chip chip-soft">${rows.length} lecturers</span></div>
    <div class="table-wrap"><table class="data-table compact"><thead><tr><th>Lecturer</th><th>Units</th><th>Students</th><th>Sessions</th><th>To grade</th></tr></thead><tbody>
      ${rows.map(r => `<tr><td><span class="person-cell">${avatar(DB.user(r.id), 'xs')} <strong>${esc(r.name)}</strong></span><small class="cell-sub">${esc(r.unitList.join(', ') || 'No units')}</small></td><td>${r.units}</td><td>${r.students}</td><td>${r.sessions}</td><td>${r.ungraded ? `<span class="badge badge-warn">${r.ungraded}</span>` : `<span class="badge badge-success">0</span>`}</td></tr>`).join('')}
    </tbody></table></div>
  </div>`;
}

function renderQuality(user) {
  if (!canViewAcademics(user)) return renderHome(user);
  const qa = DB.qualitySnapshot();
  return `${pageHead('Service quality', 'Quality assurance — teaching, assessment, attendance and service standards',
    `${['admin', 'director', 'principal', 'registrar'].includes(user.role) ? `<a class="btn btn-ghost btn-sm" href="#/campuses">${icon('academics')} Campus</a>` : ''}`)}
  <div class="stats-grid">
    ${statCard('Attendance rate', qa.attendance + '%', `${qa.held} sessions recorded`, 'check', qa.attendance >= 75 ? 'green' : 'amber')}
    ${statCard('Results published', qa.published + '%', `${qa.publishedTotal} marks recorded`, 'chart', qa.published >= 80 ? 'green' : 'maroon')}
    ${statCard('Pending approvals', String(qa.pendingApprovals), 'Portal-wide', 'approvals', qa.pendingApprovals ? 'amber' : '')}
    ${statCard('Submissions to grade', String(qa.ungraded), 'Across all units', 'clipboard', qa.ungraded ? 'amber' : 'green')}
  </div>
  <div class="dash-grid">
    <div class="card">
      <div class="card-head"><div><h2>Quality indicators</h2><p class="card-sub">Benchmarks for a healthy campus service</p></div><span class="chip chip-soft">${esc(DB.data.meta.termLabel)}</span></div>
      <div class="qa-list">
        ${[
          ['Attendance above 75%', qa.attendance, qa.attendance >= 75],
          ['Results published above 80%', qa.published, qa.published >= 80],
          ['No ungraded submissions', qa.ungraded === 0 ? 100 : Math.max(0, 100 - qa.ungraded * 5), qa.ungraded === 0],
          ['Approvals up to date', qa.pendingApprovals === 0 ? 100 : 40, qa.pendingApprovals === 0]
        ].map(([label, pct, ok]) => `<div class="qa-row"><span>${esc(label)}</span>${progress(pct, ok ? 'green' : 'amber')}<strong>${pct}%</strong></div>`).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div><h2>Campus comparison</h2><p class="card-sub">Attendance by campus</p></div></div>
      <div class="qa-list">${qa.campuses.map(c => `<div class="qa-row"><span>${esc(c.campus)}</span>${progress(c.attendance)}<strong>${c.attendance}%</strong></div>`).join('')}</div>
    </div>
  </div>
  <div class="dash-grid">
    ${passRateCard()}
    ${atRiskCard()}
  </div>
  <div class="dash-grid">
    ${lecturerWorkloadCard()}
    ${auditTrailCard(18)}
  </div>
  <div class="card">
    <div class="card-head"><div><h2>Institutional oversight</h2><p class="card-sub">Director and College Admin service standards</p></div>${icon('shield')}</div>
    <div class="info-grid">
      <div class="info-card">${icon('checkCircle')}<div><strong>Attendance standards</strong><p>Monitor class sign-in rates at Kisumu Main Campus and flag units falling below the 75% benchmark.</p></div></div>
      <div class="info-card">${icon('chart')}<div><strong>Assessment timeliness</strong><p>Track how quickly lecturers publish results and clear ungraded submissions.</p></div></div>
      <div class="info-card">${icon('users')}<div><strong>Service responsiveness</strong><p>Review pending registrations, payment verification queues and hostel requests.</p></div></div>
    </div>
  </div>`;
}

function renderAnnouncements(user) {
  if (!user || !(isStaffRole(user.role) || user.role === 'council')) return renderHome(user);
  const canPublish = canPublishAnnouncements(user);
  const canDelete = canDeleteAnnouncements(user);
  const notices = DB.data.notices.filter(n => n.type === 'announcement').slice().sort((a, b) => {
    if (!!b.pinned !== !!a.pinned) return b.pinned ? 1 : -1;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
  return `${pageHead(I18N.t('Announcements'), 'Notices for students, staff and the whole portal community',
    canPublish ? `<button type="button" class="btn btn-primary btn-sm" data-action="new-announcement">${icon('plus')} ${esc(I18N.t('Create announcement'))}</button>` : '')}
  ${notices.length ? `<div class="announcement-admin-list">${notices.map(n => { const author = DB.user(n.createdBy); return `<article class="announcement-admin-card ${n.pinned ? 'pinned' : ''}">
    <div class="announcement-admin-head">
      <div class="notification-icon">${icon('megaphone')}</div>
      <div><h3>${esc(n.title)}</h3><span class="notification-meta">${esc(author ? author.name : 'Portal')} · ${esc(fmtDate(n.createdAt, true))} · ${esc(audienceLabel(n.audience))}</span></div>
      ${n.pinned ? `<span class="pin-badge">${icon('pin')} ${esc(I18N.t('Pinned'))}</span>` : ''}
    </div>
    <p>${esc(n.message)}</p>
    <div class="announcement-foot">${canDelete ? `<button type="button" class="btn btn-danger-ghost btn-xs" data-action="announcement-delete" data-notice="${n.id}">${icon('trash')} ${esc(I18N.t('Delete'))}</button>` : `<span class="muted-text">Posted by ${esc(author ? roleLabel(author.role) : 'portal')}</span>`}</div>
  </article>`; }).join('')}</div>` : `<div class="card">${emptyState('megaphone', 'No announcements', canPublish ? 'Publish the first announcement for the portal.' : 'Announcements from the college will appear here.', canPublish ? `<button type="button" class="btn btn-primary" data-action="new-announcement">${icon('plus')} ${esc(I18N.t('Create announcement'))}</button>` : '')}</div>`}`;
}

/* ---------------- About ---------------- */

function publicContentHTML() {
  return `<div class="about-public">
    <div class="about-public-head">${logo('about-logo')}<div><span class="eyebrow">${esc(APP.school)}</span><h2>Our purpose, mission & objectives</h2></div></div>
    <div class="about-triple">
      <div class="about-pillar"><span>${icon('arrow')}</span><h3>Purpose</h3><p>${esc(CONTENT.purpose)}</p></div>
      <div class="about-pillar"><span>${icon('graduation')}</span><h3>Mission</h3><p>${esc(CONTENT.mission)}</p></div>
      <div class="about-pillar"><span>${icon('eye')}</span><h3>Vision</h3><p>${esc(CONTENT.vision)}</p></div>
    </div>
    <h3 class="about-subhead">Our objectives</h3>
    <ul class="objective-list">${CONTENT.objectives.map(o => `<li>${icon('checkCircle')}<span>${esc(o)}</span></li>`).join('')}</ul>
    <div class="about-contact-mini"><strong>Portal support</strong><a href="mailto:${APP.supportEmail}">${APP.supportEmail}</a><a href="https://wa.me/${APP.supportPhone.replace(/\D/g, '')}" target="_blank" rel="noopener">WhatsApp ${APP.supportPhoneDisplay}</a><a href="tel:${APP.supportPhoneSecond}">${APP.supportPhoneSecondDisplay}</a></div>
  </div>`;
}

function renderAbout(user) {
  const depts = DEPARTMENTS;
  return `${pageHead(I18N.t('About'), esc(APP.school),
    `<button type="button" class="btn btn-ghost btn-sm" data-action="show-terms">${icon('shield')} ${esc(I18N.t('Terms of use'))}</button>`)}
  <div class="about-hero">
    <div class="about-brand">${logo('about-hero-logo')}<div><span class="eyebrow">JMHSTI · ${esc(APP.domain)}</span><h1>${esc(APP.school)}</h1><p>${esc(CONTENT.about)}</p></div></div>
    <div class="about-hero-meta"><span>${icon('pin')} ${esc(APP.location)}</span><span>${icon('mail')} ${esc(APP.officeEmail)}</span><span>${icon('phone')} ${esc(APP.officePhoneDisplay)} / ${esc(APP.officePhoneSecondDisplay)}</span><span>${icon('arrow')} ${esc(APP.domain)}</span></div>
  </div>
  <div class="about-triple wide">
    <div class="about-pillar"><span>${icon('arrow')}</span><h3>Purpose</h3><p>${esc(CONTENT.purpose)}</p></div>
    <div class="about-pillar"><span>${icon('graduation')}</span><h3>Mission</h3><p>${esc(CONTENT.mission)}</p></div>
    <div class="about-pillar"><span>${icon('eye')}</span><h3>Vision</h3><p>${esc(CONTENT.vision)}</p></div>
  </div>
  <div class="dash-grid">
    <div class="card">
      <div class="card-head"><div><h2>Our objectives</h2><p class="card-sub">What the institution is working to achieve</p></div></div>
      <ul class="objective-list">${CONTENT.objectives.map(o => `<li>${icon('checkCircle')}<span>${esc(o)}</span></li>`).join('')}</ul>
    </div>
    <div class="card">
      <div class="card-head"><div><h2>Core values</h2><p class="card-sub">How we work together</p></div></div>
      <div class="values-grid">${CONTENT.values.map(v => `<div class="value-item"><strong>${esc(v.name)}</strong><p>${esc(v.text)}</p></div>`).join('')}</div>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><div><h2>What is in the portal</h2><p class="card-sub">Everything students need in one place</p></div><span class="chip chip-soft">v${APP.version}</span></div>
    <div class="portal-contents">
      <div>${icon('book')}<strong>Unit registration</strong><span>Register or drop units when a new term starts.</span></div>
      <div>${icon('clipboard')}<strong>Assignments</strong><span>Receive work, submit and read lecturer feedback.</span></div>
      <div>${icon('chart')}<strong>Results & transcript</strong><span>Published marks, GPA and printable academic record.</span></div>
      <div>${icon('check')}<strong>Attendance</strong><span>Sign in to class with a live session code.</span></div>
      <div>${icon('wallet')}<strong>Fees & paybills</strong><span>Statements, M-Pesa paybills and payment verification.</span></div>
      <div>${icon('bed')}<strong>Hostel</strong><span>Room options, booking requests and the hostel Buy Goods till.</span></div>
      <div>${icon('users')}<strong>Admin & council presence</strong><span>See who is online and how to reach them.</span></div>
      <div>${icon('settings')}<strong>Personal settings</strong><span>Theme, font, languages, notifications and permissions.</span></div>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><div><h2>Programmes & courses</h2><p class="card-sub">All ${COURSES.length} courses in the prospectus · durations in terms unless stated</p></div></div>
    <div class="toolbar">
      <label class="search-field">${icon('search')}<input id="course-search" type="search" placeholder="Search courses, exam body or department" aria-label="Search courses"></label>
      <div class="filter-row" data-course-filters>
        <button type="button" class="chip active" data-action="course-filter" data-dept="all">All</button>
        ${depts.map(d => `<button type="button" class="chip" data-action="course-filter" data-dept="${esc(d)}">${esc(d.replace('Department of ', ''))}</button>`).join('')}
      </div>
    </div>
    ${depts.map(dept => {
      const rows = COURSES.filter(c => c.dept === dept);
      return `<details class="course-group" data-course-group="${esc(dept)}" open>
        <summary><span>${esc(dept)}</span><span class="chip chip-soft">${rows.length} courses</span></summary>
        <div class="table-wrap"><table class="data-table course-table"><thead><tr><th>Course</th><th>Duration</th><th>Min. grade</th><th>Exam body</th></tr></thead>
          <tbody>${rows.map(c => `<tr data-course-row data-course-dept="${esc(dept)}" data-course-name="${esc((c.name + ' ' + c.body + ' ' + dept).toLowerCase())}"><td><strong>${esc(c.name)}</strong></td><td>${esc(c.duration)}</td><td>${esc(c.grade)}</td><td><span class="tag">${esc(c.body)}</span></td></tr>`).join('')}</tbody>
        </table></div>
      </details>`;
    }).join('')}
    <p class="page-note">${icon('info')} Course information is taken from the school prospectus. Confirm current fees and intake details with admissions.</p>
  </div>
  <div class="dash-grid">
    <div class="card"><div class="card-head"><div><h2>Examining bodies</h2><p class="card-sub">Recognised national & international certification</p></div></div>
      <div class="exam-grid small">${EXAM_BODIES.map(([name, desc]) => `<div class="exam-item"><strong>${esc(name)}</strong><span>${esc(desc)}</span></div>`).join('')}</div>
    </div>
    <div class="card"><div class="card-head"><div><h2>Admissions & intakes</h2><p class="card-sub">Join the next cohort</p></div></div>
      <div class="admission-block"><strong>Intakes</strong><span>${esc(CONTENT.intakes)}</span></div>
      <div class="admission-block"><strong>Modes of study</strong><span>${CONTENT.modes.map(m => esc(m)).join(' · ')}</span></div>
      <div class="admission-block"><strong>Requirements</strong><ul class="plain-list">${CONTENT.requirements.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
      <div class="admission-block"><strong>Accommodation</strong><span>Hostel accommodation is available at Kisumu Main Campus.</span></div>
      <div class="admission-block"><strong>Germany internship</strong><span>${esc(CONTENT.germanyInternship)}</span></div>
      <div class="contact-lines"><a href="tel:${APP.officePhoneTel}">${icon('phone')} ${esc(APP.officePhoneDisplay)}</a><a href="tel:${APP.officePhoneSecond}">${icon('phone')} ${esc(APP.officePhoneSecondDisplay)}</a><a href="mailto:${esc(APP.officeEmail)}">${icon('mail')} ${esc(APP.officeEmail)}</a><a href="${APP.websiteUrl}" target="_blank" rel="noopener">${icon('arrow')} ${esc(APP.domain)}</a></div>
    </div>
  </div>
  <div class="card contact-card">
    <div class="card-head"><div><h2>Contact the school</h2><p class="card-sub">Admissions, official records and general enquiries</p></div></div>
    <div class="contact-grid">
      <div><span>${icon('phone')}</span><strong>College contacts</strong><a href="tel:${APP.officePhoneTel}">${esc(APP.officePhoneDisplay)}</a><a href="tel:${APP.officePhoneSecond}">${esc(APP.officePhoneSecondDisplay)}</a><small>Kisumu Main Campus</small></div>
      <div><span>${icon('mail')}</span><strong>Email</strong><a href="mailto:${esc(APP.officeEmail)}">${esc(APP.officeEmail)}</a><small>Admissions & general enquiries</small></div>
      <div><span>${icon('arrow')}</span><strong>Website</strong><a href="${APP.websiteUrl}" target="_blank" rel="noopener">${esc(APP.domain)}</a><small>Official college website</small></div>
      <div><span>${icon('pin')}</span><strong>Postal address</strong><span>${esc(APP.address)}</span><small>Official correspondence</small></div>
      <div><span>${icon('chat')}</span><strong>Portal support</strong><a href="mailto:${esc(APP.supportEmail)}">${esc(APP.supportEmail)}</a><a href="https://wa.me/${APP.supportPhone.replace(/\D/g, '')}" target="_blank" rel="noopener">${esc(APP.supportPhoneDisplay)}</a><a href="tel:${APP.supportPhoneSecond}">${esc(APP.supportPhoneSecondDisplay)}</a></div>
    </div>
    <div class="campus-grid"><div class="campus-item"><strong>Kisumu Main Campus</strong><span>${esc(APP.location)}</span><span>${esc(APP.address)}</span><a href="tel:${APP.officePhoneTel}">${esc(APP.officePhoneDisplay)}</a><a href="tel:${APP.officePhoneSecond}">${esc(APP.officePhoneSecondDisplay)}</a></div></div>
  </div>`;
}

/* ---------------- Settings ---------------- */

function permissionBadge(status) {
  const map = { granted: ['success', 'Granted'], denied: ['danger', 'Denied'], prompt: ['warn', 'Prompt'], off: ['neutral', 'Off'], unsupported: ['neutral', 'Unavailable'] };
  const item = map[status] || map.prompt;
  return `<span class="badge badge-${item[0]}">${esc(item[1])}</span>`;
}

function renderSettings(user) {
  const settings = DB.settings(user);
  const notificationsPermission = ('Notification' in window) ? Notification.permission : 'unsupported';
  const currentLanguage = LANGUAGES.find(l => l.code === settings.lang) || LANGUAGES.find(l => l.code === 'en');
  const coverage = I18N.coverage(settings.lang);
  const feedback = DB.feedbackFor(user.id);
  const installed = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const permissionStatus = settings.permissionStatus || {};
  const ownerPending = user.role === 'owner' ? DB.pendingUsersFor(user) : [];
  return `${pageHead(I18N.t('Settings'), user.role === 'owner' ? 'System owner — application settings and account approvals' : 'Personalise the portal and manage your account')}
  ${user.role === 'owner' ? `<section class="card settings-card span-two owner-approvals">
    <div class="card-head"><div><h2>Accounts awaiting owner approval</h2><p class="card-sub">Only the Director account is approved here</p></div><span class="badge ${ownerPending.length ? 'badge-warn' : 'badge-success'}">${ownerPending.length}</span></div>
    ${ownerPending.length ? `<div class="approval-list">${ownerPending.map(u => `<article class="approval-card">
      <div class="approval-head"><div class="approval-person">${avatar(u)}<div><strong>${esc(u.name)}</strong><span>${esc(roleLabel(u.role))} · registered ${esc(fmtDate(u.createdAt))}</span></div></div>${statusBadge('pending')}</div>
      <div class="approval-details">
        ${u.staffNo ? detailRow('Staff number', esc(u.staffNo)) : ''}
        ${u.campus ? detailRow('Campus', esc(u.campus)) : ''}
        ${detailRow('Email', `<a href="mailto:${esc(u.email)}">${esc(u.email)}</a>`)}
        ${detailRow('Phone', esc(u.phone || '—'))}
      </div>
      <div class="approval-actions">
        <button type="button" class="btn btn-danger-ghost btn-sm" data-action="approval-reject" data-user="${u.id}">${icon('x')} ${esc(I18N.t('Reject'))}</button>
        <button type="button" class="btn btn-primary btn-sm" data-action="approval-approve" data-user="${u.id}">${icon('check')} ${esc(I18N.t('Approve user'))}</button>
      </div>
    </article>`).join('')}</div>` : `<div class="inline-success">${icon('checkCircle')} No Director account is waiting for approval.</div>`}
    <p class="setting-note">The Owner approves only the Director. The Director approves College Admins and Lecturers; the College Admin approves Students.</p>
  </section>` : ''}
  <div class="settings-grid">
    <section class="card settings-card">
      <div class="card-head"><div><h2>${esc(I18N.t('Appearance'))}</h2><p class="card-sub">${esc(I18N.t('Theme and display'))}</p></div>${icon('sun')}</div>
      <div class="setting-block">
        <div class="setting-label"><strong>${esc(I18N.t('Theme'))}</strong><span>System default, light or dark mode</span></div>
        <div class="segmented three">
          <button type="button" class="segment ${settings.theme === 'system' ? 'active' : ''}" data-action="set-theme" data-theme="system">${icon('monitor')} ${esc(I18N.t('System default'))}</button>
          <button type="button" class="segment ${settings.theme === 'light' ? 'active' : ''}" data-action="set-theme" data-theme="light">${icon('sun')} ${esc(I18N.t('Light mode'))}</button>
          <button type="button" class="segment ${settings.theme === 'dark' ? 'active' : ''}" data-action="set-theme" data-theme="dark">${icon('moon')} ${esc(I18N.t('Dark mode'))}</button>
        </div>
      </div>
      <div class="setting-block">
        <div class="setting-label"><strong>${esc(I18N.t('Font size'))}</strong><span>Adjust text size across the portal</span></div>
        <div class="segmented three">
          <button type="button" class="segment ${settings.font === 'small' ? 'active' : ''}" data-action="set-font" data-font="small"><span class="font-sample small">A</span> ${esc(I18N.t('Small'))}</button>
          <button type="button" class="segment ${settings.font === 'medium' ? 'active' : ''}" data-action="set-font" data-font="medium"><span class="font-sample medium">A</span> ${esc(I18N.t('Medium'))}</button>
          <button type="button" class="segment ${settings.font === 'large' ? 'active' : ''}" data-action="set-font" data-font="large"><span class="font-sample large">A</span> ${esc(I18N.t('Large'))}</button>
        </div>
      </div>
      <div class="setting-block">
        <div class="setting-label"><strong>${esc(I18N.t('Language'))}</strong><span>${esc(currentLanguage.name)} (${esc(currentLanguage.native)}) · ${LANGUAGES.length} languages available</span></div>
        <button type="button" class="language-row" data-action="open-language">
          <span class="lang-code">${esc(settings.lang.toUpperCase())}</span>
          <span class="lang-copy"><strong>${esc(currentLanguage.native)}</strong><small>${esc(currentLanguage.name)} · ${esc(coverage === 'full' ? I18N.t('Full translation') : coverage === 'partial' ? I18N.t('Partial translation') : I18N.t('English fallback'))}</small></span>
          ${icon('chevron')}
        </button>
        <p class="setting-note">English and Kiswahili have hand-written interface translations. Every other ISO 639-1 language is available in the picker and falls back to English for strings that are not yet translated.</p>
      </div>
    </section>

    <section class="card settings-card">
      <div class="card-head"><div><h2>${esc(I18N.t('Notifications'))}</h2><p class="card-sub">Stay up to date</p></div>${icon('bell')}</div>
      <div class="setting-row">
        <div class="setting-label"><strong>Portal notifications</strong><span>Announcements, results, payment and hostel updates</span></div>
        <div class="setting-control">${permissionBadge(notificationsPermission === 'default' ? 'prompt' : notificationsPermission)}${switchControl('notifications', settings.notifications, `data-setting="notifications"`)}</div>
      </div>
      <div class="setting-row">
        <div class="setting-label"><strong>Browser alerts</strong><span>${notificationsPermission === 'granted' ? 'Allowed on this device' : notificationsPermission === 'denied' ? 'Blocked in browser settings' : 'Permission will be requested when enabled'}</span></div>
        <span class="muted-text">${notificationsPermission === 'unsupported' ? 'Not supported in this browser' : notificationsPermission}</span>
      </div>
      <div class="divider"></div>
      <div class="card-head compact-head"><div><h2>${esc(I18N.t('Permissions'))}</h2><p class="card-sub">Device access used by portal features</p></div>${icon('shield')}</div>
      ${[
        { key: 'location', title: I18N.t('Location'), desc: 'Campus check-in and location-aware notices', icon: 'pin' },
        { key: 'camera', title: I18N.t('Camera'), desc: 'Profile photo and evidence uploads', icon: 'camera' },
        { key: 'microphone', title: I18N.t('Microphone'), desc: 'Voice notes and online classes', icon: 'mic' }
      ].map(p => `<div class="setting-row">
        <div class="setting-label"><strong>${esc(p.title)}</strong><span>${esc(p.desc)}</span></div>
        <div class="setting-control">${permissionBadge(settings.permissions[p.key] ? (permissionStatus[p.key] || 'granted') : 'off')}${switchControl(p.key, !!settings.permissions[p.key], `data-permission="${p.key}"`)}</div>
      </div>`).join('')}
      <p class="setting-note">You can revoke browser-level permissions at any time in your device or browser settings. Turning a switch off stops the portal from using the feature but does not remove a permission already granted to the browser.</p>
    </section>

    <section class="card settings-card">
      <div class="card-head"><div><h2>${esc(I18N.t('About the app'))}</h2><p class="card-sub">${esc(APP.name)}</p></div>${icon('info')}</div>
      <div class="detail-list">
        ${detailRow(I18N.t('Version'), `v${APP.version}`)}
        ${detailRow('Build', esc(APP.build))}
        ${detailRow('Installation', installed ? `<span class="badge badge-success">${esc(I18N.t('Installed'))}</span>` : `<button type="button" class="btn btn-ghost btn-xs" data-action="install-app">${icon('download')} ${esc(I18N.t('Install app'))}</button>`)}
        ${detailRow('Platform', esc(navigator.platform || 'Web'))}
      </div>
      <div class="setting-actions">
        <button type="button" class="list-action" data-action="open-rating">${icon('star')}<span><strong>${esc(I18N.t('Rate this app'))}</strong><small>${feedback ? 'Your rating: ' + feedback.stars + '/5 — tap to update' : 'Tell us how the portal is working for you'}</small></span>${stars(feedback ? feedback.stars : 0)}</button>
        <a class="list-action" href="#/notifications">${icon('bell')}<span><strong>${esc(I18N.t('Notifications'))}</strong><small>Announcements and personal updates</small></span>${icon('chevron')}</a>
        <button type="button" class="list-action" data-action="show-terms">${icon('shield')}<span><strong>${esc(I18N.t('Terms of use'))}</strong><small>User agreement and data protection</small></span>${icon('chevron')}</button>
      </div>
    </section>

    <section class="card settings-card">
      <div class="card-head"><div><h2>${esc(I18N.t('Get help'))}</h2><p class="card-sub">We are here to support you</p></div>${icon('help')}</div>
      <div class="help-grid">
        <a class="help-card" href="mailto:${APP.supportEmail}">${icon('mail')}<span><strong>${esc(I18N.t('Email support'))}</strong><small>${esc(APP.supportEmail)}</small></span>${icon('chevron')}</a>
        <a class="help-card" href="https://wa.me/${APP.supportPhone.replace(/\D/g, '')}" target="_blank" rel="noopener">${icon('chat')}<span><strong>${esc(I18N.t('WhatsApp support'))}</strong><small>${esc(APP.supportPhoneDisplay)}</small></span>${icon('chevron')}</a>
        <a class="help-card" href="tel:${APP.supportPhone}">${icon('phone')}<span><strong>${esc(I18N.t('Call support'))}</strong><small>${esc(APP.supportPhoneDisplay)}</small></span>${icon('chevron')}</a>
        <a class="help-card" href="tel:${APP.supportPhoneSecond}">${icon('phone')}<span><strong>Second support line</strong><small>${esc(APP.supportPhoneSecondDisplay)}</small></span>${icon('chevron')}</a>
        <a class="help-card" href="mailto:${esc(APP.officeEmail)}">${icon('graduation')}<span><strong>Admissions office</strong><small>${esc(APP.officeEmail)}</small></span>${icon('chevron')}</a>
      </div>
      <p class="setting-note">College contacts: ${esc(APP.officePhoneDisplay)} · ${esc(APP.officePhoneSecondDisplay)} · ${esc(APP.officeEmail)} · ${esc(APP.domain)} · ${esc(APP.address)}. Portal support: ${esc(APP.supportEmail)} · ${esc(APP.supportPhoneDisplay)} / ${esc(APP.supportPhoneSecondDisplay)}. For official academic records contact the College Admin.</p>
    </section>

    <section class="card settings-card">
      <div class="card-head"><div><h2>Sign-in &amp; security</h2><p class="card-sub">Password for this portal account</p></div>${icon('lock')}</div>
      <div class="setting-row">
        <div class="setting-label"><strong>Password</strong><span>Use at least 6 characters. Changing it signs in with the new password next time.</span></div>
        <button type="button" class="btn btn-ghost btn-sm" data-action="open-password">Change password</button>
      </div>
    </section>

    <section class="card settings-card span-two">
      <div class="card-head"><div><h2>${esc(I18N.t('Account'))}</h2><p class="card-sub">Your profile and sign-in details</p></div><button type="button" class="btn btn-ghost btn-sm" data-action="edit-profile">${icon('user')} Edit profile</button></div>
      <div class="account-strip">
        ${avatar(user)}
        <div class="account-copy"><strong>${esc(user.name)}</strong><span>${esc(roleLabel(user.role))} · ${esc(user.admissionNo || user.staffNo || user.email)}</span><small>${esc(user.email)}${user.phone ? ' · ' + esc(user.phone) : ''}</small></div>
        <div class="account-meta">${user.programme ? `<span>${esc(programmeFor(user.programme).name)}</span><span>Semester ${esc(user.semester || 1)}</span>` : user.department ? `<span>${esc(user.department)}</span>` : ''}<span>${esc(user.campus || '')}</span></div>
      </div>
      <div class="account-actions">
        <button type="button" class="btn btn-danger-ghost" data-action="logout">${icon('logout')} ${esc(I18N.t('Sign out of portal'))}</button>
        <span class="muted-text">Signed in on this browser tab only.</span>
      </div>
    </section>
  </div>
  <p class="version-footer">${esc(APP.name)} v${APP.version} · ${esc(APP.build)} · ${esc(APP.school)}</p>`;
}
