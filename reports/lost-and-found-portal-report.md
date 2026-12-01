# Campus Lost & Found Portal — Comprehensive Technical Inspection Report

**Project Title:** Campus Lost & Found — University Commons Retrieval Portal  
**Student Presenter:** Vinay Kumar Yadav  
**Department & Institution:** Department of Computer Science & Engineering, G.L. Bajaj Institute of Technology & Management, Greater Noida  
**Affiliated University:** Dr. A.P.J. Abdul Kalam Technical University, Uttar Pradesh, Lucknow  
**Inspection Date:** 2026-10-26  
**Presentation Reference:** `LOST & FOUND PORTAL Presentation.pdf` (20 Slides)  
**Inspection Environment:** Node.js v20.18.0 | Windows 10/11 | Microsoft Edge Chromium  
**Primary Repository Path:** `c:\Users\vinay\losta nd founda`  
**Report Location:** `reports/lost-and-found-portal-report.md`  

---

## 1. Project Overview aur Purpose

### 1.1 Project Overview
Campus Lost & Found (University Commons Retrieval Portal) ek collegiate web application hai jo university campus mein hone wali daily lost and found activities ko digitize aur streamline karta hai. Traditional manual systems jaise campus notice boards, physical lost-and-found counters, aur unorganized WhatsApp/Telegram groups ke bajay, yeh portal ek centralized, structured, aur privacy-preserving platform provide karta hai.

### 1.2 Purpose aur Core Problem Solution
Campus environment (jaise Central Library, Computer Science Labs, Science Halls, Canteen Blocks, aur Athletic Centers) mein daily basis par valuable possessions (laptops, student IDs, graphing calculators, wireless headphones, dorm keys) ghum ya chhoot jaate hain. Traditional notice boards ya WhatsApp groups mein teen critical issues aate hain:
1. **Information Fragmentation:** Posts messages ke flood mein kho jaati hain aur easily searchable nahi hoti hain.
2. **Privacy Risks:** Students ko public groups mein apna phone number aur personal email broadcast karna padta hai, jisse unhe spam, harassment, aur safety risks ka samna karna padta hai.
3. **Fraudulent Claims:** Kisi possession ko claim karne ke liye ownership proof ka koi formal verification mechanism nahi hota.

Yeh portal in problems ko solve karne ke liye:
- Structured schema-driven lost/found reporting provide karta hai.
- Strict **Privacy Shield** implement karta hai jisme poster ka personal phone number aur email public catalog mein kabhi expose nahi hota.
- **Relayed Private Claims & Inquiries** system provide karta hai jisme claimant portal ke through safely ownership proof aur private message poster ko relay karta hai.
- Unique **3D Scroll-Driven Isometric Campus Storytelling** (Three.js) incorporate karta hai jo user ko campus map aur spatial locations ke saath interact karne ka intuitive visual experience deta hai.

---

## 2. Tech Stack aur Project Structure

### 2.1 Tech Stack
Codebase files (`package.json`, `server.js`, `public/js/`) se verified technology stack:

- **Runtime Environment:** Node.js (v18+ / v20.18.0)
- **Backend Framework:** Express.js (`v5.3.0`)
- **Database & Object Data Modeling (ODM):** MongoDB with Mongoose (`v8.24.7`)
- **Zero-Config Database Fallback:** `mongodb-memory-server` (`v10.4.3`) — agar local MongoDB daemon active na ho, to yeh automatically in-memory MongoDB instance spin-up karke auto-seed kar deta hai.
- **Authentication & Security:** 
  - `bcryptjs` (`^3.0.3`) for password hashing (10 salt rounds)
  - `jsonwebtoken` (`^9.0.3`) for signed JWT token generation
  - `cookie-parser` (`^1.4.7`) for secure HttpOnly cookie session handling
  - `express-rate-limit` (`^8.7.1`) for authentication and API brute-force protection
