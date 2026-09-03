# Richmount Spices — Pure • Natural • Premium

> Delivering India's finest spices, pulses, rice, seeds, and specialty agro-commodities to the global market with international packaging and verified export-grade standards.

---

## 🌿 About The Project

**Richmount Spices** is a modern, responsive digital showcase and B2B commercial export platform for premium agricultural and botanical commodities. Designed with high-contrast typography, botanical green accents, and a fast Single-Page Application (SPA) architecture.

### ✨ Key Features

- **Interactive Category Portfolios**: Dynamic bento-grid showcase spanning Whole Spices, Ground Powders, Organic Herbs, Basmati Rice, Grains & Specialty Seeds.
- **Botanical Specifications Catalog**: Filter by spice origin, heat level (Scoville rating), grind preference, and category.
- **Accreditation & Quality Verification**: Interactive modal displaying official third-party ISO 22000, HACCP Codex, Halal, Spices Board of India, and Phytosanitary certificates with full-screen zoom inspection.
- **Commercial B2B Quotation Desk**: Request customized quotes (FOB / Ex-Mill / CIF), select packaging types (standup pouches, PET jars, bulk sacks), and generate print-ready proforma inquiries.
- **Editorial Stories & Knowledge Base**: Articles on spice grading, harvest cycles, container logistics, volatile oil purity, and private-label OEM solutions.
- **Administrative Management Suite**: Secure localized management dashboard to update catalog items, review trade inquiries, and manage certifications.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or higher)
- `npm` or `yarn` or `pnpm`

### Installation & Local Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/Richmount-Spices.git
   cd Richmount-Spices
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```
   This generates static production-ready files in the `dist/` directory with relative asset paths configured for instant hosting on any server or GitHub Pages.

---

## 🌐 Deploying to GitHub Pages

To host this website on GitHub Pages:

1. Push this repository to GitHub.
2. Go to your repository **Settings** &gt; **Pages** (in the left sidebar).
3. Under **Build and deployment** &gt; **Source**, select **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` workflow will automatically build and publish the website to your live `https://<username>.github.io/<repo-name>/` URL without white-screen asset resolution issues!

---

## 📁 Project Structure

```text
├── public/                 # Static assets and icons
├── src/
│   ├── components/         # Modular React components
│   │   ├── admin/          # Admin management suite
│   │   ├── CategoriesSection.tsx
│   │   ├── CertificatesModal.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroCarousel.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProductsCatalog.tsx
│   │   ├── QuotationModal.tsx
│   │   └── WhyRichmount.tsx
│   ├── context/            # React AppContext and state management
│   ├── data/               # Seed agricultural catalog data & specs
│   ├── types.ts            # TypeScript definitions & interfaces
│   ├── App.tsx             # Primary root component
│   └── main.tsx            # Application entry point
├── index.html              # HTML template with SEO meta tags
├── metadata.json           # App manifest and configuration
├── package.json            # Dependencies and scripts
└── vite.config.ts          # Vite build configuration
```

---

## 📄 License

This project is proprietary and confidential to **Richmount Spices**. All rights reserved.
