// ========== Student Data ==========
let grades = [
  {
    id: 1,
    name: "الصف الأول الثانوي",
    groups: [
      { id: 101, name: "مجموعة 1", students: [
          { id: 10101, name: "أحمد", paid: false, attendance: false, starred: false, price: 0, discount: 0, quantity: 1 },
          { id: 10102, name: "عمر", paid: false, attendance: false, starred: false, price: 0, discount: 0, quantity: 1 }
      ]}
    ]
  },
  {
    id: 2,
    name: "الصف الثاني الثانوي",
    groups: [
      { id: 201, name: "مجموعة 1", students: [
          { id: 20101, name: "سارة", paid: false, attendance: false, starred: false, price: 0, discount: 0 }
      ]}
    ]
  },
  {
    id: 3,
    name: "الصف الثالث الثانوي",
    groups: [
      { id: 301, name: "مجموعة 1", students: [] }
    ]
  }
];

let reservations = [];
let fridayBookings = [];

// Load data with backward compatibility
function loadData() {
  let savedGrades = localStorage.getItem('gradesData');
  if (savedGrades) {
    grades = JSON.parse(savedGrades);
  } else {
    let oldGroupsData = localStorage.getItem('groupsData');
    if (oldGroupsData) {
      migrateOldData(JSON.parse(oldGroupsData));
    }
  }
  
  let savedReservations = localStorage.getItem('reservationsData');
  if (savedReservations) {
    reservations = JSON.parse(savedReservations);
  }
  
  let savedFridayBookings = localStorage.getItem('fridayBookingsData');
  if (savedFridayBookings) {
    fridayBookings = JSON.parse(savedFridayBookings);
  }
}

function migrateOldData(oldGroups) {
  oldGroups.forEach(group => {
    const level = group.students[0]?.level || 1;
    const gradeIndex = Math.min(level - 1, 2);
    const newGroup = {
      id: group.id,
      name: group.name,
      students: group.students.map(s => ({
        id: s.id,
        name: s.name,
        paid: s.paid,
        attendance: s.attendance,
        starred: s.starred || false,
        price: s.price || 0,
        discount: s.discount || 0
      }))
    };
    grades[gradeIndex].groups.push(newGroup);
  });
  saveData();
}

function saveData() {
  localStorage.setItem('gradesData', JSON.stringify(grades));
  localStorage.setItem('reservationsData', JSON.stringify(reservations));
  localStorage.setItem('fridayBookingsData', JSON.stringify(fridayBookings));
}

// Load data on initialization
loadData();

// ========== SVG Icons ==========
const icons = {
  book: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/><path d="m9 14 2 2 4-4"/></svg>',
  creditCard: '<svg viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
  userCheck: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>',
  userX: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>',
  rotate: '<svg viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
  chevronDown: '<svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>',
  camera: '<svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  cameraOff: '<svg viewBox="0 0 24 24"><line x1="1" y1="1" x2="23" y2="23"/><path d="M21 21H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3m3-3h6l2 3h4a2 2 0 0 1 2 2v9.34m-7.72-2.06a4 4 0 1 1-5.56-5.56"/></svg>',
  scan: '<svg viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>',
  x: '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  xCircle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  qr: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="14" y="2" width="8" height="8" rx="1"/><rect x="2" y="14" width="8" height="8" rx="1"/><path d="M14 14h2v2h-2z"/><path d="M20 14h2v2h-2z"/><path d="M14 20h2v2h-2z"/><path d="M20 20h2v2h-2z"/><path d="M17 17h2v2h-2z"/></svg>',
  users: '<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  arrowLeft: '<svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  star: '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 10.26 24 10.27 17.77 16.88 20.84 25.12 12 19.77 3.16 25.12 6.23 16.88 0 10.27 8.91 10.26 12 2"/></svg>',
  discount: '<svg viewBox="0 0 24 24"><path d="M6 6h.01M18 18h.01M9 3H5a2 2 0 0 0-2 2v4m16 0V5a2 2 0 0 0-2-2h-4M3 15v4a2 2 0 0 0 2 2h4m8 0h4a2 2 0 0 0 2-2v-4M9 7l6 10M15 7l-6 10"/></svg>',
};

// ========== Mobile Nav Toggle ==========
function toggleMobileNav() {
  const nav = document.getElementById('mobileNav');
  nav.classList.toggle('open');
}

// ========== ATTENDANCE PAGE ==========
function initAttendancePage() {
  updateAttendanceStats();
  renderGroups();
  setupQrSection();
}

function getAllStudentsFlat() {
  const allStudents = [];
  grades.forEach(grade => {
    grade.groups.forEach(group => {
      group.students.forEach(student => {
        allStudents.push({ ...student, groupId: group.id, gradeId: grade.id });
      });
    });
  });
  return allStudents;
}

function findStudentByIdFlat(studentId) {
  for (const grade of grades) {
    for (const group of grade.groups) {
      for (const student of group.students) {
        if (student.id === studentId) {
          return { student, group, grade };
        }
      }
    }
  }
  return null;
}

function updateAttendanceStats() {
  let total = 0, present = 0;
  grades.forEach(grade => {
    grade.groups.forEach(group => {
      group.students.forEach(s => {
        total++;
        if (s.attendance) present++;
      });
    });
  });
  const presentEl = document.getElementById('presentCount');
  const absentEl = document.getElementById('absentCount');
  if (presentEl) presentEl.textContent = `${present}/${total}`;
  if (absentEl) absentEl.textContent = `${total - present}/${total}`;
}

function renderGroups() {
  const hasLevels = document.getElementById('groupsLevel1') || document.getElementById('groupsLevel2') || document.getElementById('groupsLevel3');
  
  if (hasLevels) {
    renderGroupsByLevel();
  } else {
    renderGroupsStandard();
  }
}

