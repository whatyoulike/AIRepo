# STP Personal Loan Desktop App (Electron)

A Windows-runnable desktop application that simulates a **10-page Personal Loan STP (Straight Through Processing) journey** with fintech integrations.

## What this app demonstrates

- A full 10-step digital lending journey from discovery to disbursement and servicing.
- Simulated fintech integrations at each stage (KYC, account aggregator, bureau, fraud, underwriting, eSign, eNACH, disbursement).
- End-to-end STP flow with no manual intervention.

## Tech stack

- Electron (desktop shell)
- HTML/CSS/JavaScript (UI and simulation logic)

## Run on Windows

### Prerequisites

1. Install **Node.js LTS** (includes npm): https://nodejs.org/
2. Open **PowerShell** or **Command Prompt**.

### Steps

1. Clone or copy this repository to your Windows machine.
2. Navigate to the project folder:

   ```powershell
   cd path\to\AIRepo
   ```

3. Install dependencies:

   ```powershell
   npm install
   ```

4. Start the desktop application:

   ```powershell
   npm start
   ```

The Electron window opens and you can navigate the 10-page lending journey using **Previous/Next** and **Simulate Integration**.

## Run basic checks

```powershell
npm test
```

## Journey pages included

1. Loan Discovery & Eligibility Pre-check
2. Digital KYC (CKYC + OCR + Liveness)
3. Bank Statement Fetch via Account Aggregator
4. Employment & Income Verification
5. Credit Bureau Pull & Fraud Screening
6. AI Underwriting & Offer Generation
7. eNACH & eMandate Setup
8. eSign Loan Agreement
9. Disbursement & Core Banking Booking
10. Welcome, Servicing & Monitoring
