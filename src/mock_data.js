// Mock Data Generator for High Blood Lipid Case Management System

export const AVAILABLE_IDS = ['12345678', '00000001', '00000002'];

export const generateMockPatient = (chartNo) => {
  const today = new Date();

  // Specific Test Case for '12345678' (Extreme Risk)
  if (chartNo === '12345678') {
    const admissionDate = new Date(today);
    admissionDate.setDate(today.getDate() - 14);
    const dischargeDate = new Date(today);
    dischargeDate.setDate(today.getDate() - 10);

    return {
      demographics: {
        chartNo: '12345678',
        name: 'Wang, Da-Ming',
        idNo: 'A123456789',
        dob: '1965-05-20',
        gender: 'M',
        age: 59
      },
      admission: {
        admissionDate: admissionDate.toISOString().split('T')[0],
        dischargeDate: dischargeDate.toISOString().split('T')[0],
        diagnosis: ['I21.0', 'E11.9', 'I10'],
        procedures: ['PCI (DES x 2)']
      },
      history: {
        hasACS: true,
        hasMI: true,
        miHistory: 'First episode',
        hasDiabetes: true,
        hasPAD: false,
        hasStroke: false,
        smoking: true
      },
      riskAssessment: {
        level: 'Extreme',
        criteria: 'ACS + Diabetes',
        factors: ['Acute Myocardial Infarction (Recent)', 'Diabetes Mellitus', 'Smoking', 'Hypertension']
      },
      eligibility: {
        isEligible: true,
        checks: {
          age: { pass: true, value: 59, label: 'Age > 18' },
          event: { pass: true, value: 'Acute MI', label: 'New Acute Event' },
          exclusion: { pass: true, label: 'No Duplicate Enrollment' },
          reEnrollment: { pass: true, label: 'Re-enrollment Check' }
        }
      },
      labs: {
        date: admissionDate.toISOString().split('T')[0],
        ldl: 145,
        hdl: 32,
        tg: 210,
        tc: 219,
        hba1c: 7.8,
        creatinine: 1.1,
        egfr: 75
      },
      lifestyle: {
        score: 65,
        assessmentDate: dischargeDate.toISOString().split('T')[0],
        domains: {
          nutrition: { score: 12, max: 20, status: 'Needs Improvement' },
          physicalActivity: { score: 5, max: 20, status: 'Poor' },
          substance: { score: 10, max: 20, status: 'Smoker' },
          sleepStress: { score: 18, max: 20, status: 'Good' },
          social: { score: 20, max: 20, status: 'Excellent' }
        }
      },
      status: {
        isEnrolled: true,
        enrollmentDate: dischargeDate.toISOString().split('T')[0],
        targetLdl: 55,
        currentPhase: 'T1',
        nextFollowUp: new Date(dischargeDate.getTime() + (42 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0],
        timeline: [
          { phase: 'T0', label: 'Enrollment', date: dischargeDate.toISOString().split('T')[0], status: 'completed' },
          { phase: 'T1', label: '6-8 Weeks', date: new Date(dischargeDate.getTime() + (42 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0], status: 'upcoming' },
          { phase: 'T_Long', label: '6 Months', date: new Date(dischargeDate.getTime() + (180 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0], status: 'pending' }
        ]
      }
    };
  }

  // Test Case '00000001' (Very High Risk - Stroke + CKD)
  if (chartNo === '00000001') {
    return {
      demographics: {
        chartNo: '00000001',
        name: 'Lin, Mei-Ling',
        idNo: 'B223456789',
        dob: '1950-08-15',
        gender: 'F',
        age: 74
      },
      admission: {
        admissionDate: '2025-10-01',
        dischargeDate: '2025-10-05',
        diagnosis: ['I63.9', 'N18.3'], // Stroke, CKD 3
        procedures: []
      },
      history: {
        hasACS: false,
        hasMI: false,
        miHistory: null,
        hasDiabetes: false,
        hasPAD: false,
        hasStroke: true,
        smoking: false
      },
      riskAssessment: {
        level: 'Very High',
        criteria: 'Stroke + CKD',
        factors: ['Ischemic Stroke', 'Chronic Kidney Disease']
      },
      eligibility: {
        isEligible: true,
        checks: {
          age: { pass: true, value: 74, label: 'Age > 18' },
          event: { pass: true, value: 'Stroke', label: 'New Acute Event' },
          exclusion: { pass: true, label: 'No Duplicate Enrollment' },
          reEnrollment: { pass: true, label: 'Re-enrollment Check' }
        }
      },
      labs: {
        date: '2025-10-01',
        ldl: 110,
        hdl: 45,
        tg: 150,
        tc: 185,
        hba1c: 5.8,
        creatinine: 1.4,
        egfr: 45
      },
      lifestyle: {
        score: 80,
        assessmentDate: '2025-10-05',
        domains: {
          nutrition: { score: 18, max: 20, status: 'Good' },
          physicalActivity: { score: 15, max: 20, status: 'Good' },
          substance: { score: 20, max: 20, status: 'Excellent' },
          sleepStress: { score: 12, max: 20, status: 'Fair' },
          social: { score: 15, max: 20, status: 'Good' }
        }
      },
      status: {
        isEnrolled: true,
        enrollmentDate: '2025-10-05',
        targetLdl: 70,
        currentPhase: 'T1',
        nextFollowUp: '2025-11-15',
        timeline: [
          { phase: 'T0', label: 'Enrollment', date: '2025-10-05', status: 'completed' },
          { phase: 'T1', label: '6-8 Weeks', date: '2025-11-15', status: 'upcoming' },
          { phase: 'T_Long', label: '6 Months', date: '2026-04-05', status: 'pending' }
        ]
      }
    };
  }

  // Test Case '00000002' (High Risk - Diabetes only)
  if (chartNo === '00000002') {
    return {
      demographics: {
        chartNo: '00000002',
        name: 'Chen, Jian-Hong',
        idNo: 'C123456789',
        dob: '1975-03-10',
        gender: 'M',
        age: 49
      },
      admission: {
        admissionDate: '2025-11-15',
        dischargeDate: '2025-11-18',
        diagnosis: ['E11.9'], // Diabetes
        procedures: []
      },
      history: {
        hasACS: false,
        hasMI: false,
        miHistory: null,
        hasDiabetes: true,
        hasPAD: false,
        hasStroke: false,
        smoking: true
      },
      riskAssessment: {
        level: 'High',
        criteria: 'Diabetes w/o other major factors',
        factors: ['Diabetes Mellitus', 'Smoking']
      },
      eligibility: {
        isEligible: false,
        checks: {
          age: { pass: true, value: 49, label: 'Age > 18' },
          event: { pass: false, value: 'None', label: 'New Acute Event' }, // Not an acute event
          exclusion: { pass: true, label: 'No Duplicate Enrollment' },
          reEnrollment: { pass: true, label: 'Re-enrollment Check' }
        }
      },
      labs: {
        date: '2025-11-15',
        ldl: 130,
        hdl: 38,
        tg: 180,
        tc: 204,
        hba1c: 8.2,
        creatinine: 0.9,
        egfr: 90
      },
      lifestyle: {
        score: 50,
        assessmentDate: '2025-11-18',
        domains: {
          nutrition: { score: 10, max: 20, status: 'Poor' },
          physicalActivity: { score: 5, max: 20, status: 'Poor' },
          substance: { score: 10, max: 20, status: 'Smoker' },
          sleepStress: { score: 15, max: 20, status: 'Good' },
          social: { score: 10, max: 20, status: 'Fair' }
        }
      },
      status: {
        isEnrolled: false,
        enrollmentDate: null,
        targetLdl: 100,
        currentPhase: null,
        nextFollowUp: null,
        timeline: []
      }
    };
  }

  // Deterministic random based on chartNo for consistent results
  const seed = chartNo.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const random = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };

  const riskProfiles = ['Extreme', 'Very High', 'High', 'Moderate'];
  const risk = riskProfiles[Math.floor(random() * riskProfiles.length)];

  const admissionDate = new Date();
  admissionDate.setDate(admissionDate.getDate() - Math.floor(random() * 30)); // Recent admission

  const dischargeDate = new Date(admissionDate);
  dischargeDate.setDate(dischargeDate.getDate() + Math.floor(random() * 10) + 2);

  const isEnrolled = random() > 0.5;

  // Lab Data
  const ldl = Math.floor(random() * 100) + 40; // 40 - 140
  const hdl = Math.floor(random() * 40) + 30;
  const tg = Math.floor(random() * 150) + 50;
  const tc = ldl + hdl + (tg / 5);

  return {
    demographics: {
      chartNo: chartNo,
      name: `Patient ${chartNo}`,
      idNo: `A1${Math.floor(random() * 100000000)}`,
      dob: '1960-01-01',
      gender: random() > 0.5 ? 'M' : 'F',
      age: 64
    },
    admission: {
      admissionDate: admissionDate.toISOString().split('T')[0],
      dischargeDate: dischargeDate.toISOString().split('T')[0],
      diagnosis: ['I21.9', 'E11.9'], // Acute MI, Type 2 Diabetes
      procedures: ['PCI']
    },
    riskAssessment: {
      level: risk,
      criteria: 'Random Generated',
      factors: ['Acute MI', 'Diabetes', 'Hypertension']
    },
    eligibility: {
      isEligible: true,
      checks: {
        age: { pass: true, value: 64, label: 'Age > 18' },
        event: { pass: true, value: 'Acute MI', label: 'New Acute Event' },
        exclusion: { pass: true, label: 'No Duplicate Enrollment' },
        reEnrollment: { pass: true, label: 'Re-enrollment Check' }
      }
    },
    labs: {
      date: new Date().toISOString().split('T')[0],
      ldl: ldl,
      hdl: hdl,
      tg: tg,
      tc: Math.floor(tc),
      hba1c: 6.5,
      creatinine: 1.0,
      egfr: 80
    },
    lifestyle: {
      score: 70,
      assessmentDate: dischargeDate.toISOString().split('T')[0],
      domains: {
        nutrition: { score: 14, max: 20, status: 'Average' },
        physicalActivity: { score: 10, max: 20, status: 'Average' },
        substance: { score: 15, max: 20, status: 'Good' },
        sleepStress: { score: 15, max: 20, status: 'Good' },
        social: { score: 16, max: 20, status: 'Good' }
      }
    },
    status: {
      isEnrolled: isEnrolled,
      enrollmentDate: isEnrolled ? dischargeDate.toISOString().split('T')[0] : null,
      targetLdl: risk === 'Extreme' ? 55 : (risk === 'Very High' ? 70 : 100),
      currentPhase: 'T1',
      nextFollowUp: '2025-12-20',
      timeline: [
        { phase: 'T0', label: 'Enrollment', date: dischargeDate.toISOString().split('T')[0], status: 'completed' },
        { phase: 'T1', label: '6-8 Weeks', date: '2025-12-20', status: 'upcoming' },
        { phase: 'T_Long', label: '6 Months', date: '2026-05-20', status: 'pending' }
      ]
    }
  };
};
