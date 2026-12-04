/**
 * Instacart Catalog Manager - UI Controller
 * Connects the HTML views and forms directly to CatalogDB.
 */

(function () {
  const db = new CatalogDB();
  let activeView = 'overview';

  const els = {
    navLinks: document.querySelectorAll('.nav-link[data-view]'),
    viewPanels: document.querySelectorAll('.view-panel'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNav: document.getElementById('mobileNav'),
    resetDemoBtn: document.getElementById('resetDemoBtn'),
    navPendingBadge: document.getElementById('navPendingBadge'),
    mobilePendingBadge: document.getElementById('mobilePendingBadge'),

    statProducts: document.getElementById('statProducts'),
    statVerified: document.getElementById('statVerified'),
    statAccuracy: document.getElementById('statAccuracy'),
    statPending: document.getElementById('statPending'),

    metricAccuracy: document.getElementById('metricAccuracy'),
    metricRuns: document.getElementById('metricRuns'),
    metricOpenErrors: document.getElementById('metricOpenErrors'),
    metricErrorSummary: document.getElementById('metricErrorSummary'),

    catalogSearch: document.getElementById('catalogSearch'),
    filterCategory: document.getElementById('filterCategory'),
    filterBrand: document.getElementById('filterBrand'),
    filterDietary: document.getElementById('filterDietary'),
    filterStore: document.getElementById('filterStore'),
    clearFiltersBtn: document.getElementById('clearFiltersBtn'),
    productGrid: document.getElementById('productGrid'),

    openAddProductBtn: document.getElementById('openAddProductBtn'),
    quickAddFlowBtn: document.getElementById('quickAddFlowBtn'),
    quickDuplicateTestBtn: document.getElementById('quickDuplicateTestBtn'),
    fillDuplicateBtn: document.getElementById('fillDuplicateBtn'),
    addProductForm: document.getElementById('addProductForm'),
    addProductAlert: document.getElementById('addProductAlert'),

    extractionForm: document.getElementById('extractionForm'),
    extractProductSelect: document.getElementById('extractProductSelect'),
    extractSourceSelect: document.getElementById('extractSourceSelect'),
    extractModelSelect: document.getElementById('extractModelSelect'),
    reviewStatusFilter: document.getElementById('reviewStatusFilter'),
    runsList: document.getElementById('runsList'),
    reviewList: document.getElementById('reviewList'),
    errorList: document.getElementById('errorList'),

    storeSummaryGrid: document.getElementById('storeSummaryGrid'),
    storeListingForm: document.getElementById('storeListingForm'),
    listingStoreSelect: document.getElementById('listingStoreSelect'),
    listingProductSelect: document.getElementById('listingProductSelect'),
    listingPriceInput: document.getElementById('listingPriceInput'),
    listingStatusSelect: document.getElementById('listingStatusSelect'),
    storeListingFilter: document.getElementById('storeListingFilter'),
    storeListingsList: document.getElementById('storeListingsList'),

    productModal: document.getElementById('productModal'),
    productModalBody: document.getElementById('productModalBody'),
    detailModalTitle: document.getElementById('detailModalTitle'),
    addProductModal: document.getElementById('addProductModal'),
    toastContainer: document.getElementById('toastContainer')
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPKR(value) {
    const num = Number(value);
    if (Number.isNaN(num)) return '—';
    return `PKR ${num.toLocaleString('en-PK', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
  }

  function resolveImageSrc(url) {
    const clean = String(url || '').trim();
    if (!clean) return '';
    if (/^(data:|https?:\/\/|\.?\/)/i.test(clean)) return clean;
    return `./${clean}`;
  }

  function updateImagePreview(url) {
    const preview = document.getElementById('productImagePreview');
    if (!preview) return;
    const src = resolveImageSrc(url);
    if (!src) {
      preview.innerHTML = '<span>No image</span>';
      return;
    }
    preview.innerHTML = `<img src="${escapeHtml(src)}" alt="Preview">`;
    const img = preview.querySelector('img');
    img.addEventListener('error', () => {
      preview.innerHTML = '<span>Invalid image</span>';
    });
  }

  function readAndCompressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read image file.'));
      reader.onload = () => {
        const dataUrl = reader.result;
        if (file.type === 'image/svg+xml') {
          resolve(dataUrl);
          return;
        }
        const img = new Image();
        img.onerror = () => resolve(dataUrl);
        img.onload = () => {
          const maxW = 640;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  function showToast(message, isWarn = false) {
    while (els.toastContainer.children.length >= 2) {
      els.toastContainer.firstElementChild.remove();
    }
    const toast = document.createElement('div');
    toast.className = `toast${isWarn ? ' is-warn' : ''}`;
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function setView(viewName) {
    activeView = viewName;
    els.navLinks.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === viewName);
    });
    els.viewPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `view-${viewName}`);
    });
    els.mobileNav.classList.remove('is-open');
    els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function populateSelectOptions() {
    const { categories, brands, stores, products } = db.data;

    // Catalog filters
    const prevCat = els.filterCategory.value;
    const prevBrand = els.filterBrand.value;
    const prevDietary = els.filterDietary.value;
    const prevStore = els.filterStore.value;

    els.filterCategory.innerHTML = '<option value="">All Categories</option>' +
      categories.map((c) => `<option value="${c.category_id}">${escapeHtml(c.category_name)}</option>`).join('');
    els.filterBrand.innerHTML = '<option value="">All Brands</option>' +
      brands.map((b) => `<option value="${b.brand_id}">${escapeHtml(b.brand_name)}</option>`).join('');
    els.filterDietary.innerHTML = '<option value="">All Dietary</option>' +
      db.getDietaryLabels().map((label) => `<option value="${escapeHtml(label)}">${escapeHtml(label)}</option>`).join('');
    els.filterStore.innerHTML = '<option value="">All Stores</option>' +
      stores.map((s) => `<option value="${s.store_id}">${escapeHtml(s.store_name)} (${escapeHtml(s.location)})</option>`).join('');

    els.filterCategory.value = prevCat;
    els.filterBrand.value = prevBrand;
    els.filterDietary.value = prevDietary;
    els.filterStore.value = prevStore;

    // Add Product form selects
    document.getElementById('newProductCategory').innerHTML =
      categories.map((c) => `<option value="${c.category_id}">${escapeHtml(c.category_name)}</option>`).join('');
    document.getElementById('newProductBrand').innerHTML =
      '<option value="">Select existing brand...</option>' +
      brands.map((b) => `<option value="${b.brand_id}">${escapeHtml(b.brand_name)}</option>`).join('');
    document.getElementById('newStoreSelect').innerHTML =
      '<option value="">None (catalog only)</option>' +
      stores.map((s) => `<option value="${s.store_id}">${escapeHtml(s.store_name)} (${escapeHtml(s.location)})</option>`).join('');

    // Extraction & Store forms
    const productOptions = products
      .map((p) => `<option value="${p.product_id}">${escapeHtml(p.product_name)} — ${escapeHtml(db.getBrandName(p.brand_id))}</option>`)
      .join('');
    const prevExtractProd = els.extractProductSelect.value;
    const prevListingProd = els.listingProductSelect.value;
    els.extractProductSelect.innerHTML = productOptions;
    els.listingProductSelect.innerHTML = productOptions;
    if (prevExtractProd && products.some((p) => String(p.product_id) === prevExtractProd)) {
      els.extractProductSelect.value = prevExtractProd;
    }
    if (prevListingProd && products.some((p) => String(p.product_id) === prevListingProd)) {
      els.listingProductSelect.value = prevListingProd;
    }

    const storeOptions = stores
      .map((s) => `<option value="${s.store_id}">${escapeHtml(s.store_name)} (${escapeHtml(s.location)})</option>`)
      .join('');
    els.listingStoreSelect.innerHTML = storeOptions;

    const prevStoreFilter = els.storeListingFilter.value;
    els.storeListingFilter.innerHTML = '<option value="">All Stores</option>' + storeOptions;
    els.storeListingFilter.value = prevStoreFilter;
  }

  function renderMetrics() {
    const m = db.getMetrics();
    els.statProducts.textContent = m.totalProducts;
    els.statVerified.textContent = m.totalVerifiedAttrs;
    els.statAccuracy.textContent = `${m.overallAccuracy}%`;
    els.statPending.textContent = m.pendingReviews;

    els.metricAccuracy.textContent = `${m.overallAccuracy}%`;
    els.metricRuns.textContent = m.totalRuns;
    els.metricOpenErrors.textContent = m.openErrors;
    els.metricOpenErrors.style.color = m.openErrors > 0 ? 'var(--brand-carrot)' : 'var(--brand-forest)';
    els.metricErrorSummary.textContent = `${m.totalErrors} total logged issue${m.totalErrors === 1 ? '' : 's'} tracked for resolution.`;

    [els.navPendingBadge, els.mobilePendingBadge].forEach((badge) => {
      badge.textContent = m.pendingReviews;
      badge.style.display = m.pendingReviews > 0 ? 'inline-flex' : 'none';
    });
  }

  function renderCatalog() {
    const query = els.catalogSearch.value.trim().toLowerCase();
    const catId = els.filterCategory.value;
    const brandId = els.filterBrand.value;
    const dietaryFilter = els.filterDietary.value.toLowerCase();
    const storeId = els.filterStore.value;

    const items = db.getEnrichedProducts().filter((p) => {
      if (catId && String(p.category_id) !== catId) return false;
      if (brandId && String(p.brand_id) !== brandId) return false;
      if (storeId && !p.listings.some((l) => String(l.store_id) === storeId)) return false;
      if (dietaryFilter) {
        const dietaryAttr = p.attributes.find((a) => Number(a.attribute_id) === 4);
        const val = dietaryAttr ? dietaryAttr.attribute_value.toLowerCase() : 'not assessed';
        if (!val.includes(dietaryFilter)) return false;
      }
      if (query) {
        const attrText = p.attributes.map((a) => `${a.attribute_name} ${a.attribute_value}`).join(' ');
        const hay = `${p.product_name} ${p.brand_name} ${p.category_name} ${p.description} ${p.ingredients} ${attrText}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (!items.length) {
      els.productGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <strong>No matching products found.</strong>
          <p style="margin: 6px 0 0;">Try clearing filters or add a new product to the catalog.</p>
        </div>
      `;
      return;
    }

    els.productGrid.innerHTML = items.map((p) => {
      const statusBadge = p.pending_count > 0
        ? `<span class="pill pill-warn product-status-float">${p.pending_count} Pending Review</span>`
        : `<span class="pill pill-ok product-status-float">Verified</span>`;

      const mediaHtml = p.image_url
        ? `<img src="${escapeHtml(resolveImageSrc(p.image_url))}" alt="${escapeHtml(p.product_name)}">`
        : `<div class="product-media-placeholder">${escapeHtml(p.brand_name)}<br>${escapeHtml(p.product_name)}</div>`;

      const calories = p.nutritional_info?.calories;
      const dietaryAttr = p.attributes.find((a) => a.attribute_id === 4 && a.attribute_value !== 'Not assessed');
      const priceText = p.min_price !== null ? `From ${formatPKR(p.min_price)}` : 'No store price';
      const storeCountText = p.listings.length === 1 ? '1 store' : `${p.listings.length} stores`;

      return `
        <article class="product-card">
          <div class="product-media">
            ${mediaHtml}
            ${statusBadge}
          </div>
          <div class="product-body">
            <div class="product-meta-row">
              <span>${escapeHtml(p.brand_name)}</span>
              <span>${escapeHtml(p.category_name)}</span>
            </div>
            <h3 class="product-name">${escapeHtml(p.product_name)}</h3>
            <p class="product-desc">${escapeHtml(p.description || 'Standard catalog entry')} &bull; ${escapeHtml(p.product_size)}</p>
            <div class="chip-row">
              ${calories !== undefined ? `<span class="chip">${escapeHtml(calories)} kcal</span>` : ''}
              ${dietaryAttr ? `<span class="chip">${escapeHtml(dietaryAttr.attribute_value)}</span>` : ''}
              <span class="chip">${escapeHtml(p.attributes.length)} attributes</span>
            </div>
            <div class="product-footer">
              <div class="price-callout">
                <span class="price-value">${priceText}</span>
                <span class="price-sub">${storeCountText}</span>
              </div>
              <div class="card-btn-group">
                <button type="button" class="btn btn-outline btn-sm" data-edit-product="${p.product_id}">Edit</button>
                <button type="button" class="btn btn-outline btn-sm" data-open-product="${p.product_id}">View Details</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function openProductDetail(productId) {
    const product = db.getEnrichedProducts().find((p) => p.product_id === Number(productId));
    if (!product) return;

    els.detailModalTitle.textContent = `${product.product_name} (${product.brand_name})`;

    const imgHtml = product.image_url
      ? `<img src="${escapeHtml(resolveImageSrc(product.image_url))}" alt="${escapeHtml(product.product_name)}" class="detail-img">`
      : `<div class="detail-img" style="display:grid;place-items:center;color:var(--ink-muted);font-size:0.85rem;">No image uploaded</div>`;

    const nutri = product.nutritional_info || {};
    const storeOptions = db.data.stores
      .map((s) => `<option value="${s.store_id}">${escapeHtml(s.store_name)} (${escapeHtml(s.location)})</option>`)
      .join('');

    els.productModalBody.innerHTML = `
      <div class="detail-hero">
        ${imgHtml}
        <div class="form-stack" style="gap: 8px;">
          <div class="chip-row">
            <span class="pill pill-neutral">${escapeHtml(product.category_name)}</span>
            <span class="pill pill-neutral">${escapeHtml(product.product_size)}</span>
            ${product.weight_value ? `<span class="pill pill-neutral">${escapeHtml(product.weight_value)} ${escapeHtml(product.weight_unit || '')}</span>` : ''}
          </div>
          <p class="card-copy">${escapeHtml(product.description || 'No description provided.')}</p>
          <p class="card-copy"><strong>Ingredients:</strong> ${escapeHtml(product.ingredients || 'Not specified')}</p>
          <div>
            <button type="button" class="btn btn-outline btn-sm" data-edit-product="${product.product_id}">Edit Product Details</button>
          </div>
        </div>
      </div>

      <div>
        <h3 class="panel-box-title" style="font-size:0.96rem;margin-bottom:8px;">Nutrition &amp; Verified Attributes</h3>
        <div class="kv-grid">
          <div class="kv-box">
            <span class="kv-label">Calories</span>
            <span class="kv-value">${nutri.calories !== undefined ? `${escapeHtml(nutri.calories)} kcal` : '—'}</span>
          </div>
          <div class="kv-box">
            <span class="kv-label">Protein</span>
            <span class="kv-value">${nutri.protein_g !== undefined ? `${escapeHtml(nutri.protein_g)} g` : '—'}</span>
          </div>
          <div class="kv-box">
            <span class="kv-label">Fat</span>
            <span class="kv-value">${nutri.fat_g !== undefined ? `${escapeHtml(nutri.fat_g)} g` : '—'}</span>
          </div>
          ${product.attributes.map((attr) => `
            <div class="kv-box">
              <span class="kv-label">${escapeHtml(attr.attribute_name)} (${escapeHtml(attr.verification_status)})</span>
              <span class="kv-value">${escapeHtml(attr.attribute_value)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <h3 class="panel-box-title" style="font-size:0.96rem;margin-bottom:8px;">Multi-Store Availability (${product.listings.length})</h3>
        ${product.listings.length ? `
          <div class="responsive-list">
            ${product.listings.map((l) => `
              <div class="list-row-card" style="grid-template-columns: 1.3fr 1fr auto;">
                <div><strong>${escapeHtml(l.store_name)}</strong> <span style="color:var(--ink-muted);font-size:0.84rem;">(${escapeHtml(l.location)})</span></div>
                <div><strong>${formatPKR(l.price)}</strong></div>
                <div><span class="pill ${l.availability_status === 'available' ? 'pill-ok' : 'pill-warn'}">${escapeHtml(l.availability_status)}</span></div>
              </div>
            `).join('')}
          </div>
        ` : `<p class="card-copy">Not listed in any store yet.</p>`}
      </div>

      <form id="modalQuickStoreForm" style="background:var(--bg-canvas);border:1px solid var(--border-light);border-radius:var(--radius-sm);padding:12px;">
        <div style="font-size:0.85rem;font-weight:700;margin-bottom:8px;">Link or Update Store Price (Same Master Product)</div>
        <div class="review-edit-row">
          <select name="store_id" class="select">${storeOptions}</select>
          <input type="number" name="price" class="input" min="1" step="0.01" placeholder="Price (PKR)" required>
          <button type="submit" class="btn btn-primary btn-sm">Save Price</button>
        </div>
      </form>
    `;

    const quickForm = document.getElementById('modalQuickStoreForm');
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(quickForm);
      try {
        db.upsertStoreProduct(formData.get('store_id'), product.product_id, formData.get('price'), 'available');
        refreshAll();
        openProductDetail(product.product_id);
        showToast('Store listing saved to existing master product.');
      } catch (err) {
        showToast(err.message, true);
      }
    });

    openModal('productModal');
  }

  function renderExtraction() {
    const runs = db.data.extraction_runs;
    const statusFilter = els.reviewStatusFilter.value;

    // Render recent runs
    els.runsList.innerHTML = runs.slice(0, 6).map((run) => {
      const product = db.data.products.find((p) => p.product_id === run.product_id);
      const prodName = product ? product.product_name : `Product #${run.product_id}`;
      const accText = run.overall_accuracy !== null && run.overall_accuracy !== undefined
        ? `${Number(run.overall_accuracy).toFixed(1)}% accuracy`
        : 'Completed';
      return `
        <div class="review-item" style="padding:11px 12px;">
          <div class="review-top">
            <span class="review-product">Run #${run.run_id} &bull; ${escapeHtml(prodName)}</span>
            <span class="pill pill-neutral">${escapeHtml(run.source_type)}</span>
          </div>
          <div class="review-meta">${escapeHtml(run.model_name)} &bull; ${escapeHtml(accText)} &bull; ${escapeHtml(run.started_at)}</div>
        </div>
      `;
    }).join('');

    // Render review queue
    const results = db.data.extraction_results.filter((res) => {
      if (statusFilter === 'all') return true;
      return res.review_status === statusFilter;
    });

    if (!results.length) {
      els.reviewList.innerHTML = '<div class="empty-state">No extraction results match this filter.</div>';
    } else {
      els.reviewList.innerHTML = results.map((res) => {
        const run = runs.find((r) => r.run_id === res.run_id);
        const product = run ? db.data.products.find((p) => p.product_id === run.product_id) : null;
        const attr = db.getAttribute(res.attribute_id);
        const confPct = Math.round(Number(res.confidence_score || 0) * 100);
        const isPending = res.review_status === 'pending';
        const pillClass = res.review_status === 'approved' ? 'pill-ok' : (res.review_status === 'rejected' ? 'pill-err' : 'pill-warn');

        return `
          <article class="review-item ${isPending ? 'is-pending' : ''}">
            <div class="review-top">
              <div>
                <div class="review-product">${escapeHtml(product ? product.product_name : 'Product')} &mdash; ${escapeHtml(attr ? attr.attribute_name : 'Attribute')}</div>
                <div class="review-meta">Run #${res.run_id} (${escapeHtml(run ? run.source_type : 'source')})</div>
              </div>
              <span class="pill ${pillClass}">${escapeHtml(res.review_status)}</span>
            </div>

            <div class="confidence-bar-wrap">
              <span>Confidence: <strong>${confPct}%</strong></span>
              <div class="confidence-track">
                <div class="confidence-fill ${confPct < 80 ? 'is-low' : ''}" style="width:${confPct}%"></div>
              </div>
            </div>

            ${isPending ? `
              <div class="review-edit-row">
                <input type="text" class="input" data-verify-input="${res.result_id}" value="${escapeHtml(res.extracted_value || '')}" aria-label="Verified value">
                <div class="review-actions">
                  <button type="button" class="btn btn-accent btn-sm" data-verify-action="approve" data-result-id="${res.result_id}">Approve</button>
                  <button type="button" class="btn btn-outline btn-sm" data-verify-action="reject" data-result-id="${res.result_id}">Reject</button>
                </div>
              </div>
            ` : `
              <div style="font-size:0.86rem;color:var(--ink-secondary);">
                Extracted: <strong>${escapeHtml(res.extracted_value)}</strong>
                ${res.verified_value ? ` &rarr; Verified: <strong>${escapeHtml(res.verified_value)}</strong>` : ''}
              </div>
            `}
          </article>
        `;
      }).join('');
    }

    // Render error tracking
    const errors = db.data.extraction_errors;
    if (!errors.length) {
      els.errorList.innerHTML = '<div class="empty-state">No extraction errors logged.</div>';
    } else {
      els.errorList.innerHTML = errors.map((err) => {
        const isResolved = Number(err.resolved) === 1;
        return `
          <div class="review-item">
            <div class="review-top">
              <div>
                <div class="review-product">${escapeHtml(err.error_type)} (Run #${err.run_id})</div>
                <div class="review-meta">${escapeHtml(err.error_timestamp)}</div>
              </div>
              <span class="pill ${isResolved ? 'pill-ok' : 'pill-err'}">${isResolved ? 'Resolved' : 'Open Issue'}</span>
            </div>
            <p class="card-copy">${escapeHtml(err.error_message)}</p>
            <div>
              <button type="button" class="btn btn-outline btn-sm" data-toggle-error="${err.error_id}">
                ${isResolved ? 'Reopen Issue' : 'Mark Resolved'}
              </button>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  function renderStores() {
    const stores = db.data.stores;
    const listings = db.data.store_products;

    els.storeSummaryGrid.innerHTML = stores.map((store) => {
      const storeRows = listings.filter((l) => l.store_id === store.store_id);
      const avg = storeRows.length
        ? storeRows.reduce((s, r) => s + Number(r.price), 0) / storeRows.length
        : 0;
      return `
        <article class="surface-card">
          <span class="case-tag is-solved">${escapeHtml(store.location)}</span>
          <h3 class="card-title">${escapeHtml(store.store_name)}</h3>
          <p class="card-copy">${storeRows.length} catalog products listed &bull; Avg price ${storeRows.length ? formatPKR(avg) : '—'}</p>
        </article>
      `;
    }).join('');

    const storeFilter = els.storeListingFilter.value;
    const rows = listings
      .filter((l) => !storeFilter || String(l.store_id) === storeFilter)
      .map((l) => {
        const store = db.getStore(l.store_id);
        const prod = db.data.products.find((p) => p.product_id === l.product_id);
        return {
          ...l,
          store_name: store ? store.store_name : 'Store',
          location: store ? store.location : '',
          product_name: prod ? prod.product_name : 'Product',
          brand_name: prod ? db.getBrandName(prod.brand_id) : '',
          size: prod ? prod.product_size : ''
        };
      });

    if (!rows.length) {
      els.storeListingsList.innerHTML = '<div class="empty-state">No listings for the selected store.</div>';
      return;
    }

    els.storeListingsList.innerHTML = rows.map((r) => `
      <div class="list-row-card">
        <div>
          <span class="row-label-mobile">Product</span>
          <strong>${escapeHtml(r.product_name)}</strong>
          <div style="font-size:0.8rem;color:var(--ink-muted);">${escapeHtml(r.brand_name)} &bull; ${escapeHtml(r.size)}</div>
        </div>
        <div>
          <span class="row-label-mobile">Store</span>
          <span>${escapeHtml(r.store_name)}</span>
          <div style="font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(r.location)}</div>
        </div>
        <div>
          <span class="row-label-mobile">Price</span>
          <strong>${formatPKR(r.price)}</strong>
        </div>
        <div>
          <span class="row-label-mobile">Availability</span>
          <span class="pill ${r.availability_status === 'available' ? 'pill-ok' : (r.availability_status === 'limited' ? 'pill-warn' : 'pill-err')}">${escapeHtml(r.availability_status.replace(/_/g, ' '))}</span>
        </div>
        <div>
          <button type="button" class="btn btn-outline btn-sm" data-open-product="${r.product_id}">Product</button>
        </div>
      </div>
    `).join('');
  }

  function refreshAll() {
    populateSelectOptions();
    renderMetrics();
    renderCatalog();
    renderExtraction();
    renderStores();
  }

  function openAddProductWithDuplicateSample() {
    setView('catalog');
    document.getElementById('editProductId').value = '';
    document.getElementById('addModalTitle').textContent = 'Add Catalog Product';
    document.getElementById('saveProductSubmitBtn').textContent = 'Save Product';
    document.getElementById('duplicateHelperRow').style.display = 'flex';
    document.getElementById('addOnlyFields').style.display = 'grid';
    els.addProductAlert.hidden = true;
    openModal('addProductModal');
    fillDuplicateExample();
  }

  function fillDuplicateExample() {
    document.getElementById('newProductName').value = 'Whole Milk';
    document.getElementById('newProductBrand').value = '2'; // Daily Choice
    document.getElementById('newBrandCustom').value = '';
    document.getElementById('newProductCategory').value = '3'; // Dairy
    document.getElementById('newProductSize').value = '1 litre';
    document.getElementById('newProductWeight').value = '1000';
    document.getElementById('newProductDesc').value = 'Full cream milk duplicate test';
    document.getElementById('newProductIngredients').value = 'Milk';
    document.getElementById('newCalories').value = '150';
    document.getElementById('newProtein').value = '8';
    document.getElementById('newFat').value = '8';
    document.getElementById('newProductImageUrl').value = 'images/whole_milk.jpg';
    updateImagePreview('images/whole_milk.jpg');
    els.addProductAlert.hidden = true;
  }

  function bindEvents() {
    // Navigation tabs
    els.navLinks.forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });

    document.querySelector('[data-nav="overview"]')?.addEventListener('click', (e) => {
      e.preventDefault();
      setView('overview');
    });

    document.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.jump));
    });

    els.mobileMenuBtn.addEventListener('click', () => {
      const open = els.mobileNav.classList.toggle('is-open');
      els.mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });

    els.resetDemoBtn.addEventListener('click', () => {
      db.reset();
      refreshAll();
      showToast('Demo catalog restored to original database seed.');
    });

    // Catalog filters
    [els.catalogSearch, els.filterCategory, els.filterBrand, els.filterDietary, els.filterStore].forEach((el) => {
      el.addEventListener('input', renderCatalog);
      el.addEventListener('change', renderCatalog);
    });

    els.clearFiltersBtn.addEventListener('click', () => {
      els.catalogSearch.value = '';
      els.filterCategory.value = '';
      els.filterBrand.value = '';
      els.filterDietary.value = '';
      els.filterStore.value = '';
      renderCatalog();
    });

    // Open product detail or edit modal (delegated)
    document.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-product]');
      if (editBtn) {
        closeModal('productModal');
        openEditProductModal(editBtn.dataset.editProduct);
        return;
      }

      const prodBtn = e.target.closest('[data-open-product]');
      if (prodBtn) {
        openProductDetail(prodBtn.dataset.openProduct);
        return;
      }

      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }

      if (e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target.id);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('productModal');
        closeModal('addProductModal');
      }
    });

    const imageUrlInput = document.getElementById('newProductImageUrl');
    const imageFileInput = document.getElementById('newProductImageFile');
    const clearImageBtn = document.getElementById('clearImageBtn');

    imageUrlInput.addEventListener('input', () => updateImagePreview(imageUrlInput.value));

    imageFileInput.addEventListener('change', async () => {
      const file = imageFileInput.files?.[0];
      if (!file) return;
      try {
        const compressed = await readAndCompressImage(file);
        imageUrlInput.value = compressed;
        updateImagePreview(compressed);
        showToast('Image loaded and ready to save.');
      } catch (err) {
        showToast(err.message, true);
      }
    });

    clearImageBtn.addEventListener('click', () => {
      imageUrlInput.value = '';
      imageFileInput.value = '';
      updateImagePreview('');
    });

    const openEditProductModal = (productId) => {
      const product = db.getEnrichedProducts().find((p) => p.product_id === Number(productId));
      if (!product) return;

      setView('catalog');
      els.addProductForm.reset();
      els.addProductAlert.hidden = true;

      document.getElementById('editProductId').value = String(product.product_id);
      document.getElementById('addModalTitle').textContent = `Edit Product — ${product.product_name}`;
      document.getElementById('saveProductSubmitBtn').textContent = 'Save Changes';
      document.getElementById('duplicateHelperRow').style.display = 'none';
      document.getElementById('addOnlyFields').style.display = 'none';

      document.getElementById('newProductName').value = product.product_name || '';
      document.getElementById('newProductBrand').value = String(product.brand_id || '');
      document.getElementById('newBrandCustom').value = '';
      document.getElementById('newProductCategory').value = String(product.category_id || '');
      document.getElementById('newProductSize').value = product.product_size || '';
      document.getElementById('newProductWeight').value = product.weight_value ?? '';
      document.getElementById('newProductUnit').value = product.weight_unit || 'g';
      document.getElementById('newProductDesc').value = product.description || '';
      document.getElementById('newProductIngredients').value = product.ingredients || '';
      document.getElementById('newCalories').value = product.nutritional_info?.calories ?? '';
      document.getElementById('newProtein').value = product.nutritional_info?.protein_g ?? '';
      document.getElementById('newFat').value = product.nutritional_info?.fat_g ?? '';
      imageUrlInput.value = product.image_url || '';
      updateImagePreview(product.image_url || '');

      openModal('addProductModal');
    };

    // Add product modal
    const openCleanAddModal = () => {
      setView('catalog');
      els.addProductForm.reset();
      document.getElementById('editProductId').value = '';
      document.getElementById('addModalTitle').textContent = 'Add Catalog Product';
      document.getElementById('saveProductSubmitBtn').textContent = 'Save Product';
      document.getElementById('duplicateHelperRow').style.display = 'flex';
      document.getElementById('addOnlyFields').style.display = 'grid';
      document.getElementById('newProductUnit').value = 'g';
      document.getElementById('newAutoExtract').checked = true;
      imageUrlInput.value = '';
      updateImagePreview('');
      els.addProductAlert.hidden = true;
      openModal('addProductModal');
    };

    els.openAddProductBtn.addEventListener('click', openCleanAddModal);
    els.quickAddFlowBtn.addEventListener('click', openCleanAddModal);

    els.quickDuplicateTestBtn.addEventListener('click', openAddProductWithDuplicateSample);
    els.fillDuplicateBtn.addEventListener('click', fillDuplicateExample);

    els.addProductForm.addEventListener('submit', (e) => {
      e.preventDefault();
      els.addProductAlert.hidden = true;

      const editId = document.getElementById('editProductId').value;
      const basePayload = {
        product_name: document.getElementById('newProductName').value,
        brand_id: document.getElementById('newProductBrand').value,
        new_brand_name: document.getElementById('newBrandCustom').value,
        category_id: document.getElementById('newProductCategory').value,
        product_size: document.getElementById('newProductSize').value,
        weight_value: document.getElementById('newProductWeight').value,
        weight_unit: document.getElementById('newProductUnit').value,
        description: document.getElementById('newProductDesc').value,
        ingredients: document.getElementById('newProductIngredients').value,
        calories: document.getElementById('newCalories').value,
        protein_g: document.getElementById('newProtein').value,
        fat_g: document.getElementById('newFat').value,
        image_url: imageUrlInput.value
      };

      try {
        if (editId) {
          const updated = db.updateProduct(editId, basePayload);
          closeModal('addProductModal');
          refreshAll();
          showToast(`Updated "${updated.product_name}" details.`);
          return;
        }

        const autoExtract = document.getElementById('newAutoExtract').checked;
        const { product, extractionSummary } = db.addProduct({
          ...basePayload,
          store_id: document.getElementById('newStoreSelect').value,
          price: document.getElementById('newStorePrice').value,
          autoExtract
        });
        closeModal('addProductModal');
        refreshAll();
        if (extractionSummary && extractionSummary.lowConfidenceCount > 0) {
          showToast(`Added "${product.product_name}". Auto-extraction flagged ${extractionSummary.lowConfidenceCount} uncertain attribute(s) for review.`, true);
        } else if (extractionSummary) {
          showToast(`Added "${product.product_name}" and verified extracted attributes.`);
        } else {
          showToast(`Added "${product.product_name}" to catalog.`);
        }
      } catch (err) {
        els.addProductAlert.textContent = err.message;
        els.addProductAlert.hidden = false;
      }
    });

    // Extraction & Review
    els.extractionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const outcome = db.runExtraction(
          els.extractProductSelect.value,
          els.extractSourceSelect.value,
          els.extractModelSelect.value
        );
        refreshAll();
        if (outcome.lowConfidenceCount > 0) {
          showToast(`Extraction completed with ${outcome.lowConfidenceCount} low-confidence item(s) flagged for review.`, true);
        } else {
          showToast('Extraction completed with high confidence.');
        }
      } catch (err) {
        showToast(err.message, true);
      }
    });

    els.reviewStatusFilter.addEventListener('change', renderExtraction);

    els.reviewList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-verify-action]');
      if (!btn) return;
      const resultId = btn.dataset.resultId;
      const action = btn.dataset.verifyAction;
      const input = els.reviewList.querySelector(`[data-verify-input="${resultId}"]`);
      const editedVal = input ? input.value : null;

      try {
        db.verifyExtractionResult(resultId, action, editedVal);
        refreshAll();
        showToast(action === 'reject' ? 'Extraction rejected.' : 'Attribute verified and saved to catalog.');
      } catch (err) {
        showToast(err.message, true);
      }
    });

    els.errorList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-toggle-error]');
      if (!btn) return;
      const updated = db.toggleErrorResolved(btn.dataset.toggleError);
      if (updated) {
        refreshAll();
        showToast(updated.resolved ? 'Error marked as resolved.' : 'Error reopened.');
      }
    });

    // Stores & Pricing
    els.storeListingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const res = db.upsertStoreProduct(
          els.listingStoreSelect.value,
          els.listingProductSelect.value,
          els.listingPriceInput.value,
          els.listingStatusSelect.value
        );
        els.listingPriceInput.value = '';
        refreshAll();
        showToast(res.updated ? 'Updated existing store price.' : 'Added new store listing.');
      } catch (err) {
        showToast(err.message, true);
      }
    });

    els.storeListingFilter.addEventListener('change', renderStores);
  }

  refreshAll();
  bindEvents();
})();
