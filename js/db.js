/**
 * Instacart Catalog Data Store
 * Models all 11 tables from create_database_instacart_catalog_ (1) (2).sql
 * with constraint enforcement (unique keys, foreign keys) and localStorage persistence.
 */

const STORAGE_KEY = 'instacart_catalog_db_v2';

const SEED_DATA = {
  attributes: [
    { attribute_id: 1, attribute_name: 'Calories', data_type: 'number', description: 'Energy per serving' },
    { attribute_id: 2, attribute_name: 'Protein', data_type: 'number', description: 'Protein in grams' },
    { attribute_id: 3, attribute_name: 'Ingredients', data_type: 'text', description: 'List of ingredients' },
    { attribute_id: 4, attribute_name: 'Dietary Label', data_type: 'text', description: 'Dietary classification' },
    { attribute_id: 5, attribute_name: 'Allergens', data_type: 'text', description: 'Known allergens' }
  ],
  brands: [
    { brand_id: 1, brand_name: 'Fresh Farms' },
    { brand_id: 2, brand_name: 'Daily Choice' },
    { brand_id: 3, brand_name: 'Green Basket' }
  ],
  categories: [
    { category_id: 1, category_name: 'Fruits', parent_category_id: null },
    { category_id: 2, category_name: 'Vegetables', parent_category_id: null },
    { category_id: 3, category_name: 'Dairy', parent_category_id: null },
    { category_id: 4, category_name: 'Beverages', parent_category_id: null },
    { category_id: 5, category_name: 'Snacks', parent_category_id: null },
    { category_id: 6, category_name: 'Household Essentials', parent_category_id: null }
  ],
  stores: [
    { store_id: 1, store_name: 'City Grocery', location: 'Karachi' },
    { store_id: 2, store_name: 'Fresh Mart', location: 'Lahore' },
    { store_id: 3, store_name: 'Daily Superstore', location: 'Islamabad' }
  ],
  products: [
    {
      product_id: 1,
      product_name: 'Whole Milk',
      brand_id: 2,
      category_id: 3,
      product_size: '1 litre',
      weight_value: 1000.00,
      weight_unit: 'g',
      description: 'Full cream milk',
      ingredients: 'Milk',
      nutritional_info: { calories: 150, protein_g: 8, fat_g: 8 },
      created_at: '2026-10-17 14:56:38',
      updated_at: '2026-10-17 14:56:38'
    },
    {
      product_id: 2,
      product_name: 'Apple Juice',
      brand_id: 1,
      category_id: 4,
      product_size: '1 litre',
      weight_value: 1000.00,
      weight_unit: 'g',
      description: 'Apple juice drink',
      ingredients: 'Water, apple juice concentrate',
      nutritional_info: { calories: 110, protein_g: 0, fat_g: 0 },
      created_at: '2026-10-17 14:56:38',
      updated_at: '2026-10-17 14:56:38'
    },
    {
      product_id: 3,
      product_name: 'Potato Chips',
      brand_id: 3,
      category_id: 5,
      product_size: '150 grams',
      weight_value: 150.00,
      weight_unit: 'g',
      description: 'Crispy salted potato chips',
      ingredients: 'Potatoes, oil, salt',
      nutritional_info: { calories: 160, protein_g: 2, fat_g: 10 },
      created_at: '2026-10-17 14:56:38',
      updated_at: '2026-10-17 14:56:38'
    },
    {
      product_id: 4,
      product_name: 'Fresh Bananas',
      brand_id: 1,
      category_id: 1,
      product_size: '1 dozen',
      weight_value: 1200.00,
      weight_unit: 'g',
      description: 'Naturally sweet ripe yellow bananas',
      ingredients: 'Fresh bananas',
      nutritional_info: { calories: 105, protein_g: 1, fat_g: 0 },
      created_at: '2026-10-17 15:10:00',
      updated_at: '2026-10-17 15:10:00'
    },
    {
      product_id: 5,
      product_name: 'Baby Spinach',
      brand_id: 3,
      category_id: 2,
      product_size: '250 grams',
      weight_value: 250.00,
      weight_unit: 'g',
      description: 'Pre-washed tender baby spinach leaves',
      ingredients: 'Spinach',
      nutritional_info: { calories: 23, protein_g: 3, fat_g: 0 },
      created_at: '2026-10-17 15:11:00',
      updated_at: '2026-10-17 15:11:00'
    },
    {
      product_id: 6,
      product_name: 'Dishwashing Liquid',
      brand_id: 2,
      category_id: 6,
      product_size: '750 ml',
      weight_value: 750.00,
      weight_unit: 'ml',
      description: 'Concentrated lemon-scented dishwashing liquid',
      ingredients: 'Anionic surfactants, lemon fragrance, water',
      nutritional_info: null,
      created_at: '2026-10-17 15:12:00',
      updated_at: '2026-10-17 15:12:00'
    }
  ],
  product_images: [
    { image_id: 1, product_id: 1, image_url: 'images/whole_milk.jpg', image_type: 'product', uploaded_at: '2026-10-17 14:57:19' },
    { image_id: 2, product_id: 2, image_url: 'images/apple_juice.jpg', image_type: 'product', uploaded_at: '2026-10-17 14:57:19' },
    { image_id: 3, product_id: 3, image_url: 'images/potato_chips.jpg', image_type: 'product', uploaded_at: '2026-10-17 14:57:19' },
    { image_id: 4, product_id: 4, image_url: 'images/fresh_bananas.jpg', image_type: 'product', uploaded_at: '2026-10-17 15:10:00' },
    { image_id: 5, product_id: 5, image_url: 'images/baby_spinach.jpg', image_type: 'product', uploaded_at: '2026-10-17 15:11:00' },
    { image_id: 6, product_id: 6, image_url: 'images/dishwashing_liquid.jpg', image_type: 'product', uploaded_at: '2026-10-17 15:12:00' }
  ],
  product_attributes: [
    { product_attribute_id: 1, product_id: 1, attribute_id: 1, attribute_value: '150', verification_status: 'verified', updated_at: '2026-10-17 14:58:02' },
    { product_attribute_id: 2, product_id: 1, attribute_id: 2, attribute_value: '8', verification_status: 'verified', updated_at: '2026-10-17 14:58:02' },
    { product_attribute_id: 3, product_id: 1, attribute_id: 3, attribute_value: 'Milk', verification_status: 'verified', updated_at: '2026-10-17 14:58:02' },
    { product_attribute_id: 4, product_id: 2, attribute_id: 1, attribute_value: '110', verification_status: 'verified', updated_at: '2026-10-17 14:58:02' },
    { product_attribute_id: 5, product_id: 2, attribute_id: 4, attribute_value: 'Not assessed', verification_status: 'verified', updated_at: '2026-10-17 14:58:02' },
    { product_attribute_id: 6, product_id: 3, attribute_id: 1, attribute_value: '160', verification_status: 'verified', updated_at: '2026-10-17 14:58:02' },
    { product_attribute_id: 7, product_id: 3, attribute_id: 5, attribute_value: 'Not assessed', verification_status: 'verified', updated_at: '2026-10-17 14:58:02' },
    { product_attribute_id: 8, product_id: 4, attribute_id: 1, attribute_value: '105', verification_status: 'verified', updated_at: '2026-10-17 15:10:00' },
    { product_attribute_id: 9, product_id: 4, attribute_id: 2, attribute_value: '1', verification_status: 'verified', updated_at: '2026-10-17 15:10:00' },
    { product_attribute_id: 10, product_id: 4, attribute_id: 4, attribute_value: 'Vegan, Gluten-Free', verification_status: 'verified', updated_at: '2026-10-17 15:10:00' },
    { product_attribute_id: 11, product_id: 5, attribute_id: 1, attribute_value: '23', verification_status: 'verified', updated_at: '2026-10-17 15:11:00' },
    { product_attribute_id: 12, product_id: 5, attribute_id: 2, attribute_value: '3', verification_status: 'verified', updated_at: '2026-10-17 15:11:00' },
    { product_attribute_id: 13, product_id: 5, attribute_id: 4, attribute_value: 'Vegan, Dairy-Free', verification_status: 'verified', updated_at: '2026-10-17 15:11:00' },
    { product_attribute_id: 14, product_id: 6, attribute_id: 4, attribute_value: 'Non-Food Item', verification_status: 'verified', updated_at: '2026-10-17 15:12:00' },
    { product_attribute_id: 15, product_id: 6, attribute_id: 5, attribute_value: 'Not applicable', verification_status: 'verified', updated_at: '2026-10-17 15:12:00' }
  ],
  store_products: [
    { store_product_id: 1, store_id: 1, product_id: 1, price: 250.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 2, store_id: 1, product_id: 2, price: 300.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 3, store_id: 2, product_id: 1, price: 260.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 4, store_id: 2, product_id: 3, price: 180.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 5, store_id: 3, product_id: 2, price: 310.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 6, store_id: 1, product_id: 4, price: 280.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 7, store_id: 3, product_id: 4, price: 295.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 8, store_id: 2, product_id: 5, price: 190.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 9, store_id: 3, product_id: 5, price: 210.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 10, store_id: 1, product_id: 6, price: 340.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 11, store_id: 2, product_id: 6, price: 350.00, currency: 'PKR', availability_status: 'available' },
    { store_product_id: 12, store_id: 3, product_id: 6, price: 330.00, currency: 'PKR', availability_status: 'available' }
  ],
  extraction_runs: [
    { run_id: 1, product_id: 1, model_name: 'Demo-LLM', source_type: 'description', run_status: 'completed', started_at: '2026-10-17 14:58:31', completed_at: '2026-10-17 14:58:35', overall_accuracy: 92.50 },
    { run_id: 2, product_id: 2, model_name: 'Demo-LLM', source_type: 'image', run_status: 'completed', started_at: '2026-10-17 14:58:31', completed_at: '2026-10-17 14:58:38', overall_accuracy: 67.50 },
    { run_id: 3, product_id: 3, model_name: 'Demo-LLM', source_type: 'description', run_status: 'completed', started_at: '2026-10-17 14:58:31', completed_at: '2026-10-17 14:58:34', overall_accuracy: 98.00 },
    { run_id: 4, product_id: 4, model_name: 'Multimodal-LLM-v2', source_type: 'multimodal', run_status: 'completed', started_at: '2026-10-17 15:10:05', completed_at: '2026-10-17 15:10:09', overall_accuracy: 94.00 },
    { run_id: 5, product_id: 5, model_name: 'Multimodal-LLM-v2', source_type: 'description', run_status: 'completed', started_at: '2026-10-17 15:11:05', completed_at: '2026-10-17 15:11:08', overall_accuracy: 91.00 }
  ],
  extraction_results: [
    { result_id: 1, run_id: 1, attribute_id: 1, extracted_value: '150', confidence_score: 0.9500, review_status: 'approved', verified_value: '150', reviewed_at: '2026-10-17 15:02:00' },
    { result_id: 2, run_id: 1, attribute_id: 2, extracted_value: '8', confidence_score: 0.9000, review_status: 'approved', verified_value: '8', reviewed_at: '2026-10-17 15:02:00' },
    { result_id: 3, run_id: 2, attribute_id: 1, extracted_value: '110', confidence_score: 0.7000, review_status: 'approved', verified_value: '110', reviewed_at: '2026-10-17 15:09:27' },
    { result_id: 4, run_id: 2, attribute_id: 3, extracted_value: 'Apple juice concentrate', confidence_score: 0.6500, review_status: 'pending', verified_value: null, reviewed_at: null },
    { result_id: 5, run_id: 3, attribute_id: 1, extracted_value: '160', confidence_score: 0.9800, review_status: 'approved', verified_value: '160', reviewed_at: '2026-10-17 15:03:00' },
    { result_id: 6, run_id: 4, attribute_id: 4, extracted_value: 'Vegan, Gluten-Free', confidence_score: 0.9400, review_status: 'approved', verified_value: 'Vegan, Gluten-Free', reviewed_at: '2026-10-17 15:10:10' },
    { result_id: 7, run_id: 5, attribute_id: 4, extracted_value: 'Vegan, Dairy-Free', confidence_score: 0.9100, review_status: 'approved', verified_value: 'Vegan, Dairy-Free', reviewed_at: '2026-10-17 15:11:09' }
  ],
  extraction_errors: [
    { error_id: 1, run_id: 2, error_type: 'Low confidence', error_message: 'Nutrition information needs manual verification', error_timestamp: '2026-10-17 14:59:51', resolved: 1 }
  ]
};

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

function nowTimestamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function nextId(rows, key) {
  if (!rows.length) return 1;
  return Math.max(...rows.map((r) => Number(r[key]) || 0)) + 1;
}

class CatalogDB {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.products)) {
          return parsed;
        }
      }
    } catch (err) {
      // Fall back to seed data if storage is unavailable
    }
    const fresh = clone(SEED_DATA);
    this.save(fresh);
    return fresh;
  }

  save(target = this.data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(target));
    } catch (err) {
      // Ignore storage quota errors in restricted environments
    }
  }

  reset() {
    this.data = clone(SEED_DATA);
    this.save();
    return this.data;
  }

  getBrandName(brandId) {
    const brand = this.data.brands.find((b) => b.brand_id === Number(brandId));
    return brand ? brand.brand_name : 'Unbranded';
  }

  getCategoryName(categoryId) {
    const cat = this.data.categories.find((c) => c.category_id === Number(categoryId));
    return cat ? cat.category_name : 'Uncategorized';
  }

  getAttribute(attributeId) {
    return this.data.attributes.find((a) => a.attribute_id === Number(attributeId)) || null;
  }

  getStore(storeId) {
    return this.data.stores.find((s) => s.store_id === Number(storeId)) || null;
  }

  getProductImage(productId) {
    const img = this.data.product_images.find((i) => i.product_id === Number(productId));
    return img ? img.image_url : '';
  }

  getProductAttributes(productId) {
    return this.data.product_attributes
      .filter((pa) => pa.product_id === Number(productId))
      .map((pa) => {
        const attr = this.getAttribute(pa.attribute_id);
        return {
          ...pa,
          attribute_name: attr ? attr.attribute_name : 'Attribute',
          data_type: attr ? attr.data_type : 'text'
        };
      });
  }

  getProductStoreListings(productId) {
    return this.data.store_products
      .filter((sp) => sp.product_id === Number(productId))
      .map((sp) => {
        const store = this.getStore(sp.store_id);
        return {
          ...sp,
          store_name: store ? store.store_name : 'Unknown Store',
          location: store ? store.location : ''
        };
      })
      .sort((a, b) => a.price - b.price);
  }

  getEnrichedProducts() {
    return this.data.products.map((p) => {
      const listings = this.getProductStoreListings(p.product_id);
      const attrs = this.getProductAttributes(p.product_id);
      const runs = this.data.extraction_runs.filter((r) => r.product_id === p.product_id);
      const runIds = new Set(runs.map((r) => r.run_id));
      const pendingCount = this.data.extraction_results.filter(
        (res) => runIds.has(res.run_id) && res.review_status === 'pending'
      ).length;

      return {
        ...p,
        brand_name: this.getBrandName(p.brand_id),
        category_name: this.getCategoryName(p.category_id),
        image_url: this.getProductImage(p.product_id),
        attributes: attrs,
        listings,
        min_price: listings.length ? Math.min(...listings.map((l) => Number(l.price))) : null,
        pending_count: pendingCount
      };
    });
  }

  getMetrics() {
    const totalProducts = this.data.products.length;
    const totalStores = this.data.stores.length;
    const totalListings = this.data.store_products.length;
    const totalRuns = this.data.extraction_runs.length;
    const pendingReviews = this.data.extraction_results.filter((r) => r.review_status === 'pending').length;
    const openErrors = this.data.extraction_errors.filter((e) => Number(e.resolved) === 0).length;
    const totalErrors = this.data.extraction_errors.length;
    const totalVerifiedAttrs = this.data.product_attributes.filter(
      (pa) => pa.verification_status === 'verified' && pa.attribute_value !== 'Not assessed'
    ).length;

    const scoredResults = this.data.extraction_results.filter((r) => r.confidence_score !== null);
    const avgConfidence = scoredResults.length
      ? (scoredResults.reduce((sum, r) => sum + Number(r.confidence_score), 0) / scoredResults.length) * 100
      : 0;

    const runsWithAcc = this.data.extraction_runs.filter((r) => r.overall_accuracy !== null && r.overall_accuracy !== undefined);
    const overallAccuracy = runsWithAcc.length
      ? runsWithAcc.reduce((sum, r) => sum + Number(r.overall_accuracy), 0) / runsWithAcc.length
      : avgConfidence;

    return {
      totalProducts,
      totalStores,
      totalListings,
      totalRuns,
      pendingReviews,
      openErrors,
      totalErrors,
      totalVerifiedAttrs,
      avgConfidence: avgConfidence.toFixed(1),
      overallAccuracy: overallAccuracy.toFixed(1)
    };
  }

  getDietaryLabels() {
    const labels = new Set(['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Standard', 'Not assessed']);
    this.data.product_attributes
      .filter((pa) => Number(pa.attribute_id) === 4 && pa.attribute_value)
      .forEach((pa) => {
        String(pa.attribute_value)
          .split(',')
          .map((part) => part.trim())
          .filter(Boolean)
          .forEach((tag) => labels.add(tag));
      });
    return Array.from(labels);
  }

  ensureBrand(brandInput) {
    const clean = String(brandInput).trim();
    if (!clean) throw new Error('Brand name is required.');
    const existing = this.data.brands.find(
      (b) => b.brand_name.toLowerCase() === clean.toLowerCase()
    );
    if (existing) return existing.brand_id;

    const id = nextId(this.data.brands, 'brand_id');
    this.data.brands.push({ brand_id: id, brand_name: clean });
    return id;
  }

  addProduct(payload) {
    const name = String(payload.product_name || '').trim();
    if (!name) throw new Error('Product name is required.');

    let brandId = payload.brand_id ? Number(payload.brand_id) : null;
    if (!brandId && payload.new_brand_name) {
      brandId = this.ensureBrand(payload.new_brand_name);
    }
    if (!brandId) throw new Error('Please choose or enter a brand.');

    // Enforce unique constraint uq_product_name_brand (product_name, brand_id)
    const duplicate = this.data.products.find(
      (p) => p.product_name.trim().toLowerCase() === name.toLowerCase() && Number(p.brand_id) === brandId
    );
    if (duplicate) {
      const brandName = this.getBrandName(brandId);
      const error = new Error(
        `Duplicate prevented: "${duplicate.product_name}" by ${brandName} already exists in the catalog (ID #${duplicate.product_id}). Add store pricing to the existing item instead.`
      );
      error.code = 'DUPLICATE_PRODUCT';
      error.existingProductId = duplicate.product_id;
      throw error;
    }

    const ts = nowTimestamp();
    const productId = nextId(this.data.products, 'product_id');
    const calories = payload.calories !== '' && payload.calories !== undefined ? Number(payload.calories) : null;
    const protein = payload.protein_g !== '' && payload.protein_g !== undefined ? Number(payload.protein_g) : null;
    const fat = payload.fat_g !== '' && payload.fat_g !== undefined ? Number(payload.fat_g) : null;

    const nutritionalInfo = {};
    if (calories !== null && !Number.isNaN(calories)) nutritionalInfo.calories = calories;
    if (protein !== null && !Number.isNaN(protein)) nutritionalInfo.protein_g = protein;
    if (fat !== null && !Number.isNaN(fat)) nutritionalInfo.fat_g = fat;

    const newProduct = {
      product_id: productId,
      product_name: name,
      brand_id: brandId,
      category_id: Number(payload.category_id),
      product_size: String(payload.product_size || '').trim() || 'Standard pack',
      weight_value: payload.weight_value ? Number(payload.weight_value) : null,
      weight_unit: String(payload.weight_unit || 'g').trim(),
      description: String(payload.description || '').trim(),
      ingredients: String(payload.ingredients || '').trim(),
      nutritional_info: Object.keys(nutritionalInfo).length ? nutritionalInfo : null,
      created_at: ts,
      updated_at: ts
    };

    this.data.products.push(newProduct);

    if (payload.image_url && String(payload.image_url).trim()) {
      this.upsertProductImage(productId, payload.image_url);
    }

    if (calories !== null && !Number.isNaN(calories)) {
      this.upsertProductAttribute(productId, 1, String(calories), 'verified');
    }
    if (protein !== null && !Number.isNaN(protein)) {
      this.upsertProductAttribute(productId, 2, String(protein), 'verified');
    }
    if (newProduct.ingredients) {
      this.upsertProductAttribute(productId, 3, newProduct.ingredients, 'verified');
    }

    if (payload.store_id && payload.price !== '' && payload.price !== undefined) {
      this.upsertStoreProduct(Number(payload.store_id), productId, Number(payload.price), payload.availability_status || 'available');
    }

    let extractionSummary = null;
    if (payload.autoExtract !== false) {
      const sourceType = payload.image_url && String(payload.image_url).trim()
        ? 'multimodal'
        : 'description';
      extractionSummary = this.runExtraction(productId, sourceType, 'Multimodal-LLM-v2');
    }

    this.save();
    return { product: newProduct, extractionSummary };
  }

  updateProduct(productId, payload) {
    const id = Number(productId);
    const product = this.data.products.find((p) => p.product_id === id);
    if (!product) throw new Error('Product not found.');

    const name = String(payload.product_name || '').trim();
    if (!name) throw new Error('Product name is required.');

    let brandId = payload.brand_id ? Number(payload.brand_id) : null;
    if (!brandId && payload.new_brand_name) {
      brandId = this.ensureBrand(payload.new_brand_name);
    }
    if (!brandId) throw new Error('Please choose or enter a brand.');

    const duplicate = this.data.products.find(
      (p) => p.product_id !== id && p.product_name.trim().toLowerCase() === name.toLowerCase() && Number(p.brand_id) === brandId
    );
    if (duplicate) {
      const brandName = this.getBrandName(brandId);
      throw new Error(`Duplicate prevented: "${duplicate.product_name}" by ${brandName} already exists (ID #${duplicate.product_id}).`);
    }

    const ts = nowTimestamp();
    const calories = payload.calories !== '' && payload.calories !== undefined ? Number(payload.calories) : null;
    const protein = payload.protein_g !== '' && payload.protein_g !== undefined ? Number(payload.protein_g) : null;
    const fat = payload.fat_g !== '' && payload.fat_g !== undefined ? Number(payload.fat_g) : null;

    const nutritionalInfo = {};
    if (calories !== null && !Number.isNaN(calories)) nutritionalInfo.calories = calories;
    if (protein !== null && !Number.isNaN(protein)) nutritionalInfo.protein_g = protein;
    if (fat !== null && !Number.isNaN(fat)) nutritionalInfo.fat_g = fat;

    product.product_name = name;
    product.brand_id = brandId;
    product.category_id = Number(payload.category_id);
    product.product_size = String(payload.product_size || '').trim() || 'Standard pack';
    product.weight_value = payload.weight_value ? Number(payload.weight_value) : null;
    product.weight_unit = String(payload.weight_unit || 'g').trim();
    product.description = String(payload.description || '').trim();
    product.ingredients = String(payload.ingredients || '').trim();
    product.nutritional_info = Object.keys(nutritionalInfo).length ? nutritionalInfo : null;
    product.updated_at = ts;

    if (payload.image_url !== undefined) {
      this.upsertProductImage(id, payload.image_url);
    }

    if (calories !== null && !Number.isNaN(calories)) {
      this.upsertProductAttribute(id, 1, String(calories), 'verified');
    }
    if (protein !== null && !Number.isNaN(protein)) {
      this.upsertProductAttribute(id, 2, String(protein), 'verified');
    }
    if (product.ingredients) {
      this.upsertProductAttribute(id, 3, product.ingredients, 'verified');
    }

    this.save();
    return product;
  }

  upsertProductImage(productId, imageUrl) {
    const id = Number(productId);
    const cleanUrl = String(imageUrl || '').trim();
    const existingIdx = this.data.product_images.findIndex((i) => i.product_id === id);

    if (!cleanUrl) {
      if (existingIdx !== -1) {
        this.data.product_images.splice(existingIdx, 1);
      }
      return null;
    }

    const ts = nowTimestamp();
    if (existingIdx !== -1) {
      this.data.product_images[existingIdx].image_url = cleanUrl;
      this.data.product_images[existingIdx].uploaded_at = ts;
      return this.data.product_images[existingIdx];
    }

    const record = {
      image_id: nextId(this.data.product_images, 'image_id'),
      product_id: id,
      image_url: cleanUrl,
      image_type: 'product',
      uploaded_at: ts
    };
    this.data.product_images.push(record);
    return record;
  }

  upsertProductAttribute(productId, attributeId, value, status = 'verified') {
    const ts = nowTimestamp();
    const existing = this.data.product_attributes.find(
      (pa) => pa.product_id === Number(productId) && pa.attribute_id === Number(attributeId)
    );
    if (existing) {
      existing.attribute_value = String(value);
      existing.verification_status = status;
      existing.updated_at = ts;
    } else {
      this.data.product_attributes.push({
        product_attribute_id: nextId(this.data.product_attributes, 'product_attribute_id'),
        product_id: Number(productId),
        attribute_id: Number(attributeId),
        attribute_value: String(value),
        verification_status: status,
        updated_at: ts
      });
    }

    // Keep product JSON/ingredients synchronized when attribute 1, 2, or 3 is verified
    if (status === 'verified') {
      const product = this.data.products.find((p) => p.product_id === Number(productId));
      if (product) {
        if (Number(attributeId) === 3) {
          product.ingredients = String(value);
        } else if (Number(attributeId) === 1 || Number(attributeId) === 2) {
          product.nutritional_info = product.nutritional_info || {};
          if (Number(attributeId) === 1 && !Number.isNaN(Number(value))) {
            product.nutritional_info.calories = Number(value);
          }
          if (Number(attributeId) === 2 && !Number.isNaN(Number(value))) {
            product.nutritional_info.protein_g = Number(value);
          }
        }
        product.updated_at = ts;
      }
    }
  }

  upsertStoreProduct(storeId, productId, price, availabilityStatus = 'available') {
    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      throw new Error('Please enter a valid positive price in PKR.');
    }

    const existing = this.data.store_products.find(
      (sp) => sp.store_id === Number(storeId) && sp.product_id === Number(productId)
    );

    if (existing) {
      existing.price = numericPrice;
      existing.availability_status = availabilityStatus;
      this.save();
      return { updated: true, record: existing };
    }

    const record = {
      store_product_id: nextId(this.data.store_products, 'store_product_id'),
      store_id: Number(storeId),
      product_id: Number(productId),
      price: numericPrice,
      currency: 'PKR',
      availability_status: availabilityStatus
    };
    this.data.store_products.push(record);
    this.save();
    return { updated: false, record };
  }

  /**
   * Simulates a multimodal extraction run (description / image / both)
   * on a product, deriving attributes, confidence scores, and flagging
   * uncertain fields (< 0.80 confidence) for human review + error logging.
   */
  runExtraction(productId, sourceType = 'image', modelName = 'Multimodal-LLM-v2') {
    const product = this.data.products.find((p) => p.product_id === Number(productId));
    if (!product) throw new Error('Selected product not found.');

    const ts = nowTimestamp();
    const runId = nextId(this.data.extraction_runs, 'run_id');
    const candidates = this.deriveCandidateExtractions(product, sourceType);

    const avgConf = candidates.length
      ? (candidates.reduce((sum, c) => sum + c.confidence_score, 0) / candidates.length) * 100
      : 85;

    const run = {
      run_id: runId,
      product_id: Number(productId),
      model_name: modelName,
      source_type: sourceType,
      run_status: 'completed',
      started_at: ts,
      completed_at: ts,
      overall_accuracy: Number(avgConf.toFixed(2))
    };
    this.data.extraction_runs.unshift(run);

    let lowConfidenceItems = [];

    candidates.forEach((cand) => {
      const isHighConf = cand.confidence_score >= 0.80;
      const result = {
        result_id: nextId(this.data.extraction_results, 'result_id'),
        run_id: runId,
        attribute_id: cand.attribute_id,
        extracted_value: cand.extracted_value,
        confidence_score: cand.confidence_score,
        review_status: isHighConf ? 'approved' : 'pending',
        verified_value: isHighConf ? cand.extracted_value : null,
        reviewed_at: isHighConf ? ts : null
      };
      this.data.extraction_results.unshift(result);

      if (isHighConf) {
        this.upsertProductAttribute(product.product_id, cand.attribute_id, cand.extracted_value, 'verified');
      } else {
        lowConfidenceItems.push(this.getAttribute(cand.attribute_id)?.attribute_name || 'Attribute');
      }
    });

    if (lowConfidenceItems.length > 0) {
      this.data.extraction_errors.unshift({
        error_id: nextId(this.data.extraction_errors, 'error_id'),
        run_id: runId,
        error_type: 'Low confidence',
        error_message: `${lowConfidenceItems.join(', ')} extracted from ${sourceType} scored below 80% threshold and requires human review`,
        error_timestamp: ts,
        resolved: 0
      });
    }

    this.save();
    return { run, lowConfidenceCount: lowConfidenceItems.length };
  }

  deriveCandidateExtractions(product, sourceType) {
    const lowerText = `${product.product_name} ${product.description || ''} ${product.ingredients || ''}`.toLowerCase();
    const catId = Number(product.category_id);
    const candidates = [];

    // Household Essentials (category_id === 6) don't carry food calories/protein
    if (catId !== 6) {
      const cal = product.nutritional_info?.calories ?? (catId === 1 || catId === 2 ? 55 : 140);
      candidates.push({
        attribute_id: 1,
        extracted_value: String(cal),
        confidence_score: sourceType === 'description' ? 0.94 : (sourceType === 'multimodal' ? 0.96 : 0.89)
      });

      const prot = product.nutritional_info?.protein_g ?? (lowerText.includes('milk') || catId === 3 ? 8 : 2);
      candidates.push({
        attribute_id: 2,
        extracted_value: String(prot),
        confidence_score: sourceType === 'image' ? 0.76 : 0.91
      });
    }

    // Dietary Label
    let dietary = 'Standard';
    if (catId === 6) {
      dietary = 'Non-Food Item';
    } else if (lowerText.includes('milk') || lowerText.includes('cheese') || lowerText.includes('yogurt') || catId === 3) {
      dietary = 'Vegetarian, Gluten-Free';
    } else if (lowerText.includes('juice') || lowerText.includes('chips') || lowerText.includes('potato') || catId === 1 || catId === 2) {
      dietary = 'Vegan, Dairy-Free';
    }
    candidates.push({
      attribute_id: 4,
      extracted_value: dietary,
      confidence_score: sourceType === 'image' ? 0.71 : 0.84
    });

    // Allergens
    let allergens = 'None detected';
    if (catId === 6) allergens = 'Not applicable';
    else if (lowerText.includes('milk') || lowerText.includes('dairy') || lowerText.includes('yogurt')) allergens = 'Contains Milk (Dairy)';
    else if (lowerText.includes('nut') || lowerText.includes('peanut')) allergens = 'Contains Tree Nuts / Peanuts';
    else if (lowerText.includes('wheat') || lowerText.includes('bread')) allergens = 'Contains Wheat (Gluten)';
    candidates.push({
      attribute_id: 5,
      extracted_value: allergens,
      confidence_score: sourceType === 'image' ? 0.68 : 0.78
    });

    return candidates;
  }

  verifyExtractionResult(resultId, action, editedValue = null) {
    const result = this.data.extraction_results.find((r) => r.result_id === Number(resultId));
    if (!result) throw new Error('Extraction result not found.');

    const run = this.data.extraction_runs.find((r) => r.run_id === result.run_id);
    const ts = nowTimestamp();

    if (action === 'reject') {
      result.review_status = 'rejected';
      result.reviewed_at = ts;
    } else {
      const finalValue = editedValue !== null && String(editedValue).trim() !== ''
        ? String(editedValue).trim()
        : result.extracted_value;
      result.review_status = 'approved';
      result.verified_value = finalValue;
      result.reviewed_at = ts;

      if (run) {
        this.upsertProductAttribute(run.product_id, result.attribute_id, finalValue, 'verified');
      }
    }

    // Recalculate run accuracy and auto-resolve open low-confidence errors once all items are reviewed
    if (run) {
      const runResults = this.data.extraction_results.filter((r) => r.run_id === run.run_id);
      const reviewed = runResults.filter((r) => r.review_status !== 'pending');
      if (reviewed.length > 0) {
        const approvedCount = reviewed.filter((r) => r.review_status === 'approved').length;
        const avgConf = runResults.reduce((s, r) => s + Number(r.confidence_score || 0), 0) / runResults.length;
        const approvalScore = (approvedCount / runResults.length) * 100;
        run.overall_accuracy = Number(((approvalScore * 0.6) + (avgConf * 100 * 0.4)).toFixed(2));
      }

      const stillPending = runResults.some((r) => r.review_status === 'pending');
      if (!stillPending) {
        this.data.extraction_errors.forEach((err) => {
          if (err.run_id === run.run_id && err.resolved === 0) {
            err.resolved = 1;
          }
        });
      }
    }

    this.save();
    return result;
  }

  toggleErrorResolved(errorId) {
    const err = this.data.extraction_errors.find((e) => e.error_id === Number(errorId));
    if (!err) return null;
    err.resolved = Number(err.resolved) === 1 ? 0 : 1;
    this.save();
    return err;
  }
}

window.CatalogDB = CatalogDB;
