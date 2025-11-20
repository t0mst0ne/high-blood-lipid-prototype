import './style.css'
import { generateMockPatient, AVAILABLE_IDS } from './mock_data.js'

console.log('main.js loaded');
// alert('System Ready. Please enter a Chart No.');

// Populate Autocomplete
const datalist = document.querySelector('#chart-numbers');
AVAILABLE_IDS.forEach(id => {
  const option = document.createElement('option');
  option.value = id;
  datalist.appendChild(option);
});

document.querySelector('#search-btn').addEventListener('click', handleSearch);
document.querySelector('#patient-id-input').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleSearch();
});

let currentPatientData = null;

function handleSearch() {
  const input = document.querySelector('#patient-id-input');
  const chartNo = input.value.trim();

  if (!chartNo) {
    alert('Please enter a Chart No');
    return;
  }

  try {
    // 1. Generate fresh mock data
    let patient = generateMockPatient(chartNo);

    // 2. Check for saved data in localStorage
    const savedJson = localStorage.getItem(`lipid_patient_${chartNo}`);
    if (savedJson) {
      const savedData = JSON.parse(savedJson);
      console.log('Loaded saved data for', chartNo);

      // Merge saved editable fields
      // Eligibility
      if (savedData.eligibility) {
        patient.eligibility.isEligible = savedData.eligibility.isEligible;
        patient.eligibility.checks = savedData.eligibility.checks;
      }
      // Risk Assessment
      if (savedData.riskAssessment) {
        patient.riskAssessment.level = savedData.riskAssessment.level;
        patient.riskAssessment.factors = savedData.riskAssessment.factors;
        // We don't overwrite criteria as it might be complex, but factors drive the logic
      }
      // Status (Target LDL)
      if (savedData.status) {
        patient.status.targetLdl = savedData.status.targetLdl;
      }
    }

    currentPatientData = patient;
    console.log('Rendering Data:', patient);
    renderDashboard(patient);
  } catch (error) {
    console.error('Error generating or rendering data:', error);
    alert('Error: ' + error.message);
  }
}

const RISK_FACTORS = [
  { id: 'recent_mi', label: '一年內曾發生心肌梗塞' },
  { id: 'history_mi_2', label: '兩次(含)以上心肌梗塞病史' },
  { id: 'multivessel_cad', label: '多支冠狀動脈阻塞' },
  { id: 'acs_diabetes', label: '急性冠心症 (ACS) 合併糖尿病' },
  { id: 'cad_pad_carotid', label: '冠狀動脈疾病 合併 周邊動脈疾病或頸動脈狹窄' },
  { id: 'pad_cad_carotid', label: '周邊動脈疾病 合併 冠狀動脈疾病或頸動脈狹窄' },
  { id: 'cad', label: '冠狀動脈疾病 (CAD)' },
  { id: 'stroke', label: '缺血性腦中風' },
  { id: 'pad', label: '周邊動脈疾病 (PAD)' },
  { id: 'diabetes', label: '糖尿病' },
  { id: 'ckd', label: '慢性腎臟病 (CKD Stage 3b-5)' },
  { id: 'fh', label: '家族性高膽固醇血症 (FH)' }
];

