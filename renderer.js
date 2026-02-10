const pages = [
  {
    title: '1. Loan Discovery & Eligibility Pre-check',
    description: 'Borrower starts on app and enters mobile number, PAN, and income bracket. Instant soft checks are triggered to verify broad eligibility.',
    integration: 'Account Aggregator lite profile + PAN verification API + Telecom KYC signal.',
    simulation: [
      'Requesting consent token for profile pull...',
      'PAN validated and mapped to applicant profile.',
      'Income band confidence score generated: 82%.',
      'Pre-check status: Eligible to continue.'
    ]
  },
  {
    title: '2. Digital KYC (CKYC + OCR + Liveness)',
    description: 'The applicant uploads ID documents and takes a selfie. AI OCR and liveness checks finish identity verification without branch visit.',
    integration: 'OCR provider + CKYC registry + Face match SDK.',
    simulation: [
      'Aadhaar/PAN image quality accepted by OCR model.',
      'CKYC record located and matched.',
      'Liveness challenge passed with 97% confidence.',
      'KYC status: Fully verified.'
    ]
  },
  {
    title: '3. Bank Statement Fetch via Account Aggregator',
    description: 'Customer grants consent for bank data sharing. Statements and transaction summaries are ingested automatically.',
    integration: 'RBI Account Aggregator gateway + bank connectors.',
    simulation: [
      'Consent artifact signed by customer.',
      '6 months statement data fetched from 2 linked accounts.',
      'Salary regularity and cashflow trends extracted.',
      'Data ingestion status: Complete.'
    ]
  },
  {
    title: '4. Employment & Income Verification',
    description: 'Employment details are cross-verified against payroll APIs and GST/business records for salaried or self-employed customers.',
    integration: 'Payroll API + GST verification + bureau-enriched employment graph.',
    simulation: [
      'Employer name matched in payroll registry.',
      'Net monthly income normalized to ₹92,000.',
      'Income stability index computed: 0.86.',
      'Verification outcome: Positive.'
    ]
  },
  {
    title: '5. Credit Bureau Pull & Fraud Screening',
    description: 'Credit bureau report, fraud consortium checks, and device intelligence are evaluated in a single automated decision layer.',
    integration: 'Credit bureau API + fraud consortium + device fingerprinting.',
    simulation: [
      'CIBIL score fetched: 782.',
      'No active fraud flags in consortium network.',
      'Device risk score low (0.12).',
      'Risk checkpoint: Cleared.'
    ]
  },
  {
    title: '6. AI Underwriting & Offer Generation',
    description: 'Policy engine and ML model calculate approved limit, pricing, tenure, and monthly EMI in real time.',
    integration: 'Underwriting rules engine + ML scorecard service.',
    simulation: [
      'Bureau score, income index, and obligations fed into model.',
      'Probability of default estimated at 1.9%.',
      'Eligible offer generated: ₹5,00,000 at 12.25% for 48 months.',
      'Offer decision: Auto-approved (STP).'
    ]
  },
  {
    title: '7. eNACH & eMandate Setup',
    description: 'Repayment mandate is created instantly using netbanking/UPI auth for auto-debit setup.',
    integration: 'eNACH provider + UPI autopay APIs.',
    simulation: [
      'Mandate request pushed to customer bank.',
      'UPI autopay authentication successful.',
      'Mandate reference generated and stored.',
      'Repayment setup: Active.'
    ]
  },
  {
    title: '8. eSign Loan Agreement',
    description: 'Loan contract is populated dynamically and signed digitally by the borrower.',
    integration: 'Digital document generation + Aadhaar eSign provider.',
    simulation: [
      'Loan agreement assembled with pricing and terms.',
      'OTP-based eSign challenge verified.',
      'Signed PDF hash anchored for audit.',
      'Contract execution: Completed.'
    ]
  },
  {
    title: '9. Disbursement & Core Banking Booking',
    description: 'Approved loan account is booked and funds are transferred to the borrower account in near-real time.',
    integration: 'Core lending platform + payment rails (IMPS/NEFT).',
    simulation: [
      'Loan account number generated: PL-2026-004218.',
      'Disbursement instruction sent to payment switch.',
      'Fund transfer confirmed with UTR reference.',
      'Disbursement status: Successful.'
    ]
  },
  {
    title: '10. Welcome, Servicing & Monitoring',
    description: 'Customer receives repayment schedule, app access, and automated monitoring alerts for lifecycle servicing.',
    integration: 'Notification gateway + collections analytics + CRM.',
    simulation: [
      'Repayment schedule delivered via email/SMS.',
      'Customer portal credentials activated.',
      'Early warning monitoring rules initialized.',
      'Journey outcome: End-to-end STP completed.'
    ],
    decision: {
      status: 'approved',
      title: 'Loan Approved & Disbursed',
      detail: 'No manual intervention was required across all 10 steps. This is a complete STP lending flow.'
    }
  }
];

const stepCounter = document.getElementById('stepCounter');
const progressBar = document.getElementById('progressBar');
const journeyList = document.getElementById('journeyList');
const pageTitle = document.getElementById('pageTitle');
const pageDesc = document.getElementById('pageDesc');
const integrationSummary = document.getElementById('integrationSummary');
const simulationLog = document.getElementById('simulationLog');
const simulationPanel = document.getElementById('simulationPanel');
const decisionCard = document.getElementById('decisionCard');
const simulateBtn = document.getElementById('simulateBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');

let currentStep = 0;

function renderJourneyMap() {
  journeyList.innerHTML = pages
    .map((page, index) => {
      const activeClass = index === currentStep ? 'active' : '';
      return `<li class="${activeClass}">${page.title}</li>`;
    })
    .join('');
}

function renderCurrentStep() {
  const page = pages[currentStep];
  stepCounter.textContent = `Step ${currentStep + 1} of ${pages.length}`;
  pageTitle.textContent = page.title;
  pageDesc.textContent = page.description;
  integrationSummary.textContent = page.integration;

  const percentage = ((currentStep + 1) / pages.length) * 100;
  progressBar.style.width = `${percentage}%`;

  simulationPanel.classList.add('hidden');
  decisionCard.classList.add('hidden');
  simulationLog.innerHTML = '';

  prevBtn.disabled = currentStep === 0;
  nextBtn.disabled = currentStep === pages.length - 1;
  restartBtn.classList.toggle('hidden', currentStep !== pages.length - 1);

  renderJourneyMap();
}

function simulateIntegration() {
  const page = pages[currentStep];
  simulationPanel.classList.remove('hidden');
  simulationLog.innerHTML = page.simulation.map((item) => `<li>${item}</li>`).join('');

  if (page.decision) {
    decisionCard.className = `decision-card ${page.decision.status}`;
    decisionCard.innerHTML = `<h4>${page.decision.title}</h4><p>${page.decision.detail}</p>`;
    decisionCard.classList.remove('hidden');
  }
}

simulateBtn.addEventListener('click', simulateIntegration);

prevBtn.addEventListener('click', () => {
  if (currentStep > 0) {
    currentStep -= 1;
    renderCurrentStep();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentStep < pages.length - 1) {
    currentStep += 1;
    renderCurrentStep();
  }
});

restartBtn.addEventListener('click', () => {
  currentStep = 0;
  renderCurrentStep();
});

renderCurrentStep();
