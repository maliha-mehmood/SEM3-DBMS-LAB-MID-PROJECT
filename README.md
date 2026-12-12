# Instacart Catalog Manager — Multimodal Attribute Extraction

**Mid-Semester Project — Database Systems Lab**  
**Hyderabad Institute For Technology and Management Sciences** | Faculty of Computing and Emerging Technologies (FCET)  
**Supervised by:** Sir Sharique (Supervisor Email: `sharique@hitms.edu.pk`)  
**Group Members:** Maliha Mehmood (`25BSCS128` — Group Leader), Hazim Khan (`25BSCS137`), Humera Shakeel (`25BSCS161`)

A responsive web interface for the **Instacart: Scaling Catalog Attribute Extraction with Multi-modal LLMs** case study.

> **Text + images in. Clean, searchable catalog out.**

## Key Capabilities
- **Centralized Product Catalog**: Search and filter by product name, brand, category, dietary attribute, and store, with full nutrition and attribute details.
- **Add, Edit & Image Upload**: Add new products or edit existing product details, upload product photos (with client-side compression) or image URLs, and trigger automatic attribute extraction on save.
- **Duplicate Prevention**: Enforces unique `(product_name, brand_id)` master records while allowing multiple stores to attach independent PKR pricing.
- **Multimodal Extraction & Human Review**: Run simulated text/image attribute extraction, review low-confidence predictions (`< 80%`), measure live extraction accuracy %, and verify attributes directly back into the catalog.
- **Error Tracking**: Logs low-confidence extraction issues for review and resolution.
- **Responsive Design**: Built with pure HTML5, CSS3, and Vanilla JavaScript for viewports from `320px` mobile screens to large desktops.

## Files
- `index.html` — Application shell and views (Overview, Catalog, Extraction & Review, Stores & Pricing)
- `css/styles.css` — Responsive light-theme styling
- `js/db.js` — Relational data store modeling all 11 tables and constraints from `create_database_instacart_catalog_ (1) (2).sql` with `localStorage` persistence
- `js/app.js` — Interactive UI controller
- `images/` — Product imagery matching database `product_images` paths
- `HOW_TO_VIEW_AND_TEST.txt` — Instructor guide with step-by-step testing instructions
- `create_database_instacart_catalog_ (1) (2).sql` — Original MySQL/MariaDB schema and seed dump
- `Instacart_Case_Study.pptx` — Case study presentation

## Running Locally
Open `index.html` directly in any modern browser, or serve the folder with any static server. No build step or local XAMPP server is required.
