# Project Synapse

BE Major Project Showcase for the **Department of Artificial Intelligence & Data Science, Vivekanand Education Society's Institute of Technology (VESIT)**.

This application dynamically displays final-year student projects across multiple academic years, with year selection, division support, domain filtering, SDG badges, embedded demo videos, GitHub links, and presentation links.

---

## 🔐 GitHub Push & Deployment Note (Important)

This repository is connected directly to **Vercel** for production deployment.

**While pushing changes:**
- Always push to the **VESIT-AI-DS organization repository** (`VESIT-AI-DS/Project_Synapse`).
- Authenticate using a **Personal Access Token (PAT)** of the VESIT-AI-DS GitHub account (or an authorized organization maintainer).
- Do **not** push changes to a personal fork and expect the live site to update.

**Why?**
- Vercel production deployment is linked to `VESIT-AI-DS/Project_Synapse`.
- Pushes to a personal fork will not trigger deployment for the main project, and adding external collaborators on Vercel may require paid team features.

---

## 📅 Academic Years Included

| Academic Year | Format | Divisions & Count | Total Projects |
| :--- | :--- | :--- | :---: |
| **2023–24** | Array (single division) | — | 17 |
| **2024–25** | Array (single division) | — | 18 |
| **2025–26** | Object (by division) | `D16ADA` (17), `D16ADB` (18) | 35 |
| **2026–27** | Object (by division) | `D16ADA` (16), `D16ADB` (17) | 33 |

> **Default year:** On initial load, [Home.tsx](src/pages/Home.tsx) automatically selects the latest key from `dbs` in [src/db/data.ts](src/db/data.ts) (via `Object.keys(dbs).sort().reverse()[0]`). Registering a new year key such as `"2027-28"` automatically updates both the hero banner and the Project Gallery dropdown.

---

## 📂 Project Structure (Relevant Files)

```text
Project_Synapse/
├── src/
│   ├── components/
│   │   ├── ProjectTable.tsx   ← Project Gallery table, year & domain filter dropdown
│   │   └── Team.tsx           ← Guide, co-guide & team member display
│   ├── db/
│   │   ├── data.ts            ← Central registry (update this to register a new year)
│   │   ├── 2023-24.json
│   │   ├── 2024-25.json
│   │   ├── 2025-26.json
│   │   └── 2026-27.json
│   ├── pages/
│   │   ├── Home.tsx           ← Landing banner + ProjectTable
│   │   └── Project.tsx        ← Project detail page (title, SDGs, abstract, video, links)
│   └── main.tsx               ← Router configuration
├── package.json
├── vercel.json
└── README.md
```

---

## 🛠️ How to Add a New Academic Year (Guide for Next Year's Students)

Adding a new academic year only requires **two edits**: adding `src/db/<year>.json` and registering it in `src/db/data.ts`.

### Step 1: Create the Year JSON File

Create a new file inside `src/db/`, for example:

```text
src/db/2027-28.json
```

### Step 2: Follow the Exact JSON Schema

#### ✅ Format A: Multiple Divisions (Recommended for 2025–26 onwards)

```json
{
  "D16ADA": [
    {
      "grpno": 1,
      "title": "Project Title",
      "member1": "Student Name 1",
      "member2": "Student Name 2",
      "member3": "Student Name 3",
      "member4": "",
      "guide": "Dr. Anjali Yeole",
      "coguide": "",
      "description": "Full project abstract...",
      "github": "https://github.com/org/repo",
      "ppt": "https://drive.google.com/file/d/.../view?usp=sharing",
      "demo": "https://www.youtube.com/embed/<video_id>",
      "domain": "Deep Learning",
      "sdg_goals": ["SDG 9", "SDG 13"],
      "Fundings Received": false
    }
  ],
  "D16ADB": []
}
```

#### ✅ Format B: Single Division (Legacy format used for 2023–24 & 2024–25)

```json
[
  {
    "grpno": 1,
    "title": "Project Title",
    "member1": "Student Name 1",
    "member2": "Student Name 2",
    "member3": "Student Name 3",
    "member4": "Student Name 4",
    "guide": "Guide Name",
    "coguide": "",
    "description": "Full project abstract...",
    "github": "https://github.com/org/repo",
    "ppt": "https://drive.google.com/file/d/.../view?usp=sharing",
    "demo": "https://www.youtube.com/embed/<video_id>",
    "domain": "NLP",
    "sdg_goals": ["SDG 4", "SDG 9"]
  }
]
```

### Step 3: Register the New Year in `src/db/data.ts`

```ts
import data_24 from "./2023-24.json";
import data_25 from "./2024-25.json";
import data_26 from "./2025-26.json";
import data_27 from "./2026-27.json";
import data_28 from "./2027-28.json"; // 1. Import new JSON

export const dbs: Record<string, any> = {
  "2023-24": data_24,
  "2024-25": data_25,
  "2025-26": data_26,
  "2026-27": data_27,
  "2027-28": data_28, // 2. Register here
};
```

