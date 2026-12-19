
import { useEffect, useState } from 'react';

import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';

import {
  Plus,
  Search,
  Pencil,
  Package,
  X,
  Power,
} from 'lucide-react';

import { db } from '../firebase';
import './Products.css';

const initialForm = {
  name: '',
  category: 'Purifiers',
  price: '',
  dealerPrice: '',
  description: '',
  stock: '',
};

const categories = [
  'Purifiers',
  'Dispensers',
  'Pumps',
  'Filters',
  'Spares',
];

const getDealerPrice = (product) => {
  if (
    product.dealerPrice !== null &&
    product.dealerPrice !== undefined
  ) {
    return Number(product.dealerPrice);
  }

  return Math.round(Number(product.price || 0) * 0.6);
};

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchText, setSearchText] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'products'),
      (snapshot) => {
        const data = snapshot.docs.map((productDoc) => ({
          id: productDoc.id,
          ...productDoc.data(),
        }));

        const categoryOrder = [
          'Purifiers',
          'Dispensers',
          'Pumps',
          'Filters',
          'Spares',
        ];

        data.sort((a, b) => {
          const categoryDifference =
            categoryOrder.indexOf(a.category) -
            categoryOrder.indexOf(b.category);

          return categoryDifference !== 0
            ? categoryDifference
            : a.id.localeCompare(b.id);
        });

        setProducts(data);
        setLoading(false);
        setError('');
      },
      (firebaseError) => {
        console.error('Products loading error:', firebaseError);
        setError('Unable to load products. Check Firestore permissions.');
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const activeCount = products.filter(
    (product) => product.isActive !== false
  ).length;

  const filteredProducts = products.filter((product) => {
    const search = searchText.toLowerCase();

    return (
      product.name?.toLowerCase().includes(search) ||
      product.category?.toLowerCase().includes(search) ||
      product.id?.toLowerCase().includes(search)
    );
  });

  const openAddModal = () => {
    setEditingProduct(null);
    setForm(initialForm);
    setError('');
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);

    setForm({
      name: product.name || '',
      category: product.category || 'Purifiers',
      price: String(product.price ?? ''),
      dealerPrice: String(getDealerPrice(product)),
      description: product.description || '',
      stock: String(product.stock ?? ''),
    });

    setError('');
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingProduct(null);
    setForm(initialForm);
    setError('');
  };

  const handleSave = async (event) => {
    event.preventDefault();

    const price = Number(form.price);
    const stock = Number(form.stock);
    const dealerPrice =
      form.dealerPrice === ''
        ? null
        : Number(form.dealerPrice);

    if (
      !form.name.trim() ||
      !form.description.trim() ||
      form.price === '' ||
      form.stock === '' ||
      !Number.isFinite(price) ||
      !Number.isFinite(stock) ||
      price < 0 ||
      stock < 0 ||
      !Number.isInteger(stock) ||
      (
        form.dealerPrice !== '' &&
        (
          !Number.isFinite(dealerPrice) ||
          dealerPrice < 0
        )
      )
    ) {
      setError('Enter valid product details, prices and stock.');
      return;
    }

    setSaving(true);
    setError('');

    const productData = {
      name: form.name.trim(),
      category: form.category,
      price,
      dealerPrice,
      description: form.description.trim(),
      stock,
      updatedAt: serverTimestamp(),
    };

    try {
      if (editingProduct) {
        await updateDoc(
          doc(db, 'products', editingProduct.id),
          productData
        );
      } else {
        await addDoc(collection(db, 'products'), {
          ...productData,
          imageUrl: null,
          isActive: true,
          createdAt: serverTimestamp(),
        });
      }

      setShowModal(false);
      setEditingProduct(null);
      setForm(initialForm);
    } catch (saveError) {
      console.error('Product save error:', saveError);
      setError('Unable to save product. Check your admin permissions.');
    } finally {
      setSaving(false);
    }
  };

  const toggleProductStatus = async (product) => {
    const currentlyActive = product.isActive !== false;

    const confirmed = window.confirm(
      currentlyActive
        ? `Deactivate "${product.name}"? It will no longer appear in the mobile app.`
        : `Activate "${product.name}"? It will appear in the mobile app again.`
    );

    if (!confirmed) return;

    try {
      await updateDoc(doc(db, 'products', product.id), {
        isActive: !currentlyActive,
        updatedAt: serverTimestamp(),
      });
    } catch (statusError) {
      console.error('Product status error:', statusError);
      setError('Unable to update product status.');
    }
  };

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString('en-IN')}`;

  return (
    <div className="products-page">
      <div className="products-heading">
        <div>
          <h2>Product Catalogue</h2>
          <p>Manage your AQVERA products and inventory.</p>
        </div>

        <button className="add-product-button" onClick={openAddModal}>
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="product-summary-grid">
        <div className="product-summary-card">
          <div className="product-summary-icon">
            <Package size={22} />
          </div>
          <div>
            <span>Total Products</span>
            <strong>{loading ? '...' : products.length}</strong>
          </div>
        </div>

        <div className="product-summary-card">
          <div className="product-summary-icon active">
            <Power size={22} />
          </div>
          <div>
            <span>Active Products</span>
            <strong>{loading ? '...' : activeCount}</strong>
          </div>
        </div>

        <div className="product-summary-card">
          <div className="product-summary-icon inactive">
            <Package size={22} />
          </div>
          <div>
            <span>Inactive Products</span>
            <strong>
              {loading ? '...' : products.length - activeCount}
            </strong>
          </div>
        </div>
      </div>

      <div className="products-table-card">
        <div className="products-toolbar">
          <div>
            <h3>All Products</h3>
            <p>Products stored in your Firestore catalogue.</p>
          </div>

          <div className="products-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </div>
        </div>

        {error && <div className="products-error">{error}</div>}

        {loading ? (
          <div className="products-empty">Loading products...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="products-empty">No products found.</div>
        ) : (
          <div className="products-table-wrapper">
            <table className="products-table">
              <thead>
                <tr>
                  <th>PRODUCT</th>
                  <th>ID</th>
                  <th>CATEGORY</th>
                  <th>CUSTOMER PRICE</th>
                  <th>DEALER PRICE</th>
                  <th>STOCK</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => {
                  const active = product.isActive !== false;

                  return (
                    <tr key={product.id}>
                      <td>
                        <div className="product-name-cell">
                          <div className="product-table-icon">
                            <Package size={19} />
                          </div>
                          <strong>{product.name}</strong>
                        </div>
                      </td>

                      <td>{product.id}</td>
                      <td>{product.category}</td>

                      <td className="product-price-cell">
                        {formatPrice(product.price)}
                      </td>

                      <td className="product-price-cell">
                        {formatPrice(getDealerPrice(product))}
                      </td>

                      <td>{product.stock ?? 0}</td>

                      <td>
                        <span
                          className={`product-status ${
                            active ? 'active' : 'inactive'
                          }`}
                        >
                          {active ? 'Active' : 'Inactive'}
                        </span>
                      </td>

                      <td>
                        <div className="product-actions">
                          <button
                            className="product-edit-button"
                            title="Edit product"
                            onClick={() => openEditModal(product)}
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            className={`product-toggle-button ${
                              active ? 'deactivate' : 'activate'
                            }`}
                            title={active ? 'Deactivate' : 'Activate'}
                            onClick={() => toggleProductStatus(product)}
                          >
                            <Power size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="product-modal-overlay">
          <div className="product-modal">
            <div className="product-modal-header">
              <div>
                <h3>
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h3>
                <p>
                  {editingProduct
                    ? `Editing product ${editingProduct.id}`
                    : 'Enter the new product information.'}
                </p>
              </div>

              <button
                className="product-modal-close"
                onClick={closeModal}
                disabled={saving}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <label>Product Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                placeholder="Enter product name"
                required
              />

              <label>Category</label>
              <select
                value={form.category}
                onChange={(event) =>
                  setForm({ ...form, category: event.target.value })
                }
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <div className="product-form-row">
                <div>
                  <label>Customer Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={(event) =>
                      setForm({ ...form, price: event.target.value })
                    }
                    placeholder="Customer price"
                    required
                  />
                </div>

                <div>
                  <label>Dealer Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.dealerPrice}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        dealerPrice: event.target.value,
                      })
                    }
                    placeholder="Optional dealer price"
                  />
                </div>
              </div>

              <label>Stock Quantity</label>
              <input
                type="number"
                min="0"
                step="1"
                value={form.stock}
                onChange={(event) =>
                  setForm({ ...form, stock: event.target.value })
                }
                placeholder="Enter stock"
                required
              />

              <label>Description</label>
              <textarea
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
                placeholder="Enter product description"
                rows="3"
                required
              />

              {error && <div className="products-error">{error}</div>}

              <div className="product-modal-actions">
                <button
                  type="button"
                  className="product-cancel-button"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="product-save-button"
                  disabled={saving}
                >
                  {saving
                    ? 'Saving...'
                    : editingProduct
                    ? 'Save Changes'
                    : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