function renderGroupsByLevel() {
  const levelNames = {
    1: 'groupsLevel1',
    2: 'groupsLevel2',
    3: 'groupsLevel3'
  };

  Object.values(levelNames).forEach(id => {
    const container = document.getElementById(id);
    if (container) container.innerHTML = '';
  });

  grades.forEach(grade => {
    const container = document.getElementById(levelNames[grade.id]);
    if (!container) return;

    let hasStudents = false;
    const gradeContent = document.createElement('div');
    gradeContent.style.display = 'contents';

    grade.groups.forEach(group => {
      if (group.students.length === 0) return;
      hasStudents = true;

      const groupTitle = document.createElement('h3');
      groupTitle.style.cssText = 'grid-column: 1/-1; margin: 15px 0 10px 0; font-size: 14px; color: var(--muted); border-bottom: 1px solid var(--muted); padding-bottom: 8px;';
      groupTitle.textContent = group.name;
      gradeContent.appendChild(groupTitle);

      group.students.forEach(s => {
        const card = document.createElement('div');
        card.className = 'student-row ' + (s.attendance ? 'present' : 'absent');

        card.innerHTML = `
          <div class="student-info">
            <div class="student-avatar ${s.attendance ? 'present' : 'absent'}">
              ${s.attendance ? icons.userCheck : icons.userX}
            </div>
            <div>
              <div class="student-name">${s.name}</div>
              <div class="student-meta">ID: ${s.id} &middot; ${group.name} &middot; ${s.attendance ? 'حاضر' : 'غائب'}</div>
            </div>
          </div>
          <div class="student-actions">
            <button class="btn btn-sm ${s.attendance ? 'btn-ghost' : 'btn-success'}" onclick="toggleAttendanceNew(${grade.id}, ${group.id}, ${s.id})">
              ${s.attendance ? 'تسجيل غياب' : 'تسجيل حضور'}
            </button>
            <button class="btn-qr-gen" onclick="openQrModal(${s.id})" title="إنشاء QR">
              ${icons.qr}
            </button>
            <button class="btn-delete" onclick="deleteStudent(${s.id})" title="حذف">
              ${icons.trash}
            </button>
          </div>
        `;
        gradeContent.appendChild(card);
      });
    });

    if (!hasStudents) {
      container.innerHTML = '<p style="padding: 20px; text-align: center; color: var(--muted);">لا توجد طلاب في هذا المستوى</p>';
    } else {
      container.appendChild(gradeContent);
    }
  });
}

function renderGroupsStandard() {
  const container = document.getElementById('groupsContainer');
  if (!container) return;
  container.innerHTML = '';

  grades.forEach(grade => {
    const gradeSection = document.createElement('div');
    gradeSection.style.marginBottom = '20px';

    const gradeTitle = document.createElement('h2');
    gradeTitle.style.cssText = 'font-size: 16px; margin: 20px 0 15px 0; color: var(--foreground); border-bottom: 2px solid var(--accent); padding-bottom: 10px;';
    gradeTitle.textContent = grade.name;
    gradeSection.appendChild(gradeTitle);

    grade.groups.forEach(group => {
      const presentCount = group.students.filter(s => s.attendance).length;

      const card = document.createElement('div');
      card.className = 'group-card';

      card.innerHTML = `
        <button class="group-header" onclick="toggleGroup(this)">
          <div class="group-info">
            <span class="group-name">${group.name}</span>
            <span class="group-badge">${presentCount}/${group.students.length} حاضر</span>
          </div>
          <svg class="chevron" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="group-body" id="group-body-${group.id}">
          ${group.students.map(s => `
            <div class="student-row ${s.attendance ? 'present' : 'absent'}">
              <div class="student-info">
                <div class="student-avatar ${s.attendance ? 'present' : 'absent'}">
                  ${s.attendance ? icons.userCheck : icons.userX}
                </div>
                <div>
                  <div class="student-name">${s.name}</div>
                  <div class="student-meta">ID: ${s.id} &middot; ${s.attendance ? 'حاضر' : 'غائب'}</div>
                </div>
              </div>
              <div class="student-actions">
                <button class="btn btn-sm ${s.attendance ? 'btn-ghost' : 'btn-success'}" onclick="toggleAttendanceNew(${grade.id}, ${group.id}, ${s.id})">
                  ${s.attendance ? 'تسجيل غياب' : 'تسجيل حضور'}
                </button>
                <button class="btn-qr-gen" onclick="openQrModal(${s.id})" title="إنشاء QR">
                  ${icons.qr}
                </button>
                <button class="btn-delete" onclick="deleteStudent(${s.id})" title="حذف">
                  ${icons.trash}
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      gradeSection.appendChild(card);
    });

    container.appendChild(gradeSection);
  });
}

function toggleGroup(btn) {
  btn.classList.toggle('open');
  const body = btn.nextElementSibling;
  body.classList.toggle('open');
}

function toggleAttendanceNew(gradeId, groupId, studentId) {
  const grade = grades.find(g => g.id === gradeId);
  if (grade) {
    const group = grade.groups.find(gr => gr.id === groupId);
    if (group) {
      const student = group.students.find(s => s.id === studentId);
      if (student) {
        student.attendance = !student.attendance;
        saveData();
        renderGroups();
        updateAttendanceStats();
      }
    }
  }
}

function toggleAttendance(groupId, studentId) {
  const found = findStudentByIdFlat(studentId);
  if (found) {
    found.student.attendance = !found.student.attendance;
    saveData();
    renderGroups();
    updateAttendanceStats();
  }
}

function resetAttendance() {
  if (!confirm("هل تريد إعادة ضبط الغياب لكل الطلاب؟")) return;
  grades.forEach(grade => {
    grade.groups.forEach(group => {
      group.students.forEach(s => s.attendance = false);
    });
  });
  saveData();
  renderGroups();
  updateAttendanceStats();
  hideScanMessage();
}

// ========== QR Scanner ==========
let scannerInstance = null;
let qrOpen = false;

function setupQrSection() {
  // Setup is done, waiting for user to toggle
}

