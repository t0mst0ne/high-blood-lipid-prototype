(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&l(n)}).observe(document,{childList:!0,subtree:!0});function i(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function l(s){if(s.ep)return;s.ep=!0;const r=i(s);fetch(s.href,r)}})();const k=["12345678","00000001","00000002"],S=e=>{const a=new Date;if(e==="12345678"){const m=new Date(a);m.setDate(a.getDate()-14);const u=new Date(a);return u.setDate(a.getDate()-10),{demographics:{chartNo:"12345678",name:"Wang, Da-Ming",idNo:"A123456789",dob:"1965-05-20",gender:"M",age:59},admission:{admissionDate:m.toISOString().split("T")[0],dischargeDate:u.toISOString().split("T")[0],diagnosis:["I21.0","E11.9","I10"],procedures:["PCI (DES x 2)"]},history:{hasACS:!0,hasMI:!0,miHistory:"First episode",hasDiabetes:!0,hasPAD:!1,hasStroke:!1,smoking:!0},riskAssessment:{level:"Extreme",criteria:"ACS + Diabetes",factors:["Acute Myocardial Infarction (Recent)","Diabetes Mellitus","Smoking","Hypertension"]},eligibility:{isEligible:!0,checks:{age:{pass:!0,value:59,label:"Age > 18"},event:{pass:!0,value:"Acute MI",label:"New Acute Event"},exclusion:{pass:!0,label:"No Duplicate Enrollment"},reEnrollment:{pass:!0,label:"Re-enrollment Check"}}},labs:{date:m.toISOString().split("T")[0],ldl:145,hdl:32,tg:210,tc:219,hba1c:7.8,creatinine:1.1,egfr:75},lifestyle:{score:65,assessmentDate:u.toISOString().split("T")[0],domains:{nutrition:{score:12,max:20,status:"Needs Improvement"},physicalActivity:{score:5,max:20,status:"Poor"},substance:{score:10,max:20,status:"Smoker"},sleepStress:{score:18,max:20,status:"Good"},social:{score:20,max:20,status:"Excellent"}}},status:{isEnrolled:!0,enrollmentDate:u.toISOString().split("T")[0],targetLdl:55,currentPhase:"T1",nextFollowUp:new Date(u.getTime()+1008*60*60*1e3).toISOString().split("T")[0],timeline:[{phase:"T0",label:"Enrollment",date:u.toISOString().split("T")[0],status:"completed"},{phase:"T1",label:"6-8 Weeks",date:new Date(u.getTime()+1008*60*60*1e3).toISOString().split("T")[0],status:"upcoming"},{phase:"T_Long",label:"6 Months",date:new Date(u.getTime()+4320*60*60*1e3).toISOString().split("T")[0],status:"pending"}]}}}if(e==="00000001")return{demographics:{chartNo:"00000001",name:"Lin, Mei-Ling",idNo:"B223456789",dob:"1950-08-15",gender:"F",age:74},admission:{admissionDate:"2025-10-01",dischargeDate:"2025-10-05",diagnosis:["I63.9","N18.3"],procedures:[]},history:{hasACS:!1,hasMI:!1,miHistory:null,hasDiabetes:!1,hasPAD:!1,hasStroke:!0,smoking:!1},riskAssessment:{level:"Very High",criteria:"Stroke + CKD",factors:["Ischemic Stroke","Chronic Kidney Disease"]},eligibility:{isEligible:!0,checks:{age:{pass:!0,value:74,label:"Age > 18"},event:{pass:!0,value:"Stroke",label:"New Acute Event"},exclusion:{pass:!0,label:"No Duplicate Enrollment"},reEnrollment:{pass:!0,label:"Re-enrollment Check"}}},labs:{date:"2025-10-01",ldl:110,hdl:45,tg:150,tc:185,hba1c:5.8,creatinine:1.4,egfr:45},lifestyle:{score:80,assessmentDate:"2025-10-05",domains:{nutrition:{score:18,max:20,status:"Good"},physicalActivity:{score:15,max:20,status:"Good"},substance:{score:20,max:20,status:"Excellent"},sleepStress:{score:12,max:20,status:"Fair"},social:{score:15,max:20,status:"Good"}}},status:{isEnrolled:!0,enrollmentDate:"2025-10-05",targetLdl:70,currentPhase:"T1",nextFollowUp:"2025-11-15",timeline:[{phase:"T0",label:"Enrollment",date:"2025-10-05",status:"completed"},{phase:"T1",label:"6-8 Weeks",date:"2025-11-15",status:"upcoming"},{phase:"T_Long",label:"6 Months",date:"2026-04-05",status:"pending"}]}};if(e==="00000002")return{demographics:{chartNo:"00000002",name:"Chen, Jian-Hong",idNo:"C123456789",dob:"1975-03-10",gender:"M",age:49},admission:{admissionDate:"2025-11-15",dischargeDate:"2025-11-18",diagnosis:["E11.9"],procedures:[]},history:{hasACS:!1,hasMI:!1,miHistory:null,hasDiabetes:!0,hasPAD:!1,hasStroke:!1,smoking:!0},riskAssessment:{level:"High",criteria:"Diabetes w/o other major factors",factors:["Diabetes Mellitus","Smoking"]},eligibility:{isEligible:!1,checks:{age:{pass:!0,value:49,label:"Age > 18"},event:{pass:!1,value:"None",label:"New Acute Event"},exclusion:{pass:!0,label:"No Duplicate Enrollment"},reEnrollment:{pass:!0,label:"Re-enrollment Check"}}},labs:{date:"2025-11-15",ldl:130,hdl:38,tg:180,tc:204,hba1c:8.2,creatinine:.9,egfr:90},lifestyle:{score:50,assessmentDate:"2025-11-18",domains:{nutrition:{score:10,max:20,status:"Poor"},physicalActivity:{score:5,max:20,status:"Poor"},substance:{score:10,max:20,status:"Smoker"},sleepStress:{score:15,max:20,status:"Good"},social:{score:10,max:20,status:"Fair"}}},status:{isEnrolled:!1,enrollmentDate:null,targetLdl:100,currentPhase:null,nextFollowUp:null,timeline:[]}};const i=e.split("").reduce((m,u)=>m+u.charCodeAt(0),0),l=()=>{const m=Math.sin(i++)*1e4;return m-Math.floor(m)},s=["Extreme","Very High","High","Moderate"],r=s[Math.floor(l()*s.length)],n=new Date;n.setDate(n.getDate()-Math.floor(l()*30));const o=new Date(n);o.setDate(o.getDate()+Math.floor(l()*10)+2);const t=l()>.5,c=Math.floor(l()*100)+40,g=Math.floor(l()*40)+30,d=Math.floor(l()*150)+50,f=c+g+d/5;return{demographics:{chartNo:e,name:`Patient ${e}`,idNo:`A1${Math.floor(l()*1e8)}`,dob:"1960-01-01",gender:l()>.5?"M":"F",age:64},admission:{admissionDate:n.toISOString().split("T")[0],dischargeDate:o.toISOString().split("T")[0],diagnosis:["I21.9","E11.9"],procedures:["PCI"]},riskAssessment:{level:r,criteria:"Random Generated",factors:["Acute MI","Diabetes","Hypertension"]},eligibility:{isEligible:!0,checks:{age:{pass:!0,value:64,label:"Age > 18"},event:{pass:!0,value:"Acute MI",label:"New Acute Event"},exclusion:{pass:!0,label:"No Duplicate Enrollment"},reEnrollment:{pass:!0,label:"Re-enrollment Check"}}},labs:{date:new Date().toISOString().split("T")[0],ldl:c,hdl:g,tg:d,tc:Math.floor(f),hba1c:6.5,creatinine:1,egfr:80},lifestyle:{score:70,assessmentDate:o.toISOString().split("T")[0],domains:{nutrition:{score:14,max:20,status:"Average"},physicalActivity:{score:10,max:20,status:"Average"},substance:{score:15,max:20,status:"Good"},sleepStress:{score:15,max:20,status:"Good"},social:{score:16,max:20,status:"Good"}}},status:{isEnrolled:t,enrollmentDate:t?o.toISOString().split("T")[0]:null,targetLdl:r==="Extreme"?55:r==="Very High"?70:100,currentPhase:"T1",nextFollowUp:"2025-12-20",timeline:[{phase:"T0",label:"Enrollment",date:o.toISOString().split("T")[0],status:"completed"},{phase:"T1",label:"6-8 Weeks",date:"2025-12-20",status:"upcoming"},{phase:"T_Long",label:"6 Months",date:"2026-05-20",status:"pending"}]}}};console.log("main.js loaded");const D=document.querySelector("#chart-numbers");k.forEach(e=>{const a=document.createElement("option");a.value=e,D.appendChild(a)});document.querySelector("#search-btn").addEventListener("click",y);document.querySelector("#patient-id-input").addEventListener("keypress",e=>{e.key==="Enter"&&y()});let p=null;function y(){const a=document.querySelector("#patient-id-input").value.trim();if(!a){alert("Please enter a Chart No");return}try{let i=S(a);const l=localStorage.getItem(`lipid_patient_${a}`);if(l){const s=JSON.parse(l);console.log("Loaded saved data for",a),s.eligibility&&(i.eligibility.isEligible=s.eligibility.isEligible,i.eligibility.checks=s.eligibility.checks),s.riskAssessment&&(i.riskAssessment.level=s.riskAssessment.level,i.riskAssessment.factors=s.riskAssessment.factors),s.status&&(i.status.targetLdl=s.status.targetLdl)}p=i,console.log("Rendering Data:",i),x(i)}catch(i){console.error("Error generating or rendering data:",i),alert("Error: "+i.message)}}const h=[{id:"recent_mi",label:"一年內曾發生心肌梗塞"},{id:"history_mi_2",label:"兩次(含)以上心肌梗塞病史"},{id:"multivessel_cad",label:"多支冠狀動脈阻塞"},{id:"acs_diabetes",label:"急性冠心症 (ACS) 合併糖尿病"},{id:"cad_pad_carotid",label:"冠狀動脈疾病 合併 周邊動脈疾病或頸動脈狹窄"},{id:"pad_cad_carotid",label:"周邊動脈疾病 合併 冠狀動脈疾病或頸動脈狹窄"},{id:"cad",label:"冠狀動脈疾病 (CAD)"},{id:"stroke",label:"缺血性腦中風"},{id:"pad",label:"周邊動脈疾病 (PAD)"},{id:"diabetes",label:"糖尿病"},{id:"ckd",label:"慢性腎臟病 (CKD Stage 3b-5)"},{id:"fh",label:"家族性高膽固醇血症 (FH)"}];function x(e){const a=document.querySelector("#dashboard");a.classList.remove("hidden");const i=e.labs.ldl<=e.status.targetLdl?"success":"danger",l=i==="success"?"已達標":"未達標",s=new Set,r={"Acute Myocardial Infarction (Recent)":"recent_mi","Diabetes Mellitus":"diabetes",Hypertension:"hypertension","Ischemic Stroke":"stroke","Chronic Kidney Disease":"ckd"};e.riskAssessment.factors.forEach(t=>{h.some(c=>c.id===t)?s.add(t):r[t]&&s.add(r[t])}),e.riskAssessment.criteria==="ACS + Diabetes"&&!s.has("acs_diabetes")&&(s.add("acs_diabetes"),s.add("diabetes")),a.innerHTML=`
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
        <span class="value">${e.demographics.name}</span>
      </div>
      <div class="data-row">
        <span class="label">病歷號</span>
        <span class="value">${e.demographics.chartNo}</span>
      </div>
      <div class="data-row">
        <span class="label">年齡 / 性別</span>
        <span class="value">${e.demographics.age} / ${e.demographics.gender}</span>
      </div>
      <div class="data-row">
        <span class="label">入院日期</span>
        <span class="value">${e.admission.admissionDate}</span>
      </div>
    </div>

    <!-- Eligibility & Status -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">收案資格檢核</div>
        <div id="eligibility-badge" class="status-badge status-${e.eligibility.isEligible?"success":"danger"}">
          ${e.eligibility.isEligible?"符合資格":"不符資格"}
        </div>
      </div>
      <div class="checklist" id="eligibility-checklist">
        ${Object.entries(e.eligibility.checks).map(([t,c])=>`
          <label class="check-item interactive">
            <input type="checkbox" class="eligibility-check" data-key="${t}" ${c.pass?"checked":""}>
            <span class="text">${c.label}</span>
          </label>
        `).join("")}
      </div>
    </div>

    <!-- Risk Profile Card -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">風險分級</div>
        <div id="risk-badge" class="status-badge status-danger">${e.riskAssessment.level} Risk</div>
      </div>
      <div class="data-row">
        <span class="label">LDL-C 治療目標</span>
        <span id="target-ldl-display" class="value">< ${e.status.targetLdl} mg/dL</span>
      </div>
      <div style="margin-top: 1rem;">
        <div class="label" style="margin-bottom: 0.5rem;">風險因子 (請勾選):</div>
        <div class="checklist" id="risk-checklist">
          ${h.map(t=>`
            <label class="check-item interactive">
              <input type="checkbox" class="risk-check" data-id="${t.id}" ${s.has(t.id)?"checked":""}>
              <span class="text">${t.label}</span>
            </label>
          `).join("")}
        </div>
      </div>
    </div>

    <!-- Lipid Status Card -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">血脂控制狀態</div>
        <div class="status-badge status-${i}">${l}</div>
      </div>
      <div style="text-align: center;">
        <div class="label">目前 LDL-C</div>
        <div class="highlight-value" style="color: var(--accent-${i})">${e.labs.ldl} <span style="font-size:1rem; color:var(--text-muted)">mg/dL</span></div>
        <div id="target-text-display" class="target-text">目標: < ${e.status.targetLdl} mg/dL</div>
      </div>
      <div style="margin-top: 1.5rem; border-top: 1px solid var(--glass-border); padding-top: 1rem;">
        <div class="data-row">
          <span class="label">HDL-C</span>
          <span class="value">${e.labs.hdl}</span>
        </div>
        <div class="data-row">
          <span class="label">三酸甘油酯 (TG)</span>
          <span class="value">${e.labs.tg}</span>
        </div>
         <div class="data-row">
          <span class="label">糖化血色素 (HbA1c)</span>
          <span class="value">${e.labs.hba1c}%</span>
        </div>
      </div>
    </div>

    <!-- Timeline & Action -->
    <div class="card" style="grid-column: span 2;">
      <div class="card-header">
        <div class="card-title">照護時程</div>
        <div class="status-badge status-warning">下次追蹤: ${e.status.nextFollowUp}</div>
      </div>
      <div class="timeline">
        ${e.status.timeline.map((t,c)=>`
          <div class="timeline-step ${t.status}">
            <div class="circle">${c+1}</div>
            <div class="content">
              <div class="step-label">${t.phase}</div>
              <div class="step-desc">${t.label}</div>
              <div class="step-date">${t.date}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>

    <!-- Lifestyle Assessment -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">生活型態評估</div>
        <div class="status-badge status-success">總分: ${e.lifestyle.score}</div>
      </div>
      <div class="lifestyle-grid">
        ${Object.entries(e.lifestyle.domains).map(([t,c])=>`
          <div class="lifestyle-item">
            <div class="domain-name">${t.charAt(0).toUpperCase()+t.slice(1)}</div>
            <div class="progress-bar">
              <div class="fill" style="width: ${c.score/c.max*100}%"></div>
            </div>
            <div class="domain-score">${c.score}/${c.max}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `,document.querySelector("#save-btn").addEventListener("click",E),a.querySelectorAll(".eligibility-check").forEach(t=>{t.addEventListener("change",v)}),a.querySelectorAll(".risk-check").forEach(t=>{t.addEventListener("change",b)}),b(),v()}function E(){if(!p)return;const e=p.demographics.chartNo,a={};let i=!0;document.querySelectorAll(".eligibility-check").forEach(t=>{const c=t.dataset.key,g=t.checked;g||(i=!1),a[c]={...p.eligibility.checks[c],pass:g}});const l=[];document.querySelectorAll(".risk-check").forEach(t=>{t.checked&&l.push(t.dataset.id)});const r=document.querySelector("#risk-badge").textContent.replace(" Risk","");let n=100;r.includes("Extreme")?n=55:r.includes("Very High")&&(n=70);const o={eligibility:{isEligible:i,checks:a},riskAssessment:{level:r,factors:l},status:{targetLdl:n}};try{localStorage.setItem(`lipid_patient_${e}`,JSON.stringify(o)),alert("儲存成功！ (Saved successfully)")}catch(t){console.error(t),alert("儲存失敗 (Save failed)")}}function v(){const e=document.querySelectorAll(".eligibility-check"),a=document.querySelector("#eligibility-badge");let i=!0;e.forEach(l=>{l.checked||(i=!1)}),i?(a.className="status-badge status-success",a.textContent="符合資格"):(a.className="status-badge status-danger",a.textContent="不符資格")}function b(){const e=document.querySelectorAll(".risk-check"),a=Array.from(e).filter(d=>d.checked).map(d=>d.dataset.id);let i="High",l=100;const s=["recent_mi","history_mi_2","multivessel_cad","acs_diabetes","cad_pad_carotid","pad_cad_carotid"],r=a.some(d=>s.includes(d)),n=["cad","stroke","pad","diabetes","ckd","fh"],o=a.some(d=>n.includes(d));r?(i="Extreme",l=55):o&&(i="Very High",l=70);const t=document.querySelector("#risk-badge"),c=document.querySelector("#target-ldl-display"),g=document.querySelector("#target-text-display");t&&(t.textContent=`${i} Risk`,t.className=`status-badge status-${i==="Extreme"?"danger":i==="Very High"?"warning":"success"}`),c&&(c.textContent=`< ${l} mg/dL`),g&&(g.textContent=`目標: < ${l} mg/dL`)}
