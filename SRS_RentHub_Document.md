# Software Requirements Specification (SRS)
## Project Name: Rent Hub (Peer-to-Peer & B2C Rental Marketplace Platform)
**Document Version:** 1.0.0  
**Standard:** IEEE Std 830-1998 Compliant  
**Date of Release:** November 2026  
**Status:** Approved / Production Specification  

---

## Table of Contents
1. [Introduction](#1-introduction)
   - 1.1 Purpose
   - 1.2 Document Conventions
   - 1.3 Intended Audience & Reading Suggestions
   - 1.4 Product Scope
   - 1.5 References
2. [Overall Description](#2-overall-description)
   - 2.1 Product Perspective & Context
   - 2.2 System Architecture Diagram
   - 2.3 Product Functions Summary
   - 2.4 User Classes and Characteristics
   - 2.5 Operating Environment
   - 2.6 Design and Implementation Constraints
   - 2.7 Assumptions and Dependencies
3. [Specific Functional Requirements](#3-specific-functional-requirements)
   - 3.1 Module 1: User Identity, Verification & Authentication
   - 3.2 Module 2: Profile, Shop & Geolocation Management
   - 3.3 Module 3: Item Listing & Catalog Discovery Engine
   - 3.4 Module 4: Rental Booking Engine & Limit Enforcement
   - 3.5 Module 5: Two-Party Handover & Inspection Verification
   - 3.6 Module 6: Trust Score & Dynamic Rental Limit System
   - 3.7 Module 7: Cash Points Wallet & Payment Gateway (PayHere)
   - 3.8 Module 8: Business Hub & Seller Financial Management
   - 3.9 Module 9: Real-time Communication (Chat Engine)
   - 3.10 Module 10: Feedback, Ratings & Reviews System
   - 3.11 Module 11: Real-time Notifications & Toast Manager
   - 3.12 Module 12: Localization & Theme Adaptation
4. [External Interface Requirements](#4-external-interface-requirements)
   - 4.1 User Interfaces (UI)
   - 4.2 Hardware Interfaces
   - 4.3 Software & API Interfaces
   - 4.4 Communications Interfaces
5. [Non-Functional Requirements (NFRs)](#5-non-functional-requirements-nfrs)
   - 5.1 Performance Requirements
   - 5.2 Reliability & Availability
   - 5.3 Security & Data Privacy
   - 5.4 Usability & Accessibility
   - 5.5 Maintainability & Scalability
6. [Data Models & Database Schema](#6-data-models--database-schema)
   - 6.1 Entity Relationship Diagram (ERD)
   - 6.2 Relational Database Table Specifications
7. [System Workflows & Lifecycle Diagrams](#7-system-workflows--lifecycle-diagrams)
   - 7.1 Complete Rental Lifecycle Flow
   - 7.2 Handover Verification & Trust Score Update Flow
8. [Appendix & Traceability Matrix](#8-appendix--traceability-matrix)

---

## 1. Introduction

### 1.1 Purpose
This Software Requirements Specification (SRS) document details the complete functional, non-functional, behavioral, and architectural requirements for the **Rent Hub** web application. It acts as the definitive technical and business reference for developers, system architects, QA engineers, project evaluators, and stakeholders throughout the software development lifecycle (SDLC).

### 1.2 Document Conventions
- **RFC 2119 Key Words:** The terms **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHALL NOT**, **SHOULD**, **RECOMMENDED**, and **MAY** in this document are to be interpreted as defined in BCP 14, RFC 2119.
- Requirements identifiers follow the format: `[REQ-MOD#-###]`, where `MOD#` corresponds to the respective module number.

### 1.3 Intended Audience & Reading Suggestions
- **Software Engineers & Developers:** To implement frontend UI components, backend REST controllers, and database interactions.
- **System Architects & DevOps:** To manage cloud MySQL infrastructure, Cloudinary pipelines, and deployment topologies.
- **Quality Assurance (QA) Teams:** To derive test plans, boundary condition test cases, and verification criteria.
- **Academic & Project Evaluators:** To review system completeness, architectural integrity, and business logic implementation.

### 1.4 Product Scope
**Rent Hub** is a full-featured, localized Peer-to-Peer (P2P) and Business-to-Consumer (B2C) rental platform engineered specifically for the Sri Lankan domestic and commercial market. The platform addresses fundamental friction points in the rental economy—namely **trust deficits, identity verification, collateral management, distance uncertainty, and financial settlements**.

Key capabilities include:
1. **NIC-backed Customer Onboarding** with dual front/back verification.
2. **Automated Trust Score & Exponential Rental Limit Algorithm**, mitigating asset loss without prohibitive cash deposits.
3. **Structured Digital Handover Inspection**, generating legally enforceable handover records before item release.
4. **Interactive Google Maps Geolocation & Distance Matrix Engine**, enabling proximity-based item sourcing.
5. **Multi-Currency Cash Points Wallet** integrated with PayHere sandbox/production gateways.
6. **Multi-Language Accessibility (English, Sinhala, Tamil)** and dynamic Dark/Light theme interfaces.

### 1.5 References
- IEEE Std 830-1998: *Recommended Practice for Software Requirements Specifications*.
- ISO/IEC 25010:2011: *Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE)*.
- PayHere Payment Gateway Developer API Documentation v2.0.
- React 19 & Vite Official Specifications.

---

## 2. Overall Description

### 2.1 Product Perspective & Context
Rent Hub operates as a cloud-hosted, responsive single-page application (SPA) backed by a decoupled Node.js Express REST API server and a managed relational cloud database (Aiven MySQL).

```mermaid
graph TD
    subgraph ClientLayer["Frontend Client Layer (Vite + React 19)"]
        BrowserUI["Web Browser / Mobile PWA Viewport"]
        I18nEngine["i18next Engine (EN, SI, TA)"]
        ThemeEngine["Theme Provider (Light / Dark)"]
        StateEngine["Client Storage & Event Bus"]
    end

    subgraph GatewayLayer["API & Middleware Layer (Node.js + Express)"]
        APIRouter["Express API Router (/api)"]
        AuthMiddleware["JWT Authentication & RBAC"]
        UploadMiddleware["Multer Multipart Pipeline"]
        CORS["CORS Policy & Security Headers"]
    end

    subgraph ServiceLayer["External Third-Party Services"]
        PayHere["PayHere Payment Gateway"]
        Cloudinary["Cloudinary CDN Media Storage"]
        Twilio["Twilio SMS & OTP Service"]
        GoogleMaps["Google Maps Geocoding & Distance API"]
    end

    subgraph PersistenceLayer["Data Persistence Layer"]
        MySQL[("Aiven Cloud MySQL 8.0 Engine")]
        Pool["mysql2 Promise Pool (SSL/TLS Enabled)"]
    end

    BrowserUI --> APIRouter
    APIRouter --> AuthMiddleware
    AuthMiddleware --> Pool
    UploadMiddleware --> Cloudinary
    APIRouter --> PayHere
    APIRouter --> Twilio
    BrowserUI --> GoogleMaps
    Pool --> MySQL
```

### 2.2 System Architecture Diagram
The platform follows a three-tier layered client-server architecture:
- **Presentation Tier:** Single Page Application (SPA) built with React 19, Lucide React icons, Leaflet/Google Maps integration, and CSS Custom Properties for theme tokens.
- **Application Tier:** Express.js REST API providing modular endpoints for authentication, cart, items, bookings, chats, reviews, and wallet.
- **Data Tier:** Managed MySQL database with connection pooling, foreign keys, transaction handling, and automated schema migrations.

### 2.3 Product Functions Summary
| Core Domain | High-Level Functionality |
| :--- | :--- |
| **Authentication & KYC** | Registration with NIC photos, password hashing, JWT authorization, SMS/OTP password recovery. |
| **Catalog & Geolocation** | Multi-category item directory, live search, stock-based availability status, real-time distance calculation. |
| **Rental Engine** | Multi-day and multi-unit bookings, price calculations, automated user rental limit enforcement. |
| **Verification & Return** | Formal inspection checklist (NIC, condition, accessories, deposit) and digital handover signoff. |
| **Trust Scoring** | Dynamic trust rating (0–10) and progressive rental limit adjustment (+25% per successful cycle). |
| **Finances & Wallet** | Cash points top-up via PayHere, 10% platform commission calculation, bank withdrawal requests. |
| **Communication** | Item-bound real-time messaging, unread notification dots, and conversational deletion. |
| **Localization & UI** | Instant English/Sinhala/Tamil translation and Light/Dark mode state management. |

### 2.4 User Classes and Characteristics
1. **Renter (Customer / Buyer):**
   - Individuals seeking tools, machinery, cameras, electronics, or vehicles on short-term leases.
   - Requires transparent pricing, distance calculation, clear deposit terms, and secure payment methods.
2. **Item Owner (Seller / Vendor / Rental Shop):**
   - Small business owners, professional rental agencies, or private equipment owners.
   - Requires item inventory controls, verification checklists, financial dashboards, commission tracking, and bank payout processing.
3. **Dual Role User:**
   - Any registered user can seamlessly list assets for rent while simultaneously requesting rentals from other community members.
4. **System Administrator:**
   - Supervises platform operations, evaluates withdrawal requests, audits KYC compliance, and arbitrates disputes.

### 2.5 Operating Environment
- **Client Platforms:** Modern Chromium-based browsers (Chrome 110+, Edge 110+), Firefox 110+, Safari 16+, and mobile browsers across Android 10+ and iOS 15+.
- **Backend Runtime:** Node.js v18.x or v20.x LTS running on Linux or Windows Server environments.
- **Database Engine:** MySQL 8.0+ running on cloud instances with SSL enforcement.
- **Storage Subsystem:** Cloudinary media storage with fallback to local static file serving.

### 2.6 Design and Implementation Constraints
- **Security:** Plaintext passwords MUST NEVER be stored; all credentials must be salted and hashed using Bcrypt (minimum 10 rounds).
- **Communication Security:** All API communications MUST be encapsulated over HTTPS / TLS 1.3.
- **Database Concurrency:** Database operations altering stock, cash points, or limits MUST utilize ACID transactions or strict atomic updates.
- **Mobile Responsiveness:** All UI modals, menus, and item cards MUST remain 100% functional on screens down to 360px viewport width without horizontal overflow.

### 2.7 Assumptions and Dependencies
- Users possess internet connectivity and GPS-capable hardware or access to manual location entry.
- Third-party APIs (Cloudinary, PayHere sandbox/production, Twilio SMS) maintain 99.5% operational uptime.

---

## 3. Specific Functional Requirements

### 3.1 Module 1: User Identity, Verification & Authentication
- **[REQ-MOD1-001] Registration with National Identity Card (NIC):**
  - The system SHALL accept registration inputs: Full Name, Phone Number, Email, Password, NIC Number, Residential Address, Nearest City, Profile Photo, NIC Front Photo, and NIC Back Photo.
  - The system MUST validate that Phone Number, NIC Number, and Email are unique in the database.
- **[REQ-MOD1-002] Credential Security:**
  - Passwords MUST be encrypted using `bcrypt` with a minimum salt round factor of 10 before database insertion.
- **[REQ-MOD1-003] Authentication & Session Management:**
  - The system SHALL authenticate users against phone/email and password, issuing a signed JSON Web Token (JWT) with an expiry duration of 7 days.
  - The client SHALL store authentication tokens in `localStorage` and transmit them in HTTP headers for protected endpoints.
- **[REQ-MOD1-004] Password Recovery via Twilio SMS:**
  - The system SHALL provide an SMS-based One-Time Password (OTP) verification mechanism to verify user identity prior to password modification.

### 3.2 Module 2: Profile, Shop & Geolocation Management
- **[REQ-MOD2-001] User Profile & Business Details:**
  - The system SHALL allow users to view and update personal names, phone contacts, email, addresses, and avatar images without re-submitting KYC documents.
- **[REQ-MOD2-002] Interactive Google Maps Coordinate Picker:**
  - Users SHALL be able to select and pin their physical shop or home location on an interactive map.
  - The system SHALL persist `map_latitude`, `map_longitude`, and `map_location_name` to `users_details`.
- **[REQ-MOD2-003] Shop QR Code Generation:**
  - The system SHALL dynamically generate a high-resolution QR code encoding the seller's direct shop URL (`https://<domain>/profile/<userId>`).
  - The system MUST provide an instant PNG download function for print and marketing purposes.
- **[REQ-MOD2-004] User Trust & Reputation Dashboard:**
  - The profile header SHALL dynamically display the user's live Trust Score, maximum approved Rental Limit (LKR), average star rating, and completed transaction counters.

### 3.3 Module 3: Item Listing & Catalog Discovery Engine
- **[REQ-MOD3-001] Item Publishing:**
  - The system SHALL allow authenticated owners to publish items with: Title, Category (Tools, Electronics, Cameras, Vehicles, Furniture, Sports, Party Items, etc.), Condition (Brand New, Like New, Good, Fair), Rental Price, Price Type (per hour, per day, per week, per month), Available Quantity, Item Image, and Detailed Description.
- **[REQ-MOD3-002] Stock & Availability Lifecycle:**
  - An item SHALL be displayed as **"Available"** if `available_quantity > 0`.
  - An item SHALL automatically toggle to **"Rented Out"** when `available_quantity <= 0`.
  - Owners SHALL have the ability to manually toggle item availability between "Available" and "Rented Out" via the Manage Item modal.
- **[REQ-MOD3-003] Multi-Attribute Search & Filter:**
  - Users SHALL be able to filter items by category pill, condition badge, availability state, and keyword search.
- **[REQ-MOD3-004] Geolocation Proximity & Distance Calculation:**
  - The system SHALL calculate the geographical distance between the buyer's current GPS location and the seller's registered coordinates using the Haversine formula:
    $$\text{Distance} = 2r \arcsin\left(\sqrt{\sin^2\left(\frac{\Delta \phi}{2}\right) + \cos(\phi_1)\cos(\phi_2)\sin^2\left(\frac{\Delta \lambda}{2}\right)}\right)$$
  - Items SHALL indicate the exact distance in kilometers (e.g., `5.2 km away`) on the catalog card.

### 3.4 Module 4: Rental Booking Engine & Limit Enforcement
- **[REQ-MOD4-001] Booking Duration & Cost Computation:**
  - Renters SHALL choose a start date, end date, and quantity.
  - The system SHALL compute total days, validating that $\text{End Date} \ge \text{Start Date}$.
  - Total rental cost SHALL be computed as:
    $$\text{Total Price} = \text{Unit Price} \times \text{Duration (Units)} \times \text{Quantity}$$
- **[REQ-MOD4-002] Trust-Based Rental Limit Enforcement:**
  - Prior to booking creation, the system MUST verify:
    $$\text{Total Price} \le \text{Buyer's Current Rental Limit}$$
  - If the booking cost exceeds the limit, the booking SHALL be blocked, directing the user to top up cash points or complete existing rentals to raise their limit.
- **[REQ-MOD4-003] Request State Machine:**
  - Booking status transitions MUST follow: `Pending` $\rightarrow$ `Accepted` $\rightarrow$ `Rented` $\rightarrow$ `Completed` (or `Rejected` / `Cancelled`).

### 3.5 Module 5: Two-Party Handover & Inspection Verification
- **[REQ-MOD5-001] Digital Handover Verification Form:**
  - When an accepted item is picked up, both parties SHALL execute a formal verification check in the UI.
  - Fields recorded in `rental_verifications` SHALL include:
    1. Physical NIC Card Verification Check (`id_card_checked` boolean)
    2. Customer Identity Match (`customer_details_verified` boolean)
    3. Rental Payment Confirmation (`rental_payment_status`: Paid / Pending)
    4. Security Deposit Terms (`security_deposit`: None / Cash / Cheque)
    5. Baseline Equipment Condition (`item_condition`: Good / Scratched / Worn)
    6. Complete Accessories Inclusion (`accessories_included` boolean)
    7. Mutual Notes & Remarks (`additional_notes` text)
- **[REQ-MOD5-002] Handover Confirmation & Stock Decrement:**
  - Upon submission of the verification record, item status transitions to `Rented`, and available item stock decrements by the booked quantity.

### 3.6 Module 6: Trust Score & Dynamic Rental Limit System
- **[REQ-MOD6-001] Owner Trust Rating on Return:**
  - Upon item return, the seller MUST submit a rating on a scale of 0 to 10 evaluating renter punctuality, equipment care, and communication.
- **[REQ-MOD6-002] Exponential Limit Scaling Algorithm:**
  - Initial Baseline Rental Limit for new verified users: **LKR 1,000.00**.
  - Initial Trust Score: **1**.
  - Upon successful return (`Completed`), the system executes a 25% compounding increase on the limit:
    $$\text{Limit}_{\text{new}} = \text{Limit}_{\text{current}} \times (1 + 0.25)$$
    $$\text{Trust Score}_{\text{new}} = \text{Trust Score}_{\text{current}} + 1$$
- **[REQ-MOD6-003] Penalty Adjustment:**
  - Late returns or equipment damage reported by the owner triggers negative score adjustments and limit decrements.

### 3.7 Module 7: Cash Points Wallet & Payment Gateway (PayHere)
- **[REQ-MOD7-001] Cash Points Balance:**
  - Each user account maintains a stored currency balance (`cash_points` where 1 Point = LKR 1.00).
- **[REQ-MOD7-002] PayHere Sandbox & Card Top-Up:**
  - The system SHALL provide pre-configured top-up denominations (+500, +1,000, +2,500, +5,000 LKR) and custom amount entry.
  - Credit card and sandbox test credentials SHALL be processed with immediate atomic balance increments upon transaction success.
- **[REQ-MOD7-003] In-App Wallet Settlements:**
  - Buyers MAY choose to settle rental charges directly using accumulated Cash Points.

### 3.8 Module 8: Business Hub & Seller Financial Management
- **[REQ-MOD8-001] Platform Commission Deduction:**
  - For each completed rental, the platform automatically records a 10% commission fee:
    $$\text{Commission} = \text{Total Price} \times 0.10$$
    $$\text{Seller Net Payout} = \text{Total Price} - \text{Commission}$$
- **[REQ-MOD8-002] Financial Analytics Dashboard:**
  - The Business Hub SHALL display real-time counters for: Total Revenue Generated, Net Available Earnings, Commission Deducted, Active Rentals, and Pending Payouts.
- **[REQ-MOD8-003] Bank Details & Withdrawal Requests:**
  - Sellers SHALL register bank account information (Bank Name, Branch Name, Account Number, Account Holder Name).
  - Sellers SHALL submit withdrawal requests against their net available balance, logged to `withdrawal_requests` for administrative processing.

### 3.9 Module 9: Real-time Communication (Chat Engine)
- **[REQ-MOD9-001] Contextual Item Chat:**
  - Users can initiate direct chat with the item owner directly from the item details page.
  - The chat session SHALL embed a preview snippet of the item (Image, Title, Price/Day) at the top of the chat window.
- **[REQ-MOD9-002] Real-time Message Polling & Persistence:**
  - Messages SHALL be persisted to the database with sender, receiver, conversation ID, and timestamps.
  - Unread message counters SHALL appear on the top navigation bar.
- **[REQ-MOD9-003] Conversation Deletion:**
  - Users SHALL have the ability to delete entire chat threads or individual messages with confirmation modals.

### 3.10 Module 10: Feedback, Ratings & Reviews System
- **[REQ-MOD10-001] Star Rating & Written Reviews:**
  - After rental completion, renters SHALL be able to submit a rating (1 to 5 stars) and a textual review for the item and seller.
- **[REQ-MOD10-002] Dynamic Score Aggregation:**
  - Average seller ratings and review counts SHALL update dynamically on all associated item cards and user profiles.

### 3.11 Module 11: Real-time Notifications & Toast Manager
- **[REQ-MOD11-001] Multi-Event Notification Dispatch:**
  - System notifications SHALL automatically trigger for:
    - New Rent Request received (to Owner)
    - Request Accepted / Rejected (to Renter)
    - Item Handover / Verification completed (to Renter & Owner)
    - Rental Completed & Limit Updated (to Renter)
    - Review Received (to Owner)
    - Wallet Top-up Success (to User)
- **[REQ-MOD11-002] In-App Notification Center:**
  - An interactive notification drawer SHALL display read/unread badges with relative timestamps (`formatDistanceToNow`).

### 3.12 Module 12: Localization & Theme Adaptation
- **[REQ-MOD12-001] Trilingual Localization:**
  - The UI SHALL support seamless language switching between **English (`en`)**, **Sinhala (`si`)**, and **Tamil (`ta`)** via `i18next`.
  - Preferred language selection MUST persist to `localStorage` and sync to the user's database record.
- **[REQ-MOD12-002] Adaptive Dark & Light Modes:**
  - The application SHALL support both Light Theme (pure crisp white surfaces `#ffffff`, emerald accents `#15803D`) and Dark Theme (slate canvas `#0f172a`, card `#1e293b`, mint accents `#22c55e`).
  - High-contrast rules MUST guarantee 100% legibility across all dropdowns, modals, and buttons.

---

## 4. External Interface Requirements

### 4.1 User Interfaces (UI)
- **Responsive Fluid Grid:** Responsive breakpoints at 360px (Small Mobile), 480px (Standard Mobile), 768px (Tablet), 1024px (Laptop), and 1440px (Desktop).
- **Navigation Architecture:** Sticky top AppBar with brand logo, universal search bar, language selector, notification bell, cart icon, and profile dropdown; fixed mobile bottom navigation for thumb-reach ergonomics.
- **Micro-Interactions & Feedback:** Glassmorphism backdrop blurs, slide-up modal sheets, and glowing availability indicator pills.

### 4.2 Hardware Interfaces
- **Camera / Mobile Device Storage:** Seamless access to device cameras or photo libraries for uploading profile images, NIC verification documents, and item listings.
- **GPS Hardware:** Location services interface for browser-level geolocation fetching.

### 4.3 Software & API Interfaces
- **Cloud Database Interface:** TLS-secured MySQL connection pool over port 3306.
- **Media CDN Interface:** Cloudinary REST API for secure cloud asset uploads and image transformations.
- **Payment Gateway Interface:** PayHere Checkout API v2 for sandbox card processing.
- **SMS Gateway Interface:** Twilio REST API for transactional SMS and authentication codes.

### 4.4 Communications Interfaces
- All client-to-server traffic communicates via HTTP/2 or HTTPS over standard port 443 with JSON payloads (`Content-Type: application/json` or `multipart/form-data`).

---

## 5. Non-Functional Requirements (NFRs)

### 5.1 Performance Requirements
- **Page Load Time:** Initial First Contentful Paint (FCP) SHALL execute within **1.8 seconds** on standard 4G broadband connections.
- **API Response Latency:** Standard read endpoints (items, user profiles) SHALL respond in under **250ms**.
- **Database Indexing:** All primary keys, foreign keys (`buyer_id`, `seller_id`, `item_id`), and search columns MUST be indexed.

### 5.2 Reliability & Availability
- **System Uptime:** The platform targets **99.9% uptime** during operational hours.
- **Graceful Error Handling:** In the event of backend network failure, client UI components MUST render informative fallback states rather than breaking.

### 5.3 Security & Data Privacy
- **Password Protection:** Cryptographic hashing using Bcrypt.
- **SQL Injection Prevention:** 100% of SQL executions MUST utilize parameterized prepared statements (`db.execute(sql, [params])`).
- **XSS & Injection Protection:** Input sanitization and React JSX automatic DOM escaping.
- **KYC Privacy:** User NIC photos MUST NOT be exposed on public endpoints; only authorized transaction verification interfaces may view identity records.

### 5.4 Usability & Accessibility
- **WCAG 2.1 AA Compliance:** Minimum color contrast ratio of 4.5:1 for body copy across both Dark and Light themes.
- **Touch-Friendly Hit Targets:** All interactive buttons and touch controls MUST maintain a minimum clickable area of $44 \times 44$ pixels.

### 5.5 Maintainability & Scalability
- **Component Modularity:** Reusable UI components organized by domain (`/components/profile`, `/components/my-items`, `/components/business-hub`).
- **Stateless API:** Node.js Express server remains completely stateless, enabling horizontal scaling across multiple instances behind a reverse proxy.

---

## 6. Data Models & Database Schema

### 6.1 Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    USERS_DETAILS ||--o{ ITEMS : "owns/publishes"
    USERS_DETAILS ||--o{ RENT_REQUESTS : "rents (as buyer)"
    USERS_DETAILS ||--o{ RENT_REQUESTS : "approves (as seller)"
    USERS_DETAILS ||--o{ REVIEWS : "receives reviews"
    USERS_DETAILS ||--o{ WITHDRAWAL_REQUESTS : "submits"
    USERS_DETAILS ||--o{ NOTIFICATIONS : "receives"
    ITEMS ||--o{ RENT_REQUESTS : "subject of"
    ITEMS ||--o{ REVIEWS : "evaluated in"
    RENT_REQUESTS ||--o| RENTAL_VERIFICATIONS : "verified by"
    RENT_REQUESTS ||--o{ PAYMENTS : "paid via"

    USERS_DETAILS {
        int user_id PK
        string full_name
        string phone_no UK
        string email UK
        string password_hash
        string nic_no UK
        string address
        string nearest_city
        decimal map_latitude
        decimal map_longitude
        string profile_pic_url
        string nic_photo_front_url
        string nic_photo_back_url
        int trust_score
        decimal rental_limit
        decimal cash_points
        string preferred_language
    }

    ITEMS {
        int id PK
        int user_id FK
        string title
        string category
        string condition
        decimal price
        string price_type
        int available_quantity
        string image_url
        text description
        datetime created_at
    }

    RENT_REQUESTS {
        int id PK
        int item_id FK
        int buyer_id FK
        int seller_id FK
        string start_date
        string end_date
        int quantity
        int total_days
        decimal total_price
        string status
        int trust_rating
        string payment_method
        string payment_status
        decimal commission_fee
    }

    RENTAL_VERIFICATIONS {
        int id PK
        int request_id FK
        boolean id_card_checked
        boolean customer_details_verified
        string rental_payment_status
        string security_deposit
        string item_condition
        boolean accessories_included
        text additional_notes
        datetime verified_at
    }

    REVIEWS {
        int id PK
        int item_id FK
        int seller_id FK
        int buyer_id FK
        int rating
        text review_text
        datetime created_at
    }

    WITHDRAWAL_REQUESTS {
        int id PK
        int seller_id FK
        decimal amount
        string bank_name
        string bank_account_no
        string bank_account_name
        string status
        datetime created_at
    }
```

### 6.2 Relational Database Table Specifications

#### 1. `users_details` Table
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `user_id` | INT | PK, AUTO_INCREMENT | Unique identifier for user |
| `full_name` | VARCHAR(150) | NOT NULL | User's full legal name |
| `phone_no` | VARCHAR(20) | UNIQUE, NOT NULL | Mobile number (used for login & SMS) |
| `email` | VARCHAR(100) | UNIQUE, NULLABLE | User email address |
| `password_hash` | VARCHAR(255) | NOT NULL | Bcrypt password hash |
| `nic_no` | VARCHAR(25) | UNIQUE, NOT NULL | National Identity Card Number |
| `address` | TEXT | NOT NULL | Registered residential/shop address |
| `nearest_city` | VARCHAR(100) | NOT NULL | Primary locality or city |
| `map_latitude` | DECIMAL(10,8) | NULLABLE | Google Maps latitude coordinate |
| `map_longitude`| DECIMAL(11,8) | NULLABLE | Google Maps longitude coordinate |
| `profile_pic_url` | TEXT | NOT NULL | URL of user avatar image |
| `nic_photo_front_url` | TEXT | NOT NULL | Image URL of NIC front side |
| `nic_photo_back_url` | TEXT | NOT NULL | Image URL of NIC back side |
| `user_role` | VARCHAR(20) | DEFAULT 'both' | 'buyer', 'seller', or 'both' |
| `trust_score` | INT | DEFAULT 1 | Accumulated trust score (1-100+) |
| `rental_limit` | DECIMAL(12,2) | DEFAULT 1000.00 | Maximum active booking ceiling in LKR |
| `cash_points` | DECIMAL(12,2) | DEFAULT 0.00 | Wallet balance (1 point = 1 LKR) |
| `preferred_language`| VARCHAR(10)| DEFAULT 'en' | User locale ('en', 'si', 'ta') |

#### 2. `items` Table
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | INT | PK, AUTO_INCREMENT | Item unique identifier |
| `user_id` | INT | FK (users_details) | Owner / seller user ID |
| `title` | VARCHAR(200) | NOT NULL | Name of equipment or tool |
| `category` | VARCHAR(100) | NOT NULL | Category name |
| `condition` | VARCHAR(50) | NOT NULL | Condition rating |
| `price` | DECIMAL(10,2) | NOT NULL | Base unit rental price |
| `price_type` | VARCHAR(50) | NOT NULL | 'day', 'hour', 'week', 'month' |
| `available_quantity`| INT | DEFAULT 1 | Remaining stock available to rent |
| `image_url` | TEXT | NOT NULL | Primary photo URL |
| `description` | TEXT | NULLABLE | Detailed specifications |
| `created_at` | TIMESTAMP | CURRENT_TIMESTAMP | Record creation timestamp |

#### 3. `rent_requests` Table
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | INT | PK, AUTO_INCREMENT | Rental request identifier |
| `item_id` | INT | FK (items) | Target item ID |
| `buyer_id` | INT | FK (users_details) | Renter user ID |
| `seller_id` | INT | FK (users_details) | Owner user ID |
| `start_date` | VARCHAR(50) | NOT NULL | Rental lease start date |
| `end_date` | VARCHAR(50) | NOT NULL | Rental lease end date |
| `quantity` | INT | DEFAULT 1 | Quantity booked |
| `total_days` | INT | DEFAULT 1 | Computed duration in days |
| `total_price` | DECIMAL(10,2) | NOT NULL | Total gross rental price (LKR) |
| `status` | VARCHAR(50) | DEFAULT 'Pending' | Pending, Accepted, Rented, Completed, Rejected |
| `trust_rating` | INT | DEFAULT 10 | Return inspection score (0 to 10) |
| `payment_method` | VARCHAR(50) | DEFAULT 'cash' | 'cash', 'points', 'card' |
| `commission_fee` | DECIMAL(10,2) | DEFAULT 0.00 | Platform fee (10% of total price) |

#### 4. `rental_verifications` Table
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | INT | PK, AUTO_INCREMENT | Verification record ID |
| `request_id` | INT | UNIQUE, FK | Associated rental request ID |
| `id_card_checked` | TINYINT(1) | DEFAULT 0 | NIC physically verified |
| `customer_details_verified` | TINYINT(1) | DEFAULT 0 | Match with registration info |
| `rental_payment_status` | VARCHAR(50) | DEFAULT 'Paid' | Handover payment state |
| `security_deposit` | VARCHAR(50) | DEFAULT 'Not Required' | Collateral deposit status |
| `item_condition` | VARCHAR(50) | DEFAULT 'Good' | Documented handover state |
| `accessories_included` | TINYINT(1) | DEFAULT 0 | Verification of accessories |
| `additional_notes` | TEXT | NULLABLE | Custom inspection notes |
| `verified_at` | TIMESTAMP | CURRENT_TIMESTAMP | Exact verification timestamp |

---

## 7. System Workflows & Lifecycle Diagrams

### 7.1 Complete Rental Lifecycle Flow
The following sequence diagram illustrates the complete end-to-end lifecycle from discovery to completion:

```mermaid
sequenceDiagram
    autonumber
    actor Renter as Renter (Buyer)
    participant UI as Rent Hub Client
    participant API as Express API Server
    participant DB as Cloud MySQL
    actor Owner as Item Owner (Seller)

    Renter->>UI: Selects Item, Dates & Quantity
    UI->>API: POST /api/rent-requests
    API->>DB: Check Buyer Limit & Item Stock
    alt Total Price > Buyer Rental Limit
        API-->>UI: 400 Bad Request (Limit Exceeded)
        UI-->>Renter: Alert: Exceeds Limit. Top up points or complete rentals
    else Limit Approved & Stock Available
        API->>DB: INSERT INTO rent_requests (Status: 'Pending')
        API-->>UI: 201 Created (Booking Pending)
        API->>Owner: Push Notification: "New Rent Request Received"
    end

    Owner->>UI: Reviews Request & Approves
    UI->>API: PUT /api/rent-requests/:id/accept
    API->>DB: UPDATE status = 'Accepted'
    API->>Renter: Push Notification: "Request Accepted!"

    Note over Renter, Owner: Physical Meetup & Handover
    Owner->>UI: Opens "Verify & Handover" Modal
    Owner->>UI: Fills Checklist (NIC, Condition, Accessories)
    UI->>API: POST /api/rent-requests/:id/verify-handover
    API->>DB: INSERT INTO rental_verifications
    API->>DB: UPDATE rent_requests SET status = 'Rented'
    API->>DB: Decrement available_quantity in items

    Note over Renter, Owner: Lease Period & Item Return
    Owner->>UI: Marks as Returned & Gives Trust Rating (0-10)
    UI->>API: PUT /api/rent-requests/:id/complete
    API->>DB: UPDATE status = 'Completed', trust_rating = score
    API->>DB: Re-increment item stock (+quantity)
    API->>DB: Calculate new Trust Score (+1) & Limit (+25%)
    API->>DB: Deduct 10% Platform Commission
    API-->>Renter: Notify: Trust Score & Limit Increased!
```

### 7.2 Handover Verification & Trust Score Update Flow
The flowchart below depicts the conditional logic executed during item return and score calculation:

```mermaid
flowchart TD
    StartHandover([Item Return Initiated]) --> InspectItem[Owner Inspects Returned Equipment]
    InspectItem --> RateRenter[Owner Submits Trust Rating: 0 to 10]
    
    RateRenter --> CheckRating{Is Rating >= 7?}
    CheckRating -- Yes (Punctual & Good Care) --> IncreaseScore["Trust Score = Score + 1"]
    IncreaseScore --> CompoundLimit["New Limit = Limit * 1.25 (+25% Growth)"]
    
    CheckRating -- No (Late Return / Minor Damage) --> KeepScore["Trust Score Maintained / Modest Growth"]
    KeepScore --> ModerateLimit["Limit Raised by Standard Baseline Only"]

    CompoundLimit --> UpdateDB[Commit Updates to users_details]
    ModerateLimit --> UpdateDB
    
    UpdateDB --> RestockItem[Restore items.available_quantity]
    RestockItem --> ProcessCommission[Record 10% Platform Commission]
    ProcessCommission --> EndLifecycle([Rental Closed & Ready for Review])
```

---

## 8. Appendix & Traceability Matrix

### 8.1 Traceability Matrix
| Requirement ID | Module Name | Backend Controller | Frontend Component / Page | Database Table |
| :--- | :--- | :--- | :--- | :--- |
| `REQ-MOD1-001` | Auth & KYC | `authController.register` | `Register.jsx` | `users_details` |
| `REQ-MOD1-003` | Authentication | `authController.login` | `Login.jsx` | `users_details` |
| `REQ-MOD2-002` | Geolocation | `userController.updateMapLocation` | `MapLocationPickerModal.jsx` | `users_details` |
| `REQ-MOD2-003` | Shop QR Code | `userController.getUser` | `ProfileHeader.jsx` | `users_details` |
| `REQ-MOD3-001` | Item Publishing | `itemController.addItem` | `MyItems.jsx` | `items` |
| `REQ-MOD3-004` | Distance Engine | `itemController.getAllItems` | `ItemCard.jsx`, `ItemDetails.jsx` | `items`, `users_details` |
| `REQ-MOD4-002` | Limit Enforcement | `rentRequestController.createRentRequest`| `RentRequestForm.jsx` | `rent_requests`, `users_details` |
| `REQ-MOD5-001` | Handover Checklist | `rentRequestController.verifyRental` | `RentalVerificationModal.jsx`| `rental_verifications` |
| `REQ-MOD6-002` | Trust Scaling | `trustScore.completeRental` | `TrustScoreModal.jsx` | `users_details`, `rent_requests` |
| `REQ-MOD7-002` | PayHere Wallet | `userController.topupCashPoints` | `CashPointsTopupModal.jsx` | `users_details` |
| `REQ-MOD8-001` | Business Hub | `rentRequestController.getSellerEarnings` | `BusinessHub.jsx` | `rent_requests`, `withdrawal_requests` |
| `REQ-MOD9-001` | Chat Messaging | `chatController.sendMessage` | `ChatBox.jsx` | `chat_conversations`, `chat_messages` |
| `REQ-MOD10-001`| Reviews | `reviewController.addReview` | `LeaveReviewModal.jsx` | `reviews` |
| `REQ-MOD12-001`| Trilingual i18n | N/A (Frontend/DB synced) | `LanguageSelecter.jsx` | `users_details` |

---
*End of Software Requirements Specification (SRS) — Rent Hub Platform*