---

## ⚠️ Data Formatting Rules & Cleanup Checklist

Before committing a new year's JSON, check the following:

- **Unique `grpno`:** `grpno` must be unique within each division.
- **Exact key names:** Do **not** rename existing JSON keys (`grpno`, `title`, `member1`–`member4`, `guide`, `coguide`, `description`, `github`, `ppt`, `demo`, `domain`, `sdg_goals`).
- **Empty optional fields:** Use `""` for missing team members (e.g., 3-member groups) or `coguide`. `ppt` is optional and the **View PPT** button is automatically hidden when omitted or empty.
- **YouTube embed URLs:** `demo` **must** use the embed format—do not paste `youtu.be/...` or `youtube.com/watch?v=...`:
  ```text
  https://www.youtube.com/embed/<video_id>
  ```
- **SDG goals:** Store concise labels only (e.g., `["SDG 3", "SDG 9", "SDG 10"]`), deduplicated per group. Do not paste long descriptions into `sdg_goals`.
- **Clean text from CSV / Excel / PDF:**
  - Collapse multi-line project titles onto a single line and trim leading/trailing spaces.
  - Strip stray markdown characters (such as `**` or leading `#`) from abstracts since they render as plain text.
  - Check member names for typos, inconsistent casing, and extra spaces.
- **Consistent domain names:**
  - Keep domain tags short and uniform across divisions (e.g., `Deep Learning`, `NLP`, `Explainable AI`, `Multimodal AI`, `Cybersecurity`, `FinTech`).
  - Avoid duplicates caused by trailing spaces or casing differences (e.g., `"CyberSecurity "` vs `"Cybersecurity"`).
  - *Note:* The Domain filter `<select>` in `ProjectTable.tsx` is width-capped (`max-w-[200px] truncate`) and sorts unique trimmed domains alphabetically so long domain names no longer stretch the table layout.
- **Consistent guide names:** Expand abbreviations to match previous years' naming across divisions (e.g., `Dr. Anjali Yeole`, `Dr. Kanchan Chavan`, `Dr. Sangeeta Oswal`, `Mr. Amit Singh`, `Mr. Ajinkya Valanjoo`, `Mrs. Neeta Chavan`, `Dr. Smita Mane`, `Mr. Anil Ahir`).

---

## 💻 Local Development & Verification

### 1. Install Dependencies

```bash
npm ci
```

> **Windows / OneDrive tip:** If this project sits inside a OneDrive-synced folder and `npm install` throws `TAR_ENTRY_ERROR ENOENT` warnings, remove `node_modules` and run:
> ```bash
> npm ci --no-audit --no-fund --maxsockets=4
> ```

### 2. Run the Dev Server

```bash
npm run dev
```

Open **http://localhost:8001/** in your browser.

### 3. Type-Check & Production Build

```bash
npx tsc --noEmit
npx vite build
```

> **Note:** `package.json`'s `build` script currently has a space typo (`vite build -- port 5173`). Running `npx vite build` directly avoids that issue until the script is updated.

### 4. Quick JSON Validation Checklist

Before pushing, verify in the browser that:
- The latest year is selected by default and displays the expected project counts for every division.
- The **Domain** dropdown filters correctly (case-insensitive, trimmed) and stays compact.
- Clicking a project from each division opens its detail page with title, guide, team members, SDG badges, abstract, GitHub link, PPT link, and working YouTube embed.

---

## 🔗 Routing Structure

The app uses a single dynamic route in [src/main.tsx](src/main.tsx):

```text
/project/:year/:projectId/:division?
```

| Era | Pattern | Example |
| :--- | :--- | :--- |
| **Before 2025–26** (single division) | `/project/:year/:projectId` | `/project/2024-25/12` |
| **2025–26 onwards** (multiple divisions) | `/project/:year/:projectId/:division` | `/project/2026-27/1/D16ADA` |

---

## 🙌 Acknowledgements

**Batch 2026–27**
- **Yogesh Ghadge** — D16ADA (Batch 2026–27) · [LinkedIn](https://www.linkedin.com/in/yogesh-ghadge-3a5910293/)
- **Chaitanya Moharil** — D16ADB (Batch 2026–27) · [LinkedIn](https://www.linkedin.com/in/chaitanya-moharil-18681b2a3/)

**Batch 2025–26**
- **Sami Thakur** — D16ADA (Batch 2025–26)
- **Atharva Ghughe** — D16ADB (Batch 2025–26)

**Batch 2024–25**
- **Dyotak Kachare** — D16AD (Batch 2024–25)
- **Khalid Sayyed** — D16AD (Batch 2024–25)