function toggleQrScanner() {
  qrOpen = !qrOpen;
  const panel = document.getElementById('qrPanel');
  const btn = document.getElementById('qrToggleBtn');

  if (qrOpen) {
    panel.classList.add('open');
    btn.innerHTML = `${icons.cameraOff} إغلاق الماسح`;
    btn.className = 'btn btn-danger qr-toggle-btn';
    startQrScanner();
  } else {
    stopQrScanner();
    panel.classList.remove('open');
    btn.innerHTML = `${icons.camera} فتح ماسح QR`;
    btn.className = 'btn btn-primary qr-toggle-btn';
  }
}

function startQrScanner() {
  const readerElement = document.getElementById('qr-reader-element');
  if (!readerElement) {
    showScanMessage('عنصر القارئ غير موجود.', 'error');
    return;
  }

  if (!scannerInstance) {
    const video = document.createElement('video');
    video.id = 'qr-camera-video';
    video.setAttribute('playsinline', 'true');
    video.style.width = '100%';
    video.style.maxWidth = '380px';
    video.style.borderRadius = '8px';
    
    readerElement.innerHTML = '';
    readerElement.appendChild(video);
    
    navigator.mediaDevices.getUserMedia({ 
      video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } 
    }).then(stream => {
      video.srcObject = stream;
      video.play();
      scannerInstance = { video, stream };
      startQrDetection();
    }).catch(err => {
      console.error('Camera error:', err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        showScanMessage('تم رفض إذن الكاميرا. يرجى السماح بالوصول للكاميرا.', 'error');
      } else if (err.name === 'NotFoundError' || err.name === 'DeviceNotFoundError') {
        showScanMessage('لم يتم العثور على كاميرا على الجهاز.', 'error');
      } else {
        showScanMessage('خطأ في الوصول إلى الكاميرا: ' + err.message, 'error');
      }
      qrOpen = false;
      document.getElementById('qrPanel').classList.remove('open');
      // FIX: Use backticks for template literal instead of single quotes
      document.getElementById('qrToggleBtn').innerHTML = `${icons.camera} فتح ماسح QR`;
      document.getElementById('qrToggleBtn').className = 'btn btn-primary qr-toggle-btn';
    });
  }
}