- **File Upload & Multipart Data:** `multer` (`^2.5.0`) with cryptographically randomized hexadecimal filenames and MIME type verification.
- **Cross-Origin Resource Sharing:** `cors` (`^2.8.6`) with `credentials: true`.
- **Frontend Architecture:** 
  - Semantic HTML5 with custom Warm Campus Commons design tokens.
  - Client-side JavaScript (ES6+ async/await, Fetch API client wrapper in `public/js/api.js`).
  - Tailwind CSS via CDN with customized collegiate palette.
  - Three.js (`r128`) for 3D isometric campus rendering and scroll-driven storytelling (`public/js/three-campus.js`).
  - Google Fonts (`Newsreader`, `Plus Jakarta Sans`) aur Google Material Symbols Outlined.

### 2.2 Project Structure
Project ki verified directory tree:

```
c:\Users\vinay\losta nd founda\
├── .env                              # Local environment configuration file
├── .env.example                      # Sample configuration reference
├── package.json                      # Project dependencies, scripts, and metadata
├── package-lock.json                 # Lockfile for reproducible builds
├── seed.js                           # Manual database seeder script
├── test_api.js                       # Comprehensive API integration and security test suite
├── verify_flows.js                   # 10-step full-stack automated flow verification script
├── README.md                         # Project documentation and quickstart instructions
├── LOST & FOUND PORTAL Presentation.pdf # College project presentation reference
├── ppt/                              # Slide deck presentation image assets (slide_1.jpg to slide_20.jpg)
├── uploads/                          # Local disk storage for uploaded item photographs
├── reports/                          # Generated project reports and assets
│   ├── assets/                       # High-resolution screenshots and architectural diagrams
│   └── lost-and-found-portal-report.md
├── server/
│   ├── server.js                     # Main Express server entrypoint, middleware, error handlers
│   ├── config/
│   │   ├── db.js                     # Resilient MongoDB connector with in-memory fallback
│   │   └── autoSeed.js               # Auto-seeding routine for empty database initialization
│   ├── controllers/
│   │   ├── authController.js         # User registration, login, logout, and profile retrieval
│   │   ├── itemController.js         # Item CRUD, compound query filtering, privacy sanitization
│   │   ├── claimController.js        # Relayed claim submissions, poster inbox, and status updates
│   │   └── userController.js         # Authenticated profile editing
│   ├── middleware/
│   │   ├── auth.js                   # JWT verification (requireAuth & optionalAuth), token generation
│   │   └── upload.js                 # Multer storage engine, 5MB limit, and image MIME filter
│   ├── models/
│   │   ├── User.js                   # Mongoose schema for user accounts and password hashing hook
│   │   ├── Item.js                   # Mongoose schema for lost/found items and compound text indexes
│   │   └── Claim.js                  # Mongoose schema for private claims and relayed inquiries
│   └── routes/
│       ├── authRoutes.js             # Routes for /api/auth/*
│       ├── itemRoutes.js             # Routes for /api/items/*
│       ├── claimRoutes.js            # Routes for /api/claims/*
│       ├── userRoutes.js             # Routes for /api/users/*
│       └── rateLimiter.js            # express-rate-limit configurations (authLimiter, apiLimiter)
├── public/
│   ├── index.html                    # Landing page with scroll-driven Three.js campus storytelling
│   ├── browse.html                   # Catalog search, category filter pills, zone filters, cards
│   ├── item.html                     # Item detail view, photographic records, blueprint, claim modal
│   ├── report.html                   # Segmented reporting form (I Lost Something vs I Found Something)
│   ├── login.html                    # Sign in & registration portal with quick demo account buttons
│   ├── dashboard.html                # Bento stats, user's active/resolved items, claims inbox
│   ├── profile.html                  # Profile settings, department details, privacy shield display
│   ├── css/
│   │   └── style.css                 # Warm Campus Commons custom styles and animation classes
│   └── js/
│       ├── api.js                    # Fetch wrapper, session check, navbar setup, toast manager
│       └── three-campus.js           # Three.js 3D isometric campus scene and scroll camera animations
└── stitch_campus_lost_found/         # UI mockup source exports and design assets
```

