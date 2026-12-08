const KEY = 'dialysisAidThreePage_v1';

const defaults = [
  {
    id: 'DIA-101',
    name: 'Rahul Sharma',
    hospital: 'City Kidney Care',
    income: 180,
    expense: 420,
    needed: 12,
    target: 180,
    raised: 0,
    funded: 0,
  },
  {
    id: 'DIA-102',
    name: 'Aman Verma',
    hospital: 'Hope Dialysis Centre',
    income: 220,
    expense: 380,
    needed: 16,
    target: 240,
    raised: 0,
    funded: 0,
  },
  {
    id: 'DIA-103',
    name: 'Neha Kumari',
    hospital: 'Lifeline Renal Clinic',
    income: 250,
    expense: 360,
    needed: 12,
    target: 180,
    raised: 0,
    funded: 0,
  },
  {
    id: 'DIA-104',
    name: 'Suresh Kumar',
    hospital: 'Community Medical Centre',
    income: 150,
    expense: 450,
    needed: 20,
    target: 300,
    raised: 0,
    funded: 0,
  },
];

function getData() {
  let data;

  try {
    data = JSON.parse(localStorage.getItem(KEY));
  } catch {}

  if (!data || !Array.isArray(data.patients)) {
    data = {
      patients: defaults,
      donations: [],
      records: [],
    };
  }

  return data;
}

function saveData(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function money(amount) {
  return '$' + Number(amount || 0).toLocaleString();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function updateHome() {
  const data = getData();
  const raised = data.donations.reduce((total, donation) => total + donation.amount, 0);
  const funded = data.donations.reduce((total, donation) => total + donation.sessions, 0);
  const values = [
    ['patientCount', data.patients.length],
    ['totalRaised', money(raised)],
    ['sessionsFunded', funded],
    ['recordCount', data.records.length],
  ];

  values.forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });
}

function renderPatients() {
  const grid = document.getElementById('patientGrid');
  if (!grid) return;

  const data = getData();
  const query = (document.getElementById('patientSearch')?.value || '').toLowerCase();
  const patients = data.patients.filter((patient) =>
    `${patient.name} ${patient.hospital} ${patient.id}`.toLowerCase().includes(query),
  );

  grid.innerHTML = patients.map((patient) => {
    const percentage = Math.min(
      100,
      patient.target ? (100 * patient.raised) / patient.target : 0,
    );

    return `
      <article class="patient-card">
        <h3>${escapeHtml(patient.name)}</h3>
        <div class="patient-sub">
          ${escapeHtml(patient.id)} • ${escapeHtml(patient.hospital)}
        </div>
        <div class="patient-metrics">
          <div class="metric">
            <span>Family income/month</span>
            <strong>${money(patient.income)}</strong>
          </div>
          <div class="metric">
            <span>Medical expense/month</span>
            <strong>${money(patient.expense)}</strong>
          </div>
          <div class="metric">
            <span>Sessions needed</span>
            <strong>${patient.needed}</strong>
          </div>
          <div class="metric">
            <span>Sessions funded</span>
            <strong>${patient.funded || 0}</strong>
          </div>
        </div>
        <div class="progress-meta">
          <span>${money(patient.raised)} raised</span>
          <span>${percentage.toFixed(0)}%</span>
        </div>
        <div class="progress">
          <div style="width:${percentage}%"></div>
        </div>
        <div class="progress-meta">
          <span>Target: ${money(patient.target)}</span>
          <span>Remaining: ${money(Math.max(0, patient.target - patient.raised))}</span>
        </div>
        <div class="patient-actions">
          <button
            class="btn primary"
            onclick="sponsor('${patient.id}', 15, 1)"
          >
            Sponsor 1 Session • $15
          </button>
          <button
            class="btn ghost"
            onclick="sponsor('${patient.id}', 60, 4)"
          >
            Monthly Package • $60
          </button>
        </div>
      </article>
    `;
  }).join('') || '<div class="empty">No matching patients found.</div>';

  renderPatientSelect();
}