function renderDashboard(data) {
  const dashboard = document.querySelector('#dashboard');
  dashboard.classList.remove('hidden');

  // Calculate status color
  const ldlStatus = data.labs.ldl <= data.status.targetLdl ? 'success' : 'danger';
  const ldlStatusText = ldlStatus === 'success' ? '已達標' : '未達標';

  // Map mock data factors to IDs for pre-checking
  const checkedFactors = new Set();
  // Map known factor strings to IDs (simple mapping for demo)
  const factorMap = {
    'Acute Myocardial Infarction (Recent)': 'recent_mi',
    'Diabetes Mellitus': 'diabetes',
    'Hypertension': 'hypertension', // Not in list but keeps data
    'Ischemic Stroke': 'stroke',
    'Chronic Kidney Disease': 'ckd'
  };

  // If we have raw factors (from mock), map them. If we have saved IDs (from save), use them.
  data.riskAssessment.factors.forEach(f => {
    if (RISK_FACTORS.some(rf => rf.id === f)) {
      checkedFactors.add(f); // It's already an ID
    } else if (factorMap[f]) {
      checkedFactors.add(factorMap[f]);
    }
  });

  // Special case for the hardcoded 'ACS + Diabetes' criteria in mock data
  if (data.riskAssessment.criteria === 'ACS + Diabetes' && !checkedFactors.has('acs_diabetes')) {
    checkedFactors.add('acs_diabetes');
    checkedFactors.add('diabetes');
  }

  dashboard.innerHTML = `
    <div class="dashboard-actions" style="grid-column: span 2; display: flex; justify-content: flex-end; margin-bottom: 1rem;">
      <button id="save-btn" style="background: var(--accent-success); display: flex; align-items: center; gap: 0.5rem;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
        儲存變更
      </button>
    </div>

    <!-- Patient Info Card -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">病人基本資料</div>
        <div class="status-badge status-success">收案中</div>
      </div>
      <div class="data-row">
        <span class="label">姓名</span>
        <span class="value">${data.demographics.name}</span>
      </div>
      <div class="data-row">
        <span class="label">病歷號</span>
        <span class="value">${data.demographics.chartNo}</span>
      </div>
      <div class="data-row">
        <span class="label">年齡 / 性別</span>
        <span class="value">${data.demographics.age} / ${data.demographics.gender}</span>
      </div>
      <div class="data-row">
        <span class="label">入院日期</span>
        <span class="value">${data.admission.admissionDate}</span>
      </div>
    </div>

    <!-- Eligibility & Status -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">收案資格檢核</div>
        <div id="eligibility-badge" class="status-badge status-${data.eligibility.isEligible ? 'success' : 'danger'}">
          ${data.eligibility.isEligible ? '符合資格' : '不符資格'}
        </div>
      </div>
      <div class="checklist" id="eligibility-checklist">
        ${Object.entries(data.eligibility.checks).map(([key, check]) => `
          <label class="check-item interactive">
            <input type="checkbox" class="eligibility-check" data-key="${key}" ${check.pass ? 'checked' : ''}>
            <span class="text">${check.label}</span>
          </label>
        `).join('')}
      </div>
    </div>

    <!-- Risk Profile Card -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">風險分級</div>
        <div id="risk-badge" class="status-badge status-danger">${data.riskAssessment.level} Risk</div>
      </div>
      <div class="data-row">
        <span class="label">LDL-C 治療目標</span>
        <span id="target-ldl-display" class="value">< ${data.status.targetLdl} mg/dL</span>
      </div>
      <div style="margin-top: 1rem;">
        <div class="label" style="margin-bottom: 0.5rem;">風險因子 (請勾選):</div>
        <div class="checklist" id="risk-checklist">
          ${RISK_FACTORS.map(factor => `
            <label class="check-item interactive">
              <input type="checkbox" class="risk-check" data-id="${factor.id}" ${checkedFactors.has(factor.id) ? 'checked' : ''}>
              <span class="text">${factor.label}</span>
            </label>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Lipid Status Card -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">血脂控制狀態</div>
        <div class="status-badge status-${ldlStatus}">${ldlStatusText}</div>
      </div>
      <div style="text-align: center;">
        <div class="label">目前 LDL-C</div>
        <div class="highlight-value" style="color: var(--accent-${ldlStatus})">${data.labs.ldl} <span style="font-size:1rem; color:var(--text-muted)">mg/dL</span></div>
        <div id="target-text-display" class="target-text">目標: < ${data.status.targetLdl} mg/dL</div>
      </div>
      <div style="margin-top: 1.5rem; border-top: 1px solid var(--glass-border); padding-top: 1rem;">
        <div class="data-row">
          <span class="label">HDL-C</span>
          <span class="value">${data.labs.hdl}</span>
        </div>
        <div class="data-row">
          <span class="label">三酸甘油酯 (TG)</span>
          <span class="value">${data.labs.tg}</span>
        </div>
         <div class="data-row">
          <span class="label">糖化血色素 (HbA1c)</span>
          <span class="value">${data.labs.hba1c}%</span>
        </div>
      </div>
    </div>

    <!-- Timeline & Action -->
    <div class="card" style="grid-column: span 2;">
      <div class="card-header">
        <div class="card-title">照護時程</div>
        <div class="status-badge status-warning">下次追蹤: ${data.status.nextFollowUp}</div>
      </div>
      <div class="timeline">
        ${data.status.timeline.map((step, index) => `
          <div class="timeline-step ${step.status}">
            <div class="circle">${index + 1}</div>
            <div class="content">
              <div class="step-label">${step.phase}</div>
              <div class="step-desc">${step.label}</div>
              <div class="step-date">${step.date}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Lifestyle Assessment -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">生活型態評估</div>
        <div class="status-badge status-success">總分: ${data.lifestyle.score}</div>
      </div>
      <div class="lifestyle-grid">
        ${Object.entries(data.lifestyle.domains).map(([key, domain]) => `
          <div class="lifestyle-item">
            <div class="domain-name">${key.charAt(0).toUpperCase() + key.slice(1)}</div>
            <div class="progress-bar">
              <div class="fill" style="width: ${(domain.score / domain.max) * 100}%"></div>
            </div>
            <div class="domain-score">${domain.score}/${domain.max}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Attach event listeners
  document.querySelector('#save-btn').addEventListener('click', saveCurrentPatient);

  const checkboxes = dashboard.querySelectorAll('.eligibility-check');
  checkboxes.forEach(cb => {
    cb.addEventListener('change', updateEligibilityStatus);
  });

  const riskCheckboxes = dashboard.querySelectorAll('.risk-check');
  riskCheckboxes.forEach(cb => {
    cb.addEventListener('change', updateRiskProfile);
  });

  // Initial calculation to ensure UI matches data
  updateRiskProfile();
  updateEligibilityStatus();
}

function saveCurrentPatient() {
  if (!currentPatientData) return;

  const chartNo = currentPatientData.demographics.chartNo;

  // 1. Capture Eligibility State
  const eligibilityChecks = {};
  let isEligible = true;
  document.querySelectorAll('.eligibility-check').forEach(cb => {
    const key = cb.dataset.key;
    const pass = cb.checked;
    if (!pass) isEligible = false;

    // Preserve original label/value if possible, just update pass
    eligibilityChecks[key] = {
      ...currentPatientData.eligibility.checks[key],
      pass: pass
    };
  });

  // 2. Capture Risk State
  const riskFactors = [];
  document.querySelectorAll('.risk-check').forEach(cb => {
    if (cb.checked) {
      riskFactors.push(cb.dataset.id);
    }
  });

  // Read calculated values from DOM (or recalculate)
  const riskBadge = document.querySelector('#risk-badge');
  const riskLevel = riskBadge.textContent.replace(' Risk', '');

  // Determine target based on level (logic duplication but safe)
  let targetLdl = 100;
  if (riskLevel.includes('Extreme')) targetLdl = 55;
  else if (riskLevel.includes('Very High')) targetLdl = 70;

  // 3. Construct Save Object
  const dataToSave = {
    eligibility: {
      isEligible: isEligible,
      checks: eligibilityChecks
    },
    riskAssessment: {
      level: riskLevel,
      factors: riskFactors
    },
    status: {
      targetLdl: targetLdl
    }
  };

  // 4. Save to LocalStorage
  try {
    localStorage.setItem(`lipid_patient_${chartNo}`, JSON.stringify(dataToSave));
    alert('儲存成功！ (Saved successfully)');
  } catch (e) {
    console.error(e);
    alert('儲存失敗 (Save failed)');
  }
}

function updateEligibilityStatus() {
  const checkboxes = document.querySelectorAll('.eligibility-check');
  const badge = document.querySelector('#eligibility-badge');

  let allChecked = true;
  checkboxes.forEach(cb => {
    if (!cb.checked) allChecked = false;
  });

  if (allChecked) {
    badge.className = 'status-badge status-success';
    badge.textContent = '符合資格';
  } else {
    badge.className = 'status-badge status-danger';
    badge.textContent = '不符資格';
  }
}

function updateRiskProfile() {
  const checkboxes = document.querySelectorAll('.risk-check');
  const checkedIds = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.dataset.id);

  let level = 'High'; // Default base
  let target = 100;

  // Extreme Risk Criteria
  const extremeFactors = ['recent_mi', 'history_mi_2', 'multivessel_cad', 'acs_diabetes', 'cad_pad_carotid', 'pad_cad_carotid'];
  const isExtreme = checkedIds.some(id => extremeFactors.includes(id));

  // Very High Risk Criteria
  const veryHighFactors = ['cad', 'stroke', 'pad', 'diabetes', 'ckd', 'fh'];
  const isVeryHigh = checkedIds.some(id => veryHighFactors.includes(id));

  if (isExtreme) {
    level = 'Extreme';
    target = 55;
  } else if (isVeryHigh) {
    level = 'Very High';
    target = 70;
  }

  // Update UI
  const badge = document.querySelector('#risk-badge');
  const targetDisplay = document.querySelector('#target-ldl-display');
  const targetTextDisplay = document.querySelector('#target-text-display');

  if (badge) {
    badge.textContent = `${level} Risk`;
    badge.className = `status-badge status-${level === 'Extreme' ? 'danger' : (level === 'Very High' ? 'warning' : 'success')}`;
  }

  if (targetDisplay) {
    targetDisplay.textContent = `< ${target} mg/dL`;
  }

  if (targetTextDisplay) {
    targetTextDisplay.textContent = `目標: < ${target} mg/dL`;
  }
}
