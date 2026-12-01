# Campus Lost & Found — Host-Managed Verification Portal

A collegiate web application designed for campus lost and found operations. Built strictly using **pure HTML5, Vanilla CSS, and plain JavaScript** (no frameworks, no Tailwind, no React/Vue, and no complex build tools).

The portal operates on a **Host-Managed Verification System** where student property is protected through privacy shielding, custody check-ins, and side-by-side ownership proof review by campus safety/library desk hosts.

---

## 🎓 Core User Roles & Workflows

### 1. Student Role
- **Browse Public Listings (`browse.html`):**
  - Search by keyword, building/zone, category, and custody status.
  - Public listings show only broad descriptions, custody desk locations, and dates.
  - **Zero Privacy Leakage:** Private markings, engravings, serial numbers, and student phone numbers are completely hidden from public listings.
- **Found Item Intake Report (`report.html?tab=found`):**
  - Item name, category, campus location, date, and timeframe found.
  - **Public general description:** Shown publicly so owners can recognize the broad category.
  - **Confidential identifying details:** Hidden markings, engravings, serial numbers, or contents. **Visible ONLY to the Host.**
  - Physical custody drop-off location (e.g. Central Library Room 104).
  - Optional photo upload with immediate client-side preview (saved to demo storage).
  - Finder contact details (kept strictly confidential from public visitors).
  - Instant intake confirmation modal with newly assigned reference ID (`#FD-xxxx`).
- **Lost Item Claim Submission (`report.html?tab=lost` or from `item.html`):**
  - Student name, campus email, and mobile number.
  - Item name, category, approximate loss location, and date.
  - **Proof of ownership:** Unique identifying details (e.g., room numbers stamped on keys, internal stickers, engravings, or lockscreen wallpapers).
  - Instant claim confirmation modal with newly assigned reference ID (`#CLM-xxx`).

### 2. Campus Host / Desk Admin Role (`dashboard.html`)
- **Real-Time Overview Metrics:**
  - Active Items in Custody, Pending Verifications, Approved Claims, and Returned Belongings.
- **Claims Verification Queue:**
  - Filter by status: `All Cases`, `Pending Verification`, `Approved`, `Rejected`, `Returned`.
  - Live search by claimant name, email, or item keyword.
  - Displays claimant contact details and stated ownership proofs (visible only in Host view).
- **Side-by-Side Verification & Comparison Console:**
  - Candidate Matching Selector: Easily select or switch which found item from inventory to compare against.
  - **Mandatory Verification Rule:** Prominent alert reminding hosts: *"Do NOT approve a claim solely because the item name matches! Verify private markings, serial numbers, or hidden details first."*
  - Side-by-side comparison box contrasting claimant's stated ownership proof directly against the finder's confidential private markings.
  - Verification Decision Controls: Update claim status to `Pending Verification`, `Approved`, or `Rejected`.
  - **Host Private Verification Notes / Questions:** Host records institutional notes or questions (e.g. asking claimant for sticker color, verifying housing records, or noting passcode unlock).
  - **Case Update History Timeline:** Displays chronological audit history for that specific case directly inside the review modal.
- **Custody Inventory & Handover Management:**
  - Track physical items stored at custody desks.
  - Mark item as `Returned` upon checking university photo ID at the desk, automatically updating linked claim status to Returned.
- **Case Audit History Modal:**
  - Dedicated history modal accessible from any table row to view full timestamped logs for any specific item or claim.

---

## 🔒 Privacy & Fraud Prevention Model

- **No Public Leakage:** Public catalog pages (`index.html`, `browse.html`, and `item.html`) **never** display student phone numbers, email addresses, serial numbers, or private identifying markings.
- **Fraud Prevention:** Because public listings do not reveal unique markings, fraudulent claimants cannot simply copy details from the website to falsely claim an item.
- **Verified Handover:** Items remain under institutional custody until the Host approves matching ownership proof and verifies the student's ID in person.

---

## 📁 File Structure

```text
losta nd founda/
├── index.html              # Root redirect launcher (seamlessly opens public/index.html)
├── public/
│   ├── index.html          # Homepage with overview, search, and public feed
│   ├── browse.html         # Catalog with keyword search, category, location & status filters
│   ├── report.html         # Student forms: Found Item Report & Lost Item Claim with photo preview
│   ├── item.html           # Public item detail page with "Claim Item" workflow
│   ├── dashboard.html      # Host / Admin verification console & comparison modal
│   ├── login.html          # Role switcher and sign-in demo
│   ├── profile.html        # Student profile and contact preferences
│   ├── css/
│   │   └── style.css       # Clean, responsive Vanilla CSS design system
│   └── js/
│       ├── store.js        # localStorage data manager, initial seed data, case history tracking
│       └── api.js          # Role switcher, toast notifications, modal helpers, file reader
├── package.json            # Project metadata
└── README.md               # Project documentation
```

---

## 🚀 How to Open and Run the Website Locally

You can run this project locally without any complex installation:

### Option 1: Direct Browser Launch (Simplest — Zero Setup)
Since the project uses browser `localStorage` and standard relative file paths:
1. Open your file explorer and navigate to the project directory: `c:\Users\vinay\losta nd founda\public\`
2. Double-click **`index.html`** (or right-click and choose **Open with Google Chrome / Microsoft Edge / Firefox / Safari**).
3. The portal will load and run immediately with realistic sample listings pre-populated!

### Option 2: Using Any Standard Local Web Server (Optional)
If you prefer running through a local HTTP server:
- **Using Python (Built-in on most machines):**
  ```bash
  python -m http.server 3000 --directory public
  ```
  Then open your browser at: `http://localhost:3000`

- **Using Node / NPX (If Node is installed):**
  ```bash
  npx -y serve public
  ```
  or run the existing express server:
  ```bash
  npm start
  ```
  Then open: `http://localhost:3000`

---

## ⚠️ Important Note on Front-End Demo Storage (`localStorage`)

### How Data Storage Works in this Demo
- This project stores all items, claims, and case update logs inside browser **`localStorage`**.
- **Crucial Limitation:** `localStorage` is scoped exclusively to the individual browser instance on that specific computer. 
- **Submissions made on one student's phone or laptop will NOT automatically reach the Host Dashboard on another device.**
- Realistic sample items, pending claims, approved claims, and rejected cases are pre-loaded so that the portal is immediately populated for classroom demonstration and grading.
- You can reset the demo data at any time by clicking **"Reset Demo Data"** in the Host Dashboard, homepage banner, or footer.

### What Would Be Required for a Real-World Multi-Device Campus Deployment?
To deliver reports from different students' phones to a real campus safety host desk, the following backend components would be connected:
1. **Centralized Database:** A hosted database (e.g. MongoDB, PostgreSQL) to store reports, claims, and audit logs centrally in the cloud.
2. **RESTful API Backend:** Server endpoints (Node.js/Express, Python/FastAPI, or Java/Spring) to process submissions and validate authorization.
3. **Institutional Single Sign-On (SSO):** Integration with campus identity systems (CAS / SAML / OAuth 2.0) to authenticate students and restrict host verification controls strictly to authorized campus safety personnel.
4. **Encrypted Storage:** At-rest encryption for sensitive identifying markings and student phone numbers.
5. **Automated Notification Service:** SMS or institutional email relays notifying students when a claim status changes or an item is ready for custody desk pickup.