function sponsor(id, amount, sessions) {
  const data = getData();
  const patient = data.patients.find((item) => item.id === id);
  if (!patient) return;

  if (!confirm(`Confirm demo sponsorship of $${amount} for ${patient.name}?`)) {
    return;
  }

  patient.raised = (patient.raised || 0) + amount;
  patient.funded = (patient.funded || 0) + sessions;
  data.donations.unshift({
    patientId: id,
    patient: patient.name,
    amount,
    sessions,
    package: sessions === 1 ? '1 session' : 'Monthly package',
    date: new Date().toISOString().slice(0, 10),
  });

  saveData(data);
  renderPatients();
  alert(`Demo sponsorship recorded!\n${money(amount)} added for ${patient.name}.`);
}

function renderPatientSelect() {
  const select = document.getElementById('attendancePatient');

  if (select) {
    const data = getData();
    select.innerHTML = data.patients.map((patient) => `
      <option value="${escapeHtml(patient.id)}">
        ${escapeHtml(patient.name)} (${escapeHtml(patient.id)})
      </option>
    `).join('');
  }
}

function renderTreatment() {
  const data = getData();
  const attendanceTable = document.getElementById('attendanceTable');
  const donationTable = document.getElementById('donationTable');

  if (attendanceTable) {
    attendanceTable.innerHTML = data.records.map((record) => `
      <tr>
        <td>${escapeHtml(record.patient)}</td>
        <td>${escapeHtml(record.date)}</td>
        <td>
          <span class="badge ${record.status.toLowerCase()}">
            ${escapeHtml(record.status)}
          </span>
        </td>
        <td>${escapeHtml(record.notes || '—')}</td>
      </tr>
    `).join('') || `
      <tr>
        <td colspan="4" class="empty">No attendance records yet.</td>
      </tr>
    `;
  }

  if (donationTable) {
    donationTable.innerHTML = data.donations.map((donation) => `
      <tr>
        <td>${escapeHtml(donation.patient)}</td>
        <td>${escapeHtml(donation.package)}</td>
        <td>${money(donation.amount)}</td>
        <td>${escapeHtml(donation.date)}</td>
      </tr>
    `).join('') || `
      <tr>
        <td colspan="4" class="empty">No sponsorship activity yet.</td>
      </tr>
    `;
  }

  renderPatientSelect();
}

document.addEventListener('DOMContentLoaded', () => {
  updateHome();
  renderPatients();
  renderTreatment();

  const search = document.getElementById('patientSearch');
  if (search) search.addEventListener('input', renderPatients);

  const showAddPatient = document.getElementById('showAddPatient');
  const addPatientPanel = document.getElementById('addPatientPanel');

  if (showAddPatient && addPatientPanel) {
    showAddPatient.onclick = () => addPatientPanel.classList.toggle('hidden');
  }

  const cancelAdd = document.getElementById('cancelAdd');
  if (cancelAdd && addPatientPanel) {
    cancelAdd.onclick = () => addPatientPanel.classList.add('hidden');
  }

  const patientForm = document.getElementById('patientForm');
  if (patientForm) {
    patientForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(patientForm);
      const data = getData();
      const patient = {
        id: 'DIA-' + String(101 + data.patients.length).padStart(3, '0'),
        name: formData.get('name').trim(),
        hospital: formData.get('hospital').trim(),
        income: +formData.get('income'),
        expense: +formData.get('expense'),
        needed: +formData.get('needed'),
        target: +formData.get('target'),
        raised: 0,
        funded: 0,
      };

      data.patients.push(patient);
      saveData(data);
      patientForm.reset();
      addPatientPanel.classList.add('hidden');
      renderPatients();
      alert('Patient added to the directory!');
    });
  }

  const attendanceForm = document.getElementById('attendanceForm');
  if (attendanceForm) {
    attendanceForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(attendanceForm);
      const data = getData();
      const patient = data.patients.find(
        (item) => item.id === formData.get('patient'),
      );

      data.records.unshift({
        patient: patient?.name || formData.get('patient'),
        date: formData.get('date'),
        status: formData.get('status'),
        notes: formData.get('notes'),
      });

      saveData(data);
      attendanceForm.reset();
      renderTreatment();
      alert('Attendance record added.');
    });
  }

  const clearRecords = document.getElementById('clearRecords');
  if (clearRecords) {
    clearRecords.onclick = () => {
      if (confirm('Clear all attendance records?')) {
        const data = getData();
        data.records = [];
        saveData(data);
        renderTreatment();
      }
    };
  }

  const dateInput = document.querySelector('#attendanceForm input[name=date]');
  if (dateInput) {
    dateInput.value = new Date().toISOString().slice(0, 10);
  }
});