---

## 3. User Roles aur Har Role ke Features

Codebase ke `server/models/User.js` ke enum: `['Student', 'Faculty', 'Staff']` ke mutabiq teen primary user roles supported hain:

### 3.1 Student
- **Lost Item Reporting:** Lost possession report submit karna (title, category, campus zone, specific location detail, date observed, time frame, reward notes, photos).
- **Found Item Reporting:** Found item post karna aur physical custody locker ya departmental reception check-in point note karna.
- **Browse & Search:** Campus catalog browse karna, keyword search karna, category pills aur campus zones ke according filter karna.
- **Relayed Private Claim Submission:** Dusre student ya faculty ke item par private ownership claim submit karna (inquiry type, proof details jaise serial number ya stickers, bina apna personal phone number publicly reveal kiye).
- **Dashboard Management:** Apne posts ko view karna, details edit karna, resolve toggle karna (`Active` &harr; `Resolved`), delete karna, aur aaye huye claims ko approve/decline karna.

### 3.2 Faculty
- Student ke saare capabilities inherit karte hain.
- Institutional affiliation department field mein reflect hoti hai (e.g. `Physics & Astronomy`).
- Lecture hall ya laboratory mein mile items (jaise graphing calculators ya notebooks) ko post karna aur custody location (jaise Dr. Sarah Chen's office ya Department TA desk) specify karna.
- Students ke claim inquiries ko verify karke claim status update karna.

### 3.3 Staff (Campus Safety / Facilities / Library Staff)
- Custody point reception check-ins ko manage karna.
- Campus custody lockers (jaise Central Library Room 104 ya CS Department Reception Desk) mein turn-in kiye gaye items ko "Found" report karna.
- Resolved items ka official record audit karna.

---

## 4. Portal ka Main Workflow

Portal chaar primary operational workflows par operate karta hai:

```
[Report Item] ──► [Index & Categorize] ──► [Browse / Search] ──► [Private Claim Relay] ──► [Resolution]
```

### 4.1 Item Report Karna (`/report`)
1. User `/report` page par navigate karta hai. Agar user authenticated nahi hai, client `checkAuthRequired()` run karke user ko `/login` par redirect karta hai.
2. User classification select karta hai:
   - **"I Lost Something" (`type: 'Lost'`):** Title, category (electronics, keys, cards, books, wallets, apparel, other), campus location zone, detailed location, observed date, approximate time frame, reward notes, aur photo upload.
   - **"I Found Something" (`type: 'Found'`):** Same core fields ke sath **Custody Check-in Point** (e.g., "Deposited at CS Department Reception Desk, Room 201" ya "Campus Public Safety Custody Locker #04").
3. Multipart form data `POST /api/items` endpoint par bheja jata hai.
4. Backend par `upload.single('image')` middleware MIME type verify karta hai, file ko `uploads/` folder mein cryptographically safe hexadecimal name ke sath save karta hai, aur database mein record insert karta hai.
5. Item code automatically auto-generate hota hai (`LF-XXXX` for Lost, `FD-XXXX` for Found).

### 4.2 Browse aur Search Karna (`/browse`)
1. User `/browse` catalog open karta hai.
2. Query filters dynamically apply hote hain:
   - **Full-Text Keyword Search (`q`):** Title, description, location detail, aur item code par compound regex search execute hoti hai.
   - **Type Tabs (`type`):** All, Lost (`type=Lost`), Found (`type=Found`), ya Resolved (`status=Resolved`).
   - **Category Pills (`category`):** Keys, Electronics, Cards, Books, Wallets, Apparel, Other.
   - **Campus Zone Checkboxes (`location`):** Central Library, CS Lab 2, Science Hall 101, Canteen Block B, Athletic Center, Campus Shuttle.
   - **Date Range Windowing (`startDate`, `endDate`).**
   - **Sorting (`sort`):** Newest first (`-createdAt`), Oldest first (`createdAt`), Date observed.
3. Server items return karta hai jahan `sanitizeItem()` helper ensure karta hai ki poster ka phone number aur email response JSON se completely stripped ho.

### 4.3 Item Claim Karna (`/item?id=...`)
1. User item card click karke item detail page open karta hai.
2. Item details, photo gallery, location spatial blueprint, aur privacy badge display hota hai.
3. Agar logged-in user poster se different hai, to **"Relay Private Inquiry"** button available hota hai.
4. User claim modal open karta hai aur form fill karta hai:
   - Inquiry Type: `Claim` (Ownership Claim), `FoundMatch` (Found Matching Item), ya `Inquiry` (General Question).
   - Message: Poster ke liye private message.
   - Identifying Details: Private proof of ownership (e.g., "Has initials V.K.Y inside battery compartment" ya "Screen lock PIN pattern").
   - Contact Preference: Preferred communication channel (e.g., student institutional email).
5. Data `POST /api/claims` par submit hota hai. System check karta hai ki user apna hi item claim na kar raha ho (`item.postedBy === req.user._id` yields 400 error).
6. Claim record database mein store hota hai aur poster ke dashboard inbox mein privately relay hota hai.

### 4.4 Status Update aur Post Resolution (`/dashboard`)
1. Listing author apne `/dashboard` par navigate karta hai.
2. Dashboard par teen bento metrics visible hote hain: Total Active Listings, Reunited/Resolved, aur Received Claims.
3. Author ke paas direct post controls hote hain:
   - **Mark Resolved / Reactivate (`PATCH /api/items/:id/status`):** Item status ko `Active` se `Resolved` mein switch karta hai, aur `resolvedAt` timestamp store karta hai.
   - **Edit Post (`PUT /api/items/:id`):** Details aur photo update karna.
   - **Delete Post (`DELETE /api/items/:id`):** Post aur uske associated claim records ko safely delete karta hai.
   - **Claim Management (`PATCH /api/claims/:id/status`):** Received inquiries ko inspect karke `Approved` ya `Declined` mark karna. Agar approved kiya jaye, to option milta hai item ko instantly resolve karne ka.

---

## 5. Pages/Components aur Unka Kaam

| Page / File | Route | Functionality & Features |
| :--- | :--- | :--- |
| **Landing Experience** (`public/index.html`) | `/` | Three.js powered interactive 3D isometric campus view, real-time dispatch ticker, live campus recovery statistics, recent item feed with filter chips, responsive navigation. |
| **Catalog Search** (`public/browse.html`) | `/browse` | Multi-attribute search bar, category pill filters, campus zone checkboxes, date picker, sorting dropdown, pagination, responsive item card grid with status badges. |
| **Item Details** (`public/item.html`) | `/item?id=...` | Photographic inspection display with thumbnail reel, campus floor spatial blueprint, Privacy Shield guarantee badge, poster summary, safe custody location, private claim modal trigger, owner control toolbar. |
| **Item Reporting Form** (`public/report.html`) | `/report` | Segmented classifier ("I Lost Something" vs "I Found Something"), custody point ledger, client-side drag-and-drop photo uploader with preview & remove, validation safeguards. |
| **Authentication Portal** (`public/login.html`) | `/login` | Dual-panel Sign In & Registration forms, live password strength meter, password visibility toggle, one-click demo account switcher (Emma, Marcus, Dr. Sarah Chen). |
| **User Dashboard** (`public/dashboard.html`) | `/dashboard` | Bento analytics cards, active listings list, resolved items archive, Inquiries & Claims Inbox with ownership proof inspector, resolution toggle, and delete modal. |
| **User Profile** (`public/profile.html`) | `/profile` | Profile details update (Name, Department, Private Phone), student ID card display, campus privacy shield guarantees overview, logout trigger. |
| **Shared API Client** (`public/js/api.js`) | Included on all | Centralized Fetch API client, automatic JWT Bearer header injection, HttpOnly cookie credential inclusion, dynamic navbar hydration, toast alert notifications. |
| **3D Scene Engine** (`public/js/three-campus.js`) | Included on `/` | Isometric orthographic Three.js scene, custom campus geometry, lighting, floating lost item pins with tooltips, scroll camera interpolation, mouse parallax, reduced-motion toggle. |

---

## 6. Database Models/Tables aur Important Fields

Mongoose ODM schemas strictly verified from `server/models/`:

### 6.1 User Model (`server/models/User.js`)
- `name` (String, Required, Trimmed): Full user name.
- `email` (String, Required, Unique, Lowercase, Regex validated for valid email format).
- `password` (String, Required, Min length 6, Hashed via pre-save hook using bcryptjs with 10 salt rounds).
- `phone` (String, Trimmed, Private): Contact number, never leaked in public API responses.
- `role` (String, Enum: `['Student', 'Faculty', 'Staff']`, Default: `'Student'`).
- `department` (String, Default: `'Campus Member'`).
- `avatarUrl` (String, Optional URL).
- `createdAt` (Date, Default: `Date.now`).
- **Methods:** `comparePassword(candidatePassword)` verification helper, and custom `toJSON()` which strips `password` hash from serialized JSON.

### 6.2 Item Model (`server/models/Item.js`)
- `itemCode` (String, Unique, Indexed): Auto-generated unique code with prefix `LF-XXXX` or `FD-XXXX`.
- `title` (String, Required, Max length 120, Text indexed).
- `type` (String, Required, Enum: `['Lost', 'Found']`, Indexed).
- `category` (String, Required, Enum: `['keys', 'electronics', 'cards', 'books', 'wallets', 'apparel', 'other']`, Indexed).
- `location` (String, Required, Campus zone e.g., 'Central Library', Indexed).
- `locationDetail` (String, Specific room, desk, or seat information, Text indexed).
- `date` (Date, Required, Observed date, Indexed).
- `timeFrame` (String, Enum: `['Morning', 'Afternoon', 'Evening', 'Night', 'Unknown']`).
- `description` (String, Required, Max length 2000, Text indexed).
- `rewardNotes` (String, Optional reward description for lost items).
- `custodyPoint` (String, Campus safe locker or office check-in point for found items).
- `imagePath` (String, Web path to uploaded image e.g., `/uploads/item-...`).
- `additionalImages` (Array of Strings).
- `status` (String, Enum: `['Active', 'Resolved']`, Default: `'Active'`, Indexed).
- `resolvedAt` (Date, Timestamp when marked resolved).
- `postedBy` (ObjectId, Ref: `'User'`, Required, Indexed).
- `timestamps` (Boolean, Automatically creates `createdAt` and `updatedAt`).
- **Compound Indexes:** `{ type: 1, status: 1, date: -1 }`, `{ category: 1, status: 1 }`, `{ location: 1, status: 1 }`.
- **Text Search Index:** Compound index on `title` (weight 10), `description` (weight 5), and `locationDetail` (weight 3).

### 6.3 Claim Model (`server/models/Claim.js`)
- `item` (ObjectId, Ref: `'Item'`, Required, Indexed).
- `claimant` (ObjectId, Ref: `'User'`, Required, Indexed).
- `poster` (ObjectId, Ref: `'User'`, Required, Indexed).
- `inquiryType` (String, Enum: `['Claim', 'Inquiry', 'FoundMatch']`, Default: `'Claim'`).
- `message` (String, Required, Max length 1500).
- `identifyingDetails` (String, Max length 1000, Private ownership proof).
- `contactPreference` (String, Claimant's preferred contact details).
- `status` (String, Enum: `['Pending', 'Approved', 'Declined', 'Resolved']`, Default: `'Pending'`, Indexed).
- `timestamps` (Boolean, Automatically creates `createdAt` and `updatedAt`).
- **Compound Indexes:** `{ poster: 1, createdAt: -1 }`, `{ claimant: 1, createdAt: -1 }`.

---

## 7. APIs/Routes aur Unka Purpose

All routes verified from `server/routes/` and controllers:

| Method | Endpoint | Protection | Controller & Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public (Rate Limited) | Registers new user, hashes password, generates JWT, sets HttpOnly cookie. |
| `POST` | `/api/auth/login` | Public (Rate Limited) | Authenticates user with email/password, issues JWT token and cookie. |
| `POST` | `/api/auth/logout` | Public | Clears HttpOnly authentication session cookie. |
| `GET` | `/api/auth/me` | Protected (`requireAuth`) | Retrieves currently authenticated user profile (password stripped). |
| `GET` | `/api/users/profile` | Protected (`requireAuth`) | Updates user's name, private phone, or department. |
| `GET` | `/api/items` | Public (`optionalAuth`) | Queries items catalog with `q`, `type`, `category`, `location`, `status`, `startDate`, `endDate`, `page`, `limit`, `sort`. Sanitizes poster contacts. |
| `GET` | `/api/items/my-posts` | Protected (`requireAuth`) | Retrieves listings created by current user with claims count attached. |
| `GET` | `/api/items/:id` | Public (`optionalAuth`) | Retrieves full item record. Checks if viewer is author (`isOwner: true/false`). |
| `POST` | `/api/items` | Protected (`requireAuth`, Multer) | Publishes new lost or found item with optional photo upload. |
| `PUT` | `/api/items/:id` | Protected (Owner only, Multer) | Edits listing details. Enforces ownership check (`postedBy === user._id`). |
| `PATCH` | `/api/items/:id/status` | Protected (Owner only) | Updates listing status to `Active` or `Resolved`. |
| `DELETE` | `/api/items/:id` | Protected (Owner only) | Deletes listing and associated claims. |
| `POST` | `/api/claims` | Protected (`requireAuth`) | Creates private claim or relayed inquiry. Prevents claiming own post. |
| `GET` | `/api/claims/received` | Protected (`requireAuth`) | Retrieves all claims/inquiries received across the poster's listings. |
| `GET` | `/api/claims/item/:itemId` | Protected (Owner only) | Retrieves claims for a specific item owned by the user. |
| `PATCH` | `/api/claims/:id/status` | Protected (Poster only) | Updates claim status (`Approved`, `Declined`, `Resolved`). |
| `GET` | `/api/health` | Public | Returns service status, timestamp, and health verification. |

---

## 8. Authentication, Authorization, Validation, aur Security

### 8.1 Authentication
- Dual-channel token transmission: Tokens are issued as secure `HttpOnly` cookies (`token`) and also returned in the JSON response body (`token`) for `Authorization: Bearer <token>` fallback support.
- Password security: `bcryptjs` automatically generates a cryptographic salt (10 rounds) in the Mongoose pre-save middleware hook before committing credentials to the database.
- Centralized `requireAuth` middleware validates token signature against `JWT_SECRET` and verifies user existence in the database.

### 8.2 Authorization & Access Control (RBAC & Ownership Guard)
- Strictly enforced server-side ownership checks:
  ```javascript
  if (item.postedBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }
  ```
- Any attempt by unauthorized users to edit or delete posts results in `HTTP 403 Forbidden` (verified in tests).
- Users cannot file claims against their own items (`item.postedBy === req.user._id` returns `HTTP 400`).

### 8.3 Privacy Shield & Data Leakage Prevention
- Mongoose `User.js` model method `toJSON()` explicitly removes `password`.
- Controller `sanitizeItem()` helper strips `phone` and `email` from `postedBy` objects on public endpoints (`/api/items` and `/api/items/:id`).
- Phone numbers and emails are only accessible to the account owner via `/api/auth/me`.

### 8.4 Input Validation & Sanitization
- Email regex validation: `/^\S+@\S+\.\S+$/`.
- Title length capped at 120 characters; description capped at 2000 characters.
- Claim message length capped at 1500 characters; identifying proof capped at 1000 characters.
- Query page and limit bounded to prevent pagination memory exhaustion (limit max 50).

### 8.5 Brute-Force & Denial of Service Protection
- `rateLimiter.js` defines `authLimiter`: 15-minute sliding window with a maximum of 30 authentication attempts per IP.
- `apiLimiter`: 1-minute window with a maximum of 120 requests per IP.

### 8.6 File Upload Security
- Multer disk storage restricts uploads to image MIME types: `image/jpeg`, `image/png`, `image/webp`, `image/gif`.
- File size strictly limited to 5 MB (`5 * 1024 * 1024`).
- Filenames generated using 16 cryptographically random hexadecimal bytes (`crypto.randomBytes(16).toString('hex')`) to prevent path traversal and file overwrite vulnerabilities.

---

## 9. Project ko Install aur Run Karne ke Steps

Verified installation and execution procedure:

### Prerequisites
- Node.js (v18.x or v20.x, tested on v20.18.0)
- npm (v9.x or v10.x)
- *(Optional)* Local MongoDB daemon running on `mongodb://127.0.0.1:27017` (If MongoDB is not installed or running, the built-in in-memory engine boots automatically without configuration).

### Step 1: Navigate to Project Directory
```powershell
cd "c:\Users\vinay\losta nd founda"
```

### Step 2: Install Node Dependencies
```powershell
npm install
```

### Step 3: Environment Setup
Inspect `.env` file or copy from `.env.example`:
```powershell
Copy-Item .env.example .env
```

### Step 4: Database Seeding (Optional)
The database auto-seeds on first launch if empty, or can be manually seeded:
```powershell
npm run seed
```

### Step 5: Start the Server
For production/standard launch:
```powershell
npm start
```
For development:
```powershell
npm run dev
```

### Step 6: Access Portal in Browser
Open any web browser and navigate to:
```
http://localhost:3000
```

---

## 10. Environment Variables / Configuration

> **Security Note:** Sirf variable names aur unka purpose yahan diya gaya hai. Actual secret values ya production keys kabhi documentation mein include nahi ki jaati hain.

| Variable Name | Purpose / Description | Required / Optional | Default Value in Code |
| :--- | :--- | :--- | :--- |
| `PORT` | HTTP server port for Express application | Optional | `3000` |
| `NODE_ENV` | Application environment (`development` or `production`) | Optional | `development` |
| `MONGODB_URI` | MongoDB connection URI string | Optional | `mongodb://127.0.0.1:27017/campus_lost_found` |
| `JWT_SECRET` | Secret signing key for JSON Web Tokens (HMAC-SHA256) | Required | Fallback string present in code |
| `JWT_EXPIRES_IN` | Token validity period before expiration | Optional | `7d` (7 days) |

---

## 11. Tests: Kaunse Maujood Hain aur Unka Observed Result

Project root mein do primary automated test suites verified aur executed hain:

### 11.1 Test Suite 1: `test_api.js` (Core API, Security & Route Verification)
- **Execution Command:** `node test_api.js`
- **Observed Result:** **100% Passed (Exit Code 0)**
- **Detailed Step Observations:**
  1. Login with demo account (`e.davies@oxford.ac.uk`): **PASS (User: Emma Davies)**
  2. Authenticated Profile `/api/auth/me`: **PASS (Email: e.davies@oxford.ac.uk)**
  3. User Listings `/api/items/my-posts`: **PASS (My Posts Count: 3, Claims Count: 0)**
  4. Inquiries Inbox `/api/claims/received`: **PASS (Received Claims Count: 2, Sample: FoundMatch)**
  5. Item Creation by Marcus Vance: **PASS (Item Code: FD-6826)**
  6. Private Claim Relay from Marcus to Emma: **PASS (Message relayed successfully)**
  7. Resolution State Toggle (`Active` &rarr; `Resolved` &rarr; `Active`): **PASS (New status: Resolved)**
  8. Ownership Enforcement (Marcus unauthorized edit on Emma's post): **PASS (403 Forbidden correctly returned)**
  9. Frontend Route HTTP 200 Verification (`/`, `/browse`, `/item`, `/report`, `/login`, `/dashboard`, `/profile`, `/css/style.css`, `/js/api.js`, `/js/three-campus.js`, `/api/health`, `/api/items`): **All 12 routes returned HTTP 200 OK**.

### 11.2 Test Suite 2: `verify_flows.js` (10-Step Full-Stack End-to-End Verification)
- **Execution Command:** `node verify_flows.js`
- **Observed Result:** **100% Passed (Exit Code 0)**
- **Detailed Step Observations:**
  - Step 1: Health check & HTML templates returned HTTP 200 with verified page titles.
  - Step 2: Authentication with demo user Emma Davies issued valid JWT token.
  - Step 3: Public catalog check verified that **email is NOT exposed** (PASS) and **phone is NOT exposed** (PASS).
  - Step 4: Multi-attribute search verified: Search 'Headphones' (1 match), Filter 'Found' (3 matches), Filter 'keys' (1 match), Filter 'Library' (2 matches).
  - Step 5: Item detail retrieval correctly flagged `isOwner: false` when viewer is not author.
  - Step 6: Lost item creation created item with code `LF-4250`.
  - Step 7: Found item creation created item with code `FD-5095`.
  - Step 8: Private claim relay between distinct users succeeded (`status: 201`).
  - Step 9: Item status resolution (`Resolved`) and Ownership Guard (`HTTP 403 Forbidden` on unauthorized update) verified.
  - Step 10: Item deletion by owner succeeded (`status: 200`).

---

## 12. Known Issues, Incomplete Features, aur Practical Improvement Suggestions

Code inspection aur runtime testing se observe kiye gaye findings:

### 12.1 Observed Inconsistencies & Minor File Structure Quirks
1. **File Location Discrepancy for Rate Limiter:** `README.md` documents `server/middleware/rateLimiter.js`, but the physical file is located at `server/routes/rateLimiter.js`. It functions properly because `authRoutes.js` imports it via `./rateLimiter`, but moving it to `server/middleware/` would improve architectural symmetry.
2. **Missing `test` Script in `package.json`:** `package.json` contains scripts for `start`, `dev`, and `seed`, but lacks `"test": "node test_api.js && node verify_flows.js"`.
3. **No Database Persistence in Memory Mode:** When running without a local MongoDB service, `mongodb-memory-server` creates an in-memory database that wipes data upon server restart. (This is intentional for zero-config evaluation, but should be documented clearly for persistent deployments).

### 12.2 Practical Improvement Suggestions
1. **Automated Visual Matching (AI/ML):** Add image similarity embeddings (e.g. MobileNet or CLIP) so that when a found item photo is uploaded, the system automatically suggests matching lost reports.
2. **Real-Time Notification Dispatch:** Implement WebSockets (Socket.io) or Web Push Notifications so posters receive instant notifications when a private claim is submitted.
3. **IoT Smart Custody Locker Integration:** Connect the `custodyPoint` field to physical electronic lockers via QR-code or RFID authentication for automated secure handovers without requiring physical staff intermediaries.
4. **Single Sign-On (SSO):** Integrate campus LDAP / SAML / OAuth 2.0 (Google Workspace for Education / Microsoft Entra ID) to restrict accounts to verified institutional domain emails.

---

**Report Prepared By:** Antigravity AI Coding Assistant  
**Verification Status:** Fully Verified via Code Inspection & Automated Integration Testing
