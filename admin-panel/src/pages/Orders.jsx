
import { useMemo, useState } from 'react';

import {
  Search,
  Eye,
  X,
  Package,
  User,
  MapPin,
  CalendarDays,
  IndianRupee,
  Save,
  Loader,
} from 'lucide-react';

import {
  doc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '../firebase';

import './Orders.css';

const statusOptions = [
  'All',
  'Placed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

function formatDate(timestamp) {
  if (!timestamp) return 'N/A';

  const date = timestamp.toDate
    ? timestamp.toDate()
    : new Date(timestamp);

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatAmount(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

function getStatusClass(status) {
  return (status || 'unknown').toLowerCase();
}

function isDealerOrder(order) {
  return (
    order.role === 'Dealer' ||
    order.orderType === 'Dealer Bulk Order'
  );
}

function getNextStatuses(status) {
  switch (status) {
    case 'Placed':
      return ['Processing', 'Cancelled'];

    case 'Processing':
      return ['Shipped', 'Cancelled'];

    case 'Shipped':
      return ['Delivered'];

    default:
      return [];
  }
}

export default function Orders({ orders = [], loading = false }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [newStatus, setNewStatus] = useState('');
  const [updating, setUpdating] = useState(false);
  const [updateMessage, setUpdateMessage] = useState('');
  const [updateError, setUpdateError] = useState(false);

  const filteredOrders = useMemo(() => {
    return orders
      .filter((order) => {
        const matchesFilter =
          activeFilter === 'All' ||
          order.orderStatus === activeFilter;

        const search = searchTerm.toLowerCase();

        const matchesSearch =
          (order.id || '').toLowerCase().includes(search) ||
          (order.customerName || '').toLowerCase().includes(search) ||
          (order.businessName || '').toLowerCase().includes(search) ||
          (order.phone || '').toLowerCase().includes(search);

        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => {
        const dateA = a.createdAt?.toDate
          ? a.createdAt.toDate().getTime()
          : 0;

        const dateB = b.createdAt?.toDate
          ? b.createdAt.toDate().getTime()
          : 0;

        return dateB - dateA;
      });
  }, [orders, activeFilter, searchTerm]);

  function openOrder(order) {
    setSelectedOrder(order);
    setNewStatus('');
    setUpdateMessage('');
    setUpdateError(false);
  }

  async function handleStatusUpdate() {
    if (!selectedOrder || !newStatus || updating) return;

    const allowedStatuses = getNextStatuses(
      selectedOrder.orderStatus
    );

    if (!allowedStatuses.includes(newStatus)) {
      setUpdateMessage('Invalid status change.');
      setUpdateError(true);
      return;
    }

    try {
      setUpdating(true);
      setUpdateMessage('');
      setUpdateError(false);

      await updateDoc(
        doc(db, 'orders', selectedOrder.id),
        {
          orderStatus: newStatus,
          statusUpdatedAt: serverTimestamp(),
        }
      );

      setSelectedOrder((previousOrder) => ({
        ...previousOrder,
        orderStatus: newStatus,
      }));

      setNewStatus('');
      setUpdateMessage('Order status updated successfully!');

    } catch (error) {
      console.error('Order status update error:', error);

      setUpdateMessage(
        'Unable to update status. Please check your admin access and try again.'
      );

      setUpdateError(true);

    } finally {
      setUpdating(false);
    }
  }

  const dealerOrderCount = orders.filter(isDealerOrder).length;

  return (
    <div className="orders-page">

      {/* Page Heading */}
      <div className="orders-page-heading">
        <div>
          <h2>Orders Management</h2>
          <p>View and manage customer and dealer orders.</p>
        </div>

        <div className="orders-total">
          <Package size={18} />
          <span>{orders.length} Total Orders</span>
        </div>
      </div>

      {/* Order Summary */}
      <div className="orders-controls">
        <div className="orders-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search order ID, customer, business or phone..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </div>

      <div className="orders-filter-list">
        {statusOptions.map((status) => (
          <button
            key={status}
            className={`orders-filter-button ${
              activeFilter === status ? 'active' : ''
            }`}
            onClick={() => setActiveFilter(status)}
          >
            {status}

            {status === 'All' && (
              <span>{orders.length}</span>
            )}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="orders-list-card">

        <div className="orders-list-heading">
          <div>
            <h3>All Orders</h3>
            <p>
              Showing {filteredOrders.length} of {orders.length} orders
              {' '}({dealerOrderCount} dealer orders)
            </p>
          </div>
        </div>

        {loading ? (
          <div className="orders-message">
            Loading orders...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="orders-message">
            <Package size={35} />
            <h3>No orders found</h3>
            <p>Try changing your search or status filter.</p>
          </div>
        ) : (
          <div className="orders-table-wrapper">
            <table className="management-orders-table">

              <thead>
                <tr>
                  <th>ORDER ID</th>
                  <th>ORDER TYPE</th>
                  <th>CUSTOMER / DEALER</th>
                  <th>DATE</th>
                  <th>AMOUNT</th>
                  <th>PAYMENT</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => {
                  const dealer = isDealerOrder(order);

                  return (
                    <tr key={order.id}>

                      <td>
                        <span className="management-order-id">
                          #{order.id.slice(0, 8)}
                        </span>
                      </td>

                      <td>
                        <span className="management-payment">
                          {dealer ? 'Dealer' : 'Customer'}
                        </span>
                      </td>

                      <td>
                        <div className="management-customer">
                          <div className="management-customer-avatar">
                            {(dealer
                              ? order.businessName || order.customerName
                              : order.customerName || 'C'
                            )
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div>
                            <strong>
                              {dealer
                                ? order.businessName || order.customerName || 'Dealer'
                                : order.customerName || 'Customer'}
                            </strong>

                            <small>
                              {order.phone || 'No phone'}
                            </small>
                          </div>
                        </div>
                      </td>

                      <td>{formatDate(order.createdAt)}</td>

                      <td className="management-amount">
                        {formatAmount(order.totalAmount)}
                      </td>

                      <td>
                        <span className="management-payment">
                          {order.paymentStatus || 'Pending'}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`management-status ${getStatusClass(
                            order.orderStatus
                          )}`}
                        >
                          {order.orderStatus || 'Unknown'}
                        </span>
                      </td>

                      <td>
                        <button
                          className="view-order-button"
                          onClick={() => openOrder(order)}
                        >
                          <Eye size={17} />
                          View
                        </button>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="order-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="order-details-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="order-modal-header">
              <div>
                <h2>Order Details</h2>
                <p>#{selectedOrder.id}</p>
              </div>

              <button
                className="close-order-modal"
                onClick={() => setSelectedOrder(null)}
              >
                <X size={21} />
              </button>
            </div>

            <div className="order-modal-body">

              {/* Order Summary */}
              <div className="order-detail-grid">

                <div className="order-detail-box">
                  <CalendarDays size={19} />
                  <div>
                    <small>Order Date</small>
                    <strong>
                      {formatDate(selectedOrder.createdAt)}
                    </strong>
                  </div>
                </div>

                <div className="order-detail-box">
                  <IndianRupee size={19} />
                  <div>
                    <small>Total Amount</small>
                    <strong>
                      {formatAmount(selectedOrder.totalAmount)}
                    </strong>
                  </div>
                </div>

              </div>

              {/* Customer / Dealer Information */}
              <section className="order-detail-section">
                <h3>
                  <User size={18} />
                  {isDealerOrder(selectedOrder)
                    ? 'Dealer Information'
                    : 'Customer Information'}
                </h3>

                {isDealerOrder(selectedOrder) && (
                  <p>
                    <strong>Business Name:</strong>{' '}
                    {selectedOrder.businessName || 'N/A'}
                  </p>
                )}

                <p>
                  <strong>Name:</strong>{' '}
                  {selectedOrder.customerName || 'N/A'}
                </p>

                <p>
                  <strong>Phone:</strong>{' '}
                  {selectedOrder.phone || 'N/A'}
                </p>

                <p>
                  <strong>Order Type:</strong>{' '}
                  {isDealerOrder(selectedOrder)
                    ? 'Dealer Bulk Order'
                    : 'Customer Order'}
                </p>
              </section>

              {/* Address */}
              <section className="order-detail-section">
                <h3>
                  <MapPin size={18} />
                  Delivery Address
                </h3>

                <p>
                  {selectedOrder.deliveryAddress?.address || 'N/A'}
                </p>

                <p>
                  {[
                    selectedOrder.deliveryAddress?.city,
                    selectedOrder.deliveryAddress?.state,
                    selectedOrder.deliveryAddress?.pincode,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </p>

                <p>
                  {selectedOrder.deliveryAddress?.country || 'India'}
                </p>
              </section>

              {/* Products */}
              <section className="order-detail-section">
                <h3>
                  <Package size={18} />
                  Ordered Products
                </h3>

                <div className="order-products-list">
                  {(selectedOrder.items || []).map((item, index) => (
                    <div
                      className="order-product-row"
                      key={`${item.productId || item.productName}-${index}`}
                    >
                      <div>
                        <strong>
                          {item.productName || 'Product'}
                        </strong>
                        <small>
                          Quantity: {item.quantity || 1}
                        </small>
                      </div>

                      <strong>
                        {formatAmount(
                          item.itemTotal ??
                          Number(item.price || 0) *
                          Number(item.quantity || 1)
                        )}
                      </strong>
                    </div>
                  ))}
                </div>
              </section>

              {/* Payment Summary */}
              <section className="order-detail-section order-summary">

                <p>
                  <span>Subtotal</span>
                  <strong>
                    {formatAmount(selectedOrder.subtotal)}
                  </strong>
                </p>

                <p>
                  <span>Delivery Charge</span>
                  <strong>
                    {formatAmount(selectedOrder.deliveryCharge)}
                  </strong>
                </p>

                <p className="order-final-total">
                  <span>Total</span>
                  <strong>
                    {formatAmount(selectedOrder.totalAmount)}
                  </strong>
                </p>

                <p>
                  <span>Payment Method</span>
                  <strong>
                    {selectedOrder.paymentMethod || 'N/A'}
                  </strong>
                </p>

                <p>
                  <span>Payment Status</span>
                  <strong>
                    {selectedOrder.paymentStatus || 'Pending'}
                  </strong>
                </p>

              </section>

              {/* Order Status Management */}
              <section className="order-status-layout">

                <div className="order-status-title">
                  <h3>Update Order Status</h3>
                  <p>
                    Manage the progress of this order.
                  </p>
                </div>

                <div className="order-status-current">
                  <span>CURRENT ORDER STATUS</span>

                  <strong
                    className={`management-status ${getStatusClass(
                      selectedOrder.orderStatus
                    )}`}
                  >
                    {selectedOrder.orderStatus || 'Unknown'}
                  </strong>
                </div>

                {getNextStatuses(selectedOrder.orderStatus).length > 0 ? (
                  <div className="order-status-selection">

                    <label htmlFor="order-status-select">
                      SELECT NEXT STATUS
                    </label>

                    <select
                      id="order-status-select"
                      value={newStatus}
                      onChange={(event) => {
                        setNewStatus(event.target.value);
                        setUpdateMessage('');
                      }}
                      disabled={updating}
                    >
                      <option value="">
                        Choose next status
                      </option>

                      {getNextStatuses(selectedOrder.orderStatus).map(
                        (status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        )
                      )}
                    </select>

                    <button
                      className="order-status-save"
                      onClick={handleStatusUpdate}
                      disabled={!newStatus || updating}
                    >
                      {updating ? (
                        <>
                          <Loader
                            size={17}
                            className="status-loader"
                          />
                          Updating...
                        </>
                      ) : (
                        <>
                          <Save size={17} />
                          Update Order Status
                        </>
                      )}
                    </button>

                  </div>
                ) : (
                  <p className="status-final-message">
                    This order has reached its final status.
                  </p>
                )}

                {updateMessage && (
                  <div
                    className={`order-status-feedback ${
                      updateError ? 'error' : 'success'
                    }`}
                  >
                    {updateMessage}
                  </div>
                )}

              </section>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