function startQrDetection() {
  if (!scannerInstance || !scannerInstance.video) return;
  
  const video = scannerInstance.video;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  let lastScannedTime = 0;
  
  function detectQR() {
    if (!scannerInstance || !qrOpen) return;
    
    try {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      if (canvas.width === 0 || canvas.height === 0) {
        requestAnimationFrame(detectQR);
        return;
      }
      
      ctx.drawImage(video, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      
      if (typeof jsQR !== 'undefined') {
        try {
          const code = jsQR(imageData.data, imageData.width, imageData.height);
          
          if (code) {
            if (Date.now() - lastScannedTime > 1500) {
              lastScannedTime = Date.now();
              onScanSuccess(code.data);
            }
          }
        } catch (e) {
          // jsQR decode error, continue scanning
        }
      } else {
        showScanMessage('مكتبة QR غير محملة. يرجى إعادة تحميل الصفحة.', 'error');
        return;
      }
    } catch (e) {
      // QR detection error, continue scanning
    }
    
    requestAnimationFrame(detectQR);
  }
  
  detectQR();
}

function stopQrScanner() {
  if (scannerInstance) {
    try {
      if (scannerInstance.stream) {
        scannerInstance.stream.getTracks().forEach(track => track.stop());
      }
      if (scannerInstance.video) {
        scannerInstance.video.remove();
      }
    } catch(e) {}
    scannerInstance = null;
  }
}

function closeQrPanel() {
  if (qrOpen) toggleQrScanner();
}

function onScanSuccess(decodedText) {
  const studentId = parseInt(decodedText.trim(), 10);
  if (isNaN(studentId)) {
    showScanMessage("QR غير صالح", "error");
    return;
  }

  const found = findStudentByIdFlat(studentId);
  if (found) {
    if (found.student.attendance) {
      showScanMessage(`${found.student.name} سجل حضوره مسبقاً`, "info");
    } else {
      found.student.attendance = true;
      saveData();
      renderGroups();
      updateAttendanceStats();
      showScanMessage(`تم تسجيل حضور ${found.student.name}`, "success");
    }
  } else {
    showScanMessage("الطالب غير موجود", "error");
  }
}

function showScanMessage(text, type) {
  const el = document.getElementById('scanMessage');
  if (!el) return;
  let icon = '';
  if (type === 'success') icon = icons.userCheck;
  else if (type === 'error') icon = icons.userX;
  else icon = icons.scan;
  el.className = `scan-msg ${type}`;
  el.innerHTML = `${icon}<span>${text}</span>`;
  el.style.display = 'flex';
}

function hideScanMessage() {
  const el = document.getElementById('scanMessage');
  if (el) el.style.display = 'none';
}

function getAllStudents() {
  return getAllStudentsFlat();
}

// ========== PAYMENTS PAGE ==========
function initPaymentsPage() {
  updatePaymentStats();
  renderPaymentsTable();
}

function updatePaymentStats() {
  let total = 0, paid = 0;
  const allStudents = getAllStudentsFlat();
  allStudents.forEach(s => {
    total++;
    if (s.paid) paid++;
  });
  const paidEl = document.getElementById('paidCount');
  const unpaidEl = document.getElementById('unpaidCount');
  if (paidEl) paidEl.textContent = `${paid}/${total}`;
  if (unpaidEl) unpaidEl.textContent = `${total - paid}/${total}`;
  
  // Update total amount
  updateTotalAmount();
}

function calculateStudentTotal(student) {
  const price = parseFloat(student.price) || 0;
  const discount = parseFloat(student.discount) || 0;
  const quantity = parseInt(student.quantity) || 1;
  return Math.max(0, (price * quantity) - discount);
}

function getTotalAmount() {
  const allStudents = getAllStudentsFlat();
  return allStudents.reduce((sum, s) => sum + calculateStudentTotal(s), 0);
}

function updateTotalAmount() {
  const totalEl = document.getElementById('totalAmount');
  if (totalEl) {
    const total = getTotalAmount();
    totalEl.textContent = total.toFixed(2) + ' ج.م';
  }
}

function renderPaymentsTable(filter) {
  const container = document.getElementById('studentsTableBody');
  if (!container) return;
  container.innerHTML = '';

  let allStudents = getAllStudentsFlat();

  if (filter && filter.trim()) {
    const q = filter.trim();
    allStudents = allStudents.filter(s => s.id.toString().includes(q) || s.name.includes(q));
  }

  if (allStudents.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        ${icons.creditCard}
        <p>لم يتم العثور على طلاب</p>
      </div>
    `;
    return;
  }

  allStudents.forEach(s => {
    const row = document.createElement('div');
    row.className = `table-row ${s.paid ? 'paid-row' : 'unpaid-row'} ${s.starred ? 'starred' : ''}`;
    row.style.gridTemplateColumns = '60px 120px 80px 80px 80px 80px 100px 150px';
    const hasDiscount = (parseFloat(s.discount) || 0) > 0;
    const studentTotal = calculateStudentTotal(s);
    const quantity = parseInt(s.quantity) || 1;
    row.innerHTML = `
      <span class="col-id">${s.id}</span>
      <span class="col-name">
        <button class="star-button ${s.starred ? 'active' : ''}" onclick="toggleStarred(${s.id})" title="إضافة للمفضلة">
          ${icons.star}
        </button>
        <span>${s.name}${hasDiscount ? ' <span class="discount-badge" title="خصم مطبق">' + icons.discount + '</span>' : ''}</span>
      </span>
      <span class="col-qty">
        <input type="number" value="${quantity}" min="1" max="1000" onchange="updateStudentQuantity(${s.id}, this.value)" style="width: 60px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 6px; font-size: 0.9rem;">
      </span>
      <span class="col-price">${parseFloat(s.price || 0).toFixed(2)} ج.م</span>
      <span class="col-discount">
        ${hasDiscount ? `<span class="discount-badge-text" title="خصم: ${parseFloat(s.discount).toFixed(2)} ج.م">${parseFloat(s.discount).toFixed(2)} ج.م</span>` : '-'}
      </span>
      <span class="col-total"><strong>${studentTotal.toFixed(2)} ج.م</strong></span>
      <span class="col-status">
        ${s.paid
          ? `<span class="badge badge-success">${icons.check} دافع</span>`
          : `<span class="badge badge-danger">${icons.xCircle} لم يدفع</span>`
        }
      </span>
      <span class="col-action">
        <button class="btn btn-sm btn-sm-icon" onclick="openPriceModal(${s.id})" title="تعديل السعر">💰</button>
        <button class="btn btn-sm btn-sm-icon" onclick="openDiscountModal(${s.id})" title="تعديل الخصم">🏷️</button>
        <button class="btn btn-sm ${s.paid ? 'btn-ghost' : 'btn-success'}" onclick="togglePaid(${s.id})">
          ${s.paid ? 'إلغاء' : 'تأكيد الدفع'}
        </button>
        <button class="btn-qr-gen" onclick="openQrModal(${s.id})" title="إنشاء QR">
          ${icons.qr}
        </button>
        <button class="btn-delete" onclick="deleteStudent(${s.id})" title="حذف">
          ${icons.trash}
        </button>
      </span>
    `;
    container.appendChild(row);
  });
}

function searchStudents() {
  const val = document.getElementById('searchInput').value;
  renderPaymentsTable(val);
}

function togglePaid(id) {
  const found = findStudentByIdFlat(id);
  if (found) {
    found.student.paid = !found.student.paid;
    saveData();
    updatePaymentStats();
    const searchVal = document.getElementById('searchInput') ? document.getElementById('searchInput').value : '';
    renderPaymentsTable(searchVal);
  }
}

function toggleStarred(id) {
  const found = findStudentByIdFlat(id);
  if (found) {
    found.student.starred = !found.student.starred;
    saveData();
    const searchVal = document.getElementById('searchInput') ? document.getElementById('searchInput').value : '';
    renderPaymentsTable(searchVal);
  }
}

function updateStudentQuantity(id, newQuantity) {
  const found = findStudentByIdFlat(id);
  if (found) {
    const qty = parseInt(newQuantity) || 1;
    if (qty < 1) return;
    found.student.quantity = qty;
    saveData();
    updatePaymentStats();
    const searchVal = document.getElementById('searchInput') ? document.getElementById('searchInput').value : '';
    renderPaymentsTable(searchVal);
  }
}

// ========== PRICE AND DISCOUNT MODALS ==========
function openPriceModal(studentId) {
  const found = findStudentByIdFlat(studentId);
  if (!found) return;
  
  const price = prompt(`أدخل السعر للطالب "${found.student.name}":`, parseFloat(found.student.price || 0).toFixed(2));
  if (price !== null) {
    const priceValue = parseFloat(price);
    if (isNaN(priceValue) || priceValue < 0) {
      alert('يرجى إدخال سعر صحيح');
      return;
    }
    found.student.price = priceValue;
    saveData();
    updatePaymentStats();
    const searchVal = document.getElementById('searchInput') ? document.getElementById('searchInput').value : '';
    renderPaymentsTable(searchVal);
  }
}

function openDiscountModal(studentId) {
  const found = findStudentByIdFlat(studentId);
  if (!found) return;
  
  const price = parseFloat(found.student.price || 0);
  const discount = prompt(`أدخل قيمة الخصم للطالب "${found.student.name}" (السعر الأصلي: ${price.toFixed(2)} ج.م):`, parseFloat(found.student.discount || 0).toFixed(2));
  if (discount !== null) {
    const discountValue = parseFloat(discount);
    if (isNaN(discountValue) || discountValue < 0) {
      alert('يرجى إدخال خصم صحيح');
      return;
    }
    if (discountValue > price) {
      alert('الخصم لا يمكن أن يكون أكبر من السعر');
      return;
    }
    found.student.discount = discountValue;
    saveData();
    updatePaymentStats();
    const searchVal = document.getElementById('searchInput') ? document.getElementById('searchInput').value : '';
    renderPaymentsTable(searchVal);
  }
}

// ========== BOOK RESERVATIONS ==========
function addReservation(studentId, copies, price = 0) {
  const student = getAllStudents().find(s => s.id === studentId);
  if (student) {
    reservations.push({
      id: Date.now(),
      studentId: studentId,
      studentName: student.name,
      copies: parseInt(copies),
      price: parseFloat(price) || 0,
      timestamp: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      })
    });
    saveData();
    if (typeof renderBooksTable === 'function') {
      renderBooksTable(document.getElementById('searchInput')?.value || '');
    }
  }
}

function deleteReservation(id) {
  reservations = reservations.filter(r => r.id !== id);
  saveData();
  if (typeof renderBooksTable === 'function') {
    renderBooksTable(document.getElementById('searchInput')?.value || '');
  }
}

function editReservationPrice(id) {
  const reservation = reservations.find(r => r.id === id);
  if (!reservation) return;
  
  const price = prompt(`أدخل السعر للحجز "${reservation.studentName}":`, parseFloat(reservation.price || 0).toFixed(2));
  if (price !== null) {
    const priceValue = parseFloat(price);
    if (isNaN(priceValue) || priceValue < 0) {
      alert('يرجى إدخال سعر صحيح');
      return;
    }
    reservation.price = priceValue;
    saveData();
    if (typeof renderBooksTable === 'function') {
      renderBooksTable(document.getElementById('searchInput')?.value || '');
    }
  }
}

function updateReservationCopies(id, newCopies) {
  const reservation = reservations.find(r => r.id === id);
  if (!reservation) return;
  
  const copies = parseInt(newCopies) || 1;
  if (copies < 1) return;
  
  reservation.copies = copies;
  saveData();
  if (typeof renderBooksTable === 'function') {
    renderBooksTable(document.getElementById('searchInput')?.value || '');
  }
}

function renderBooksTable(search) {
  search = search || '';
  const container = document.getElementById('booksContainer');
  if (!container) return;
  
  const filtered = reservations.filter(r =>
    r.studentName.includes(search) || r.studentId.toString().includes(search)
  );

  container.innerHTML = '';
  
  if (filtered.length === 0) {
    container.innerHTML = '<p style="padding: 20px; text-align: center; color: var(--muted);">لا توجد حجوزات حتى الآن</p>';
    return;
  }

  filtered.forEach(r => {
    const row = document.createElement('div');
    row.className = 'table-row';
    row.style.gridTemplateColumns = '100px 150px 80px 100px 100px 150px 100px';
    const totalPrice = (parseFloat(r.price) || 0) * r.copies;
    row.innerHTML = `
      <span class="col-id">${r.studentId}</span>
      <span class="col-name">${r.studentName}</span>
      <span class="col-copies">
        <input type="number" value="${r.copies}" min="1" max="1000" onchange="updateReservationCopies(${r.id}, this.value)" style="width: 60px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 6px; font-size: 0.9rem;">
      </span>
      <span class="col-unit-price">${parseFloat(r.price || 0).toFixed(2)} ج.م</span>
      <span class="col-total"><strong>${totalPrice.toFixed(2)} ج.م</strong></span>
      <span class="col-date">${r.timestamp}</span>
      <span class="col-action">
        <button class="btn btn-sm btn-sm-icon" onclick="editReservationPrice(${r.id})" title="تعديل السعر">💰</button>
        <button class="btn btn-sm btn-ghost" onclick="deleteReservation(${r.id})" title="حذف">
          ${icons.trash}
        </button>
      </span>
    `;
    container.appendChild(row);
  });
}

// ========== DELETE STUDENT ==========
function deleteStudent(studentId) {
  const found = findStudentByIdFlat(studentId);
  if (!found) return;

  const studentName = found.student.name;
  if (!confirm(`هل تريد حذف الطالب "${studentName}" (ID: ${studentId})؟`)) return;

  const idx = found.group.students.findIndex(s => s.id === studentId);
  if (idx !== -1) {
    found.group.students.splice(idx, 1);
  }

  saveData();

  if (document.getElementById('groupsContainer') || document.getElementById('groupsLevel1')) {
    renderGroups();
    updateAttendanceStats();
  }
  if (document.getElementById('studentsTableBody')) {
    renderPaymentsTable();
    updatePaymentStats();
  }
}

// ========== QR CODE GENERATOR ==========
function openQrModal(studentId) {
  const found = findStudentByIdFlat(studentId);
  if (!found) return;
  const student = found.student;

  const modal = document.getElementById('qrGenerateModal');
  modal.classList.add('open');

  document.getElementById('qrModalName').textContent = student.name;
  document.getElementById('qrModalId').textContent = 'ID: ' + student.id;

  const canvas = document.getElementById('qrCanvas');
  generateQRCode(canvas, student.id.toString());
}

function closeQrModal() {
  document.getElementById('qrGenerateModal').classList.remove('open');
}

function downloadQr() {
  const canvas = document.getElementById('qrCanvas');
  const name = document.getElementById('qrModalName').textContent;
  const link = document.createElement('a');
  link.download = 'QR_' + name + '.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function generateQRCode(canvas, data) {
  const ctx = canvas.getContext('2d');
  const canvasSize = 250;
  canvas.width = canvasSize;
  canvas.height = canvasSize;

  // Use qrcode-generator library if available for proper, scannable QR codes
  if (typeof qrcode !== 'undefined') {
    const qr = qrcode(0, 'M');
    qr.addData(data);
    qr.make();

    const moduleCount = qr.getModuleCount();
    const quietZone = 4;
    const totalModules = moduleCount + quietZone * 2;
    const cellSize = canvasSize / totalModules;

    // White background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // Draw QR modules
    ctx.fillStyle = '#1C1917';
    for (let r = 0; r < moduleCount; r++) {
      for (let c = 0; c < moduleCount; c++) {
        if (qr.isDark(r, c)) {
          const x = (c + quietZone) * cellSize;
          const y = (r + quietZone) * cellSize;
          ctx.fillRect(x, y, cellSize + 0.5, cellSize + 0.5);
        }
      }
    }
  } else {
    // Fallback: display the data as text if library not loaded
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvasSize, canvasSize);
    ctx.fillStyle = '#1C1917';
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('QR: ' + data, canvasSize / 2, canvasSize / 2);
    ctx.font = '12px sans-serif';
    ctx.fillStyle = '#78716C';
    ctx.fillText('(QR library not loaded)', canvasSize / 2, canvasSize / 2 + 25);
  }
}

// ========== ADD STUDENT ==========
function openAddStudentModal() {
  const modal = document.getElementById('addStudentModal');
  modal.classList.add('open');

  const gradeSelect = document.getElementById('studentGrade');
  const groupSelect = document.getElementById('studentGroup');
  
  if (gradeSelect) {
    gradeSelect.innerHTML = '';
    grades.forEach(g => {
      const opt = document.createElement('option');
      opt.value = g.id;
      opt.textContent = g.name;
      gradeSelect.appendChild(opt);
    });

    populateGroupSelect(grades[0].id);

    groupSelect.onchange = function() {
      const newGroupWrap = document.getElementById('newGroupWrap');
      if (this.value === '__new__') {
        newGroupWrap.style.display = 'flex';
      } else {
        newGroupWrap.style.display = 'none';
      }
    };

    gradeSelect.onchange = function() {
      populateGroupSelect(parseInt(this.value, 10));
    };
  } else {
    groupSelect.innerHTML = '';
    let allGroups = [];
    grades.forEach(grade => {
      grade.groups.forEach(group => {
        allGroups.push({ ...group, gradeId: grade.id });
      });
    });
    
    allGroups.forEach(group => {
      const opt = document.createElement('option');
      opt.value = JSON.stringify({ gradeId: group.gradeId, groupId: group.id });
      opt.textContent = group.name;
      groupSelect.appendChild(opt);
    });

    const newOpt = document.createElement('option');
    newOpt.value = '__new__';
    newOpt.textContent = '+ مجموعة جديدة';
    groupSelect.appendChild(newOpt);

    groupSelect.onchange = function() {
      const newGroupWrap = document.getElementById('newGroupWrap');
      if (this.value === '__new__') {
        newGroupWrap.style.display = 'flex';
      } else {
        newGroupWrap.style.display = 'none';
      }
    };
  }

  document.getElementById('studentName').value = '';
  document.getElementById('studentId').value = '';
  document.getElementById('newGroupName').value = '';
  document.getElementById('newGroupWrap').style.display = 'none';
  document.getElementById('addStudentError').textContent = '';
}

function populateGroupSelect(gradeId) {
  const select = document.getElementById('studentGroup');
  const grade = grades.find(g => g.id === gradeId);
  if (!grade) return;

  select.innerHTML = '';
  grade.groups.forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.id;
    opt.textContent = g.name;
    select.appendChild(opt);
  });

  const newOpt = document.createElement('option');
  newOpt.value = '__new__';
  newOpt.textContent = '+ مجموعة جديدة';
  select.appendChild(newOpt);
}

function closeAddStudentModal() {
  document.getElementById('addStudentModal').classList.remove('open');
}

function submitAddStudent() {
  const name = document.getElementById('studentName').value.trim();
  const idVal = document.getElementById('studentId').value.trim();
  const levelSelect = document.getElementById('studentLevel');
  const gradeSelect = document.getElementById('studentGrade');
  const groupSelect = document.getElementById('studentGroup');
  const errorEl = document.getElementById('addStudentError');

  if (!name) { errorEl.textContent = 'يرجى إدخال اسم الطالب'; return; }
  if (!idVal) { errorEl.textContent = 'يرجى إدخال رقم الطالب'; return; }

  const studentId = parseInt(idVal, 10);
  if (isNaN(studentId)) { errorEl.textContent = 'الرقم يجب أن يكون رقماً صحيحاً'; return; }

  const allStudents = getAllStudentsFlat();
  if (allStudents.find(s => s.id === studentId)) {
    errorEl.textContent = 'هذا الرقم موجود بالفعل';
    return;
  }

  let targetGroup;
  let grade;

  if (gradeSelect) {
    const gradeId = parseInt(gradeSelect.value, 10);
    grade = grades.find(g => g.id === gradeId);
    if (!grade) { errorEl.textContent = 'المستوى غير موجود'; return; }

    if (groupSelect.value === '__new__') {
      const newName = document.getElementById('newGroupName').value.trim();
      if (!newName) { errorEl.textContent = 'يرجى إدخال اسم المجموعة الجديدة'; return; }

      const newId = grade.groups.length > 0 ? Math.max(...grade.groups.map(g => g.id)) + 1 : gradeId * 100 + 1;
      targetGroup = { id: newId, name: newName, students: [] };
      grade.groups.push(targetGroup);
    } else {
      const gId = parseInt(groupSelect.value, 10);
      targetGroup = grade.groups.find(g => g.id === gId);
      if (!targetGroup) { errorEl.textContent = 'المجموعة غير موجودة'; return; }
    }
  } else {
    if (groupSelect.value === '__new__') {
      const newName = document.getElementById('newGroupName').value.trim();
      if (!newName) { errorEl.textContent = 'يرجى إدخال اسم المجموعة الجديدة'; return; }
      
      grade = grades[0];
      const newId = grade.groups.length > 0 ? Math.max(...grade.groups.map(g => g.id)) + 1 : grade.id * 100 + 1;
      targetGroup = { id: newId, name: newName, students: [] };
      grade.groups.push(targetGroup);
    } else {
      try {
        const groupData = JSON.parse(groupSelect.value);
        grade = grades.find(g => g.id === groupData.gradeId);
        if (!grade) { errorEl.textContent = 'المستوى غير موجود'; return; }
        
        targetGroup = grade.groups.find(g => g.id === groupData.groupId);
        if (!targetGroup) { errorEl.textContent = 'المجموعة غير موجودة'; return; }
      } catch (e) {
        errorEl.textContent = 'خطأ في اختيار المجموعة';
        return;
      }
    }
  }

  const level = levelSelect ? parseInt(levelSelect.value, 10) : 1;
  
  targetGroup.students.push({
    id: studentId,
    name: name,
    paid: false,
    attendance: false,
    starred: false,
    price: 0,
    discount: 0,
    quantity: 1,
    level: level
  });

  saveData();
  closeAddStudentModal();

  if (typeof renderGroups === 'function' && (document.getElementById('groupsContainer') || document.getElementById('groupsLevel1'))) {
    renderGroups();
    updateAttendanceStats();
  }
  if (typeof renderPaymentsTable === 'function' && document.getElementById('studentsTableBody')) {
    renderPaymentsTable();
    updatePaymentStats();
  }
}

// FIX: resetPayments was using undefined 'groups' variable - now correctly uses 'grades'
function resetPayments() {
  if (!confirm("هل تريد إعادة ضبط حالة الدفع لكل الطلاب؟")) return;
  grades.forEach(grade => {
    grade.groups.forEach(group => {
      group.students.forEach(s => s.paid = false);
    });
  });
  saveData();
  updatePaymentStats();
  if (document.getElementById('searchInput')) document.getElementById('searchInput').value = '';
  renderPaymentsTable();
}

// ========== FRIDAY BOOKING PAGE ==========
function initFridayBookingPage() {
  renderGroupTimesForFriday();
  renderStudentsBookingUI();
  populateGroupTimeSelect();
  populateTimeSelectForStudent();
}

function populateGroupTimeSelect() {
  const select = document.getElementById('groupTimeSelect');
  if (!select) return;
  
  select.innerHTML = '<option value="">اختر المجموعة</option>';
  grades.forEach(grade => {
    grade.groups.forEach(group => {
      const option = document.createElement('option');
      option.value = JSON.stringify({ gradeId: grade.id, groupId: group.id });
      option.textContent = `${grade.name} - ${group.name}`;
      select.appendChild(option);
    });
  });
}

function populateTimeSelectForStudent() {
  const select = document.getElementById('fridayTimeSelect');
  if (!select) return;
  
  select.innerHTML = '<option value="">اختر الوقت</option>';
  fridayBookings.forEach((booking, index) => {
    const option = document.createElement('option');
    option.value = index;
    const gradeId = booking.gradeId;
    const groupId = booking.groupId;
    const grade = grades.find(g => g.id === gradeId);
    const group = grade ? grade.groups.find(gr => gr.id === groupId) : null;
    const groupName = group ? group.name : 'مجموعة غير موجودة';
    option.textContent = `${groupName} - ${booking.time}`;
    select.appendChild(option);
  });
}

function openAddTimeModal() {
  const modal = document.getElementById('addTimeModal');
  if (modal) {
    modal.classList.add('open');
    populateGroupTimeSelect();
  }
}

function closeAddTimeModal() {
  const modal = document.getElementById('addTimeModal');
  if (modal) modal.classList.remove('open');
  const error = document.getElementById('addTimeError');
  if (error) error.textContent = '';
  const timeInput = document.getElementById('groupTimeInput');
  if (timeInput) timeInput.value = '';
}

function submitAddTime() {
  const groupSelect = document.getElementById('groupTimeSelect');
  const timeInput = document.getElementById('groupTimeInput');
  const error = document.getElementById('addTimeError');
  
  if (!groupSelect || !groupSelect.value) {
    if (error) error.textContent = 'يجب اختيار مجموعة';
    return;
  }
  
  if (!timeInput || !timeInput.value) {
    if (error) error.textContent = 'يجب إدخال الوقت';
    return;
  }
  
  const { gradeId, groupId } = JSON.parse(groupSelect.value);
  
  const booking = {
    id: Date.now(),
    gradeId: gradeId,
    groupId: groupId,
    time: timeInput.value,
    students: []
  };
  
  fridayBookings.push(booking);
  saveData();
  closeAddTimeModal();
  renderGroupTimesForFriday();
  populateTimeSelectForStudent();
  renderStudentsBookingUI();
}

function openStudentPageModal() {
  const modal = document.getElementById('studentPageModal');
  if (modal) {
    modal.classList.add('open');
    populateTimeSelectForStudent();
  }
}

function closeStudentPageModal() {
  const modal = document.getElementById('studentPageModal');
  if (modal) modal.classList.remove('open');
  const error = document.getElementById('addStudentFridayError');
  if (error) error.textContent = '';
  const studentId = document.getElementById('fridayStudentId');
  if (studentId) studentId.value = '';
  const level = document.getElementById('fridayStudentLevel');
  if (level) level.value = '';
}

function submitAddFridayStudent() {
  const studentId = document.getElementById('fridayStudentId');
  const timeSelect = document.getElementById('fridayTimeSelect');
  const level = document.getElementById('fridayStudentLevel');
  const error = document.getElementById('addStudentFridayError');
  
  if (!studentId || !studentId.value) {
    if (error) error.textContent = 'يجب إدخال رقم الطالب';
    return;
  }
  
  if (!timeSelect || timeSelect.value === '') {
    if (error) error.textContent = 'يجب اختيار وقت';
    return;
  }
  
  if (!level || level.value === '') {
    if (error) error.textContent = 'يجب اختيار المستوى الدراسي';
    return;
  }
  
  const bookingIndex = parseInt(timeSelect.value);
  const booking = fridayBookings[bookingIndex];
  
  if (!booking) {
    if (error) error.textContent = 'الحجز غير موجود';
    return;
  }
  
  const studentNum = parseInt(studentId.value);
  const found = findStudentByIdFlat(studentNum);
  
  if (!found) {
    if (error) error.textContent = 'الطالب غير موجود في النظام';
    return;
  }
  
  const student = found.student;
  const studentBooking = {
    id: Date.now(),
    studentId: student.id,
    studentName: student.name,
    studentCode: studentId.value,
    level: level.value,
    groupName: found.group.name,
    bookingIndex: bookingIndex
  };
  
  booking.students.push(studentBooking);
  saveData();
  closeStudentPageModal();
  renderStudentsBookingUI();
}

function renderGroupTimesForFriday() {
  const container = document.getElementById('groupTimesContainer');
  if (!container) return;
  
  if (fridayBookings.length === 0) {
    container.innerHTML = '<p style="padding: 20px; text-align: center; color: var(--muted);">لا توجد أوقات محجوزة حتى الآن</p>';
    return;
  }
  
  container.innerHTML = '<h2 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--fg);">أوقات المجموعات</h2>';
  
  const grid = document.createElement('div');
  grid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; margin-bottom: 32px;';
  
  fridayBookings.forEach((booking, index) => {
    const grade = grades.find(g => g.id === booking.gradeId);
    const group = grade ? grade.groups.find(gr => gr.id === booking.groupId) : null;
    
    const card = document.createElement('div');
    card.style.cssText = 'background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px;';
    
    const title = document.createElement('h3');
    title.style.cssText = 'font-size: 1.1rem; margin-bottom: 12px; color: var(--fg);';
    title.textContent = group ? `${grade.name} - ${group.name}` : 'مجموعة غير موجودة';
    
    const time = document.createElement('p');
    time.style.cssText = 'margin-bottom: 16px; color: var(--accent); font-weight: 600; font-size: 1.2rem;';
    time.textContent = `⏰ ${booking.time}`;
    
    const studentCount = document.createElement('p');
    studentCount.style.cssText = 'color: var(--muted); font-size: 0.9rem; margin-bottom: 12px;';
    studentCount.textContent = `${booking.students.length} طلاب`;
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger btn-sm';
    deleteBtn.textContent = 'حذف';
    deleteBtn.onclick = () => {
      if (confirm('هل تريد حذف هذا الوقت؟')) {
        fridayBookings.splice(index, 1);
        saveData();
        renderGroupTimesForFriday();
        populateTimeSelectForStudent();
        renderStudentsBookingUI();
      }
    };
    
    card.appendChild(title);
    card.appendChild(time);
    card.appendChild(studentCount);
    card.appendChild(deleteBtn);
    
    grid.appendChild(card);
  });
  
  container.appendChild(grid);
}

function renderStudentsBookingUI() {
  const container = document.getElementById('studentsBookingContainer');
  if (!container) return;
  
  let hasStudents = false;
  container.innerHTML = '';
  
  fridayBookings.forEach((booking, bookingIndex) => {
    if (booking.students.length === 0) return;
    
    hasStudents = true;
    
    const grade = grades.find(g => g.id === booking.gradeId);
    const group = grade ? grade.groups.find(gr => gr.id === booking.groupId) : null;
    
    const section = document.createElement('div');
    section.style.cssText = 'margin-bottom: 32px;';
    
    const title = document.createElement('h2');
    title.style.cssText = 'font-size: 1.3rem; margin-bottom: 16px; color: var(--fg); border-bottom: 2px solid var(--accent); padding-bottom: 8px;';
    title.textContent = `${group ? group.name : 'مجموعة'} - ${booking.time}`;
    section.appendChild(title);
    
    const table = document.createElement('div');
    table.className = 'payments-table';
    
    const header = document.createElement('div');
    header.className = 'table-header';
    header.style.gridTemplateColumns = '80px 150px 100px 150px 100px 120px';
    header.innerHTML = `
      <span style="font-weight: 700; padding: 12px 24px;">الرقم</span>
      <span style="font-weight: 700; padding: 12px 24px;">الاسم</span>
      <span style="font-weight: 700; padding: 12px 24px;">الكود</span>
      <span style="font-weight: 700; padding: 12px 24px;">المجموعة</span>
      <span style="font-weight: 700; padding: 12px 24px;">المستوى</span>
      <span style="font-weight: 700; padding: 12px 24px;">حذف</span>
    `;
    table.appendChild(header);
    
    const body = document.createElement('div');
    
    booking.students.forEach((student, studentIndex) => {
      const levelNames = { 1: 'الأول الثانوي', 2: 'الثاني الثانوي', 3: 'الثالث الثانوي' };
      
      const row = document.createElement('div');
      row.style.cssText = 'display: grid; grid-template-columns: 80px 150px 100px 150px 100px 120px; align-items: center; padding: 16px 24px; border-bottom: 1px solid var(--border);';
      row.innerHTML = `
        <span>${student.studentId}</span>
        <span>${student.studentName}</span>
        <span>${student.studentCode}</span>
        <span>${student.groupName}</span>
        <span>${levelNames[student.level] || student.level}</span>
        <button class="btn btn-danger btn-sm" onclick="deleteFridayBookingStudent(${bookingIndex}, ${studentIndex})" style="width: 100%; cursor: pointer;">حذف</button>
      `;
      body.appendChild(row);
    });
    
    table.appendChild(body);
    section.appendChild(table);
    
    container.appendChild(section);
  });
  
  if (!hasStudents && fridayBookings.length > 0) {
    container.innerHTML = '<p style="padding: 20px; text-align: center; color: var(--muted);">لا توجد حجوزات طلاب حتى الآن</p>';
  }
}

function deleteFridayBookingStudent(bookingIndex, studentIndex) {
  if (!confirm('هل تريد حذف هذا الحجز؟')) return;
  
  if (fridayBookings[bookingIndex]) {
    fridayBookings[bookingIndex].students.splice(studentIndex, 1);
    saveData();
    renderStudentsBookingUI();
  }
}
