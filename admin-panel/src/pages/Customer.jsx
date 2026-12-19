
import { useMemo, useState } from 'react';

import {
  Search,
  Users,
  Eye,
  X,
  ShoppingBag,
  IndianRupee,
  Phone,
  Mail,
  CalendarDays,
  MapPin,
} from 'lucide-react';

import './Customer.css';

export default function Customers({ customers = [], orders = [], loading = false }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // FORMAT CUSTOMER REGISTRATION DATE
  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return '—';

    return timestamp.toDate().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  // CUSTOMER INITIALS
  const getInitials = (name) => {
    if (!name) return 'C';

    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('');
  };

  // GET CUSTOMER ORDER INFORMATION
  const getCustomerOrders = (customerId) => {
    return orders.filter((order) => order.userId === customerId);
  };

  // FILTER CUSTOMERS
  const filteredCustomers = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return [...customers]
      .filter((customer) => {
        const name = customer.name || customer.fullName || '';
        const email = customer.email || '';
        const phone = customer.phone || customer.phoneNumber || '';

        return (
          name.toLowerCase().includes(search) ||
          email.toLowerCase().includes(search) ||
          phone.toLowerCase().includes(search)
        );
      })
      .sort((a, b) =>
        (a.name || a.fullName || '').localeCompare(
          b.name || b.fullName || ''
        )
      );
  }, [customers, searchTerm]);

  // CUSTOMER STATISTICS
  const totalCustomers = customers.length;

  const customersWithOrders = customers.filter((customer) =>
    orders.some((order) => order.userId === customer.id)
  ).length;

  const customersWithoutOrders = totalCustomers - customersWithOrders;

  // SELECTED CUSTOMER ORDER HISTORY
  const selectedCustomerOrders = selectedCustomer
    ? getCustomerOrders(selectedCustomer.id).sort((a, b) => {
        const dateA = a.createdAt?.toMillis?.() || 0;
        const dateB = b.createdAt?.toMillis?.() || 0;
        return dateB - dateA;
      })
    : [];

  return (
    <div className="customers-page">

      {/* CUSTOMER STATISTICS */}
      <section className="customers-stats">

        <div className="customer-stat-card">
          <div className="customer-stat-icon blue">
            <Users size={22} />
          </div>

          <div>
            <span>Total Customers</span>
            <h3>{loading ? '...' : totalCustomers}</h3>
          </div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-icon green">
            <ShoppingBag size={22} />
          </div>

          <div>
            <span>Customers with Orders</span>
            <h3>{loading ? '...' : customersWithOrders}</h3>
          </div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-icon orange">
            <Users size={22} />
          </div>

          <div>
            <span>Yet to Order</span>
            <h3>{loading ? '...' : customersWithoutOrders}</h3>
          </div>
        </div>

      </section>

      {/* CUSTOMER LIST */}
      <section className="customers-list-section">

        <div className="customers-list-header">

          <div>
            <h2>All Customers</h2>
            <p>View and manage your registered customers.</p>
          </div>

          <span className="customers-count">
            {loading ? 'Loading...' : `${filteredCustomers.length} customers`}
          </span>

        </div>

        {/* SEARCH */}
        <div className="customers-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        {/* TABLE */}
        {loading ? (

          <div className="customers-empty">
            <Users size={34} />
            <h3>Loading customers</h3>
            <p>Fetching registered customer information.</p>
          </div>

        ) : filteredCustomers.length === 0 ? (

          <div className="customers-empty">
            <Users size={36} />
            <h3>
              {searchTerm ? 'No matching customers' : 'No customers yet'}
            </h3>
            <p>
              {searchTerm
                ? 'Try searching with a different name, email or phone number.'
                : 'Registered customers will appear here.'}
            </p>
          </div>

        ) : (

          <div className="customers-table-container">

            <table className="customers-table">

              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>PHONE</th>
                  <th>REGISTERED</th>
                  <th>TOTAL ORDERS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>

                {filteredCustomers.map((customer) => {
                  const customerOrders = getCustomerOrders(customer.id);

                  return (
                    <tr key={customer.id}>

                      <td>
                        <div className="customer-cell">

                          <div className="customer-avatar">
                            {getInitials(
                              customer.name || customer.fullName
                            )}
                          </div>

                          <div className="customer-details">
                            <strong>
                              {customer.name ||
                                customer.fullName ||
                                'Customer'}
                            </strong>

                            <span>{customer.email || 'No email'}</span>
                          </div>

                        </div>
                      </td>

                      <td>
                        {customer.phone ||
                          customer.phoneNumber ||
                          '—'}
                      </td>

                      <td>
                        {formatDate(
                          customer.createdAt || customer.registeredAt
                        )}
                      </td>

                      <td>
                        <span className="customer-order-count">
                          {customerOrders.length}
                        </span>
                      </td>

                      <td>
                        <button
                          className="customer-view-button"
                          onClick={() => setSelectedCustomer(customer)}
                        >
                          <Eye size={16} />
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

        <div className="customers-list-footer">
          Showing {loading ? '—' : filteredCustomers.length} of{' '}
          {loading ? '—' : totalCustomers} customers
        </div>

      </section>

      {/* CUSTOMER DETAILS MODAL */}
      {selectedCustomer && (

        <div
          className="customer-modal-overlay"
          onClick={() => setSelectedCustomer(null)}
        >

          <div
            className="customer-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="customer-modal-header">

              <div>
                <h2>Customer Details</h2>
                <p>Customer profile and order history.</p>
              </div>

              <button
                className="customer-modal-close"
                onClick={() => setSelectedCustomer(null)}
                aria-label="Close customer details"
              >
                <X size={21} />
              </button>

            </div>

            {/* PROFILE */}
            <div className="customer-profile">

              <div className="customer-profile-avatar">
                {getInitials(
                  selectedCustomer.name || selectedCustomer.fullName
                )}
              </div>

              <div>
                <h3>
                  {selectedCustomer.name ||
                    selectedCustomer.fullName ||
                    'Customer'}
                </h3>

                <span>Registered Customer</span>
              </div>

            </div>

            {/* CONTACT INFORMATION */}
            <div className="customer-detail-section">

              <h3>Contact Information</h3>

              <div className="customer-detail-grid">

                <div className="customer-detail-item">
                  <Mail size={18} />
                  <div>
                    <span>Email Address</span>
                    <strong>
                      {selectedCustomer.email || 'Not available'}
                    </strong>
                  </div>
                </div>

                <div className="customer-detail-item">
                  <Phone size={18} />
                  <div>
                    <span>Phone Number</span>
                    <strong>
                      {selectedCustomer.phone ||
                        selectedCustomer.phoneNumber ||
                        'Not available'}
                    </strong>
                  </div>
                </div>

                <div className="customer-detail-item">
                  <CalendarDays size={18} />
                  <div>
                    <span>Registration Date</span>
                    <strong>
                      {formatDate(
                        selectedCustomer.createdAt ||
                          selectedCustomer.registeredAt
                      )}
                    </strong>
                  </div>
                </div>

              </div>

              {selectedCustomer.address && (
                <div className="customer-detail-item customer-address">
                  <MapPin size={18} />
                  <div>
                    <span>Address</span>
                    <strong>
                      {typeof selectedCustomer.address === 'string'
                        ? selectedCustomer.address
                        : [
                            selectedCustomer.address.address,
                            selectedCustomer.address.city,
                            selectedCustomer.address.state,
                            selectedCustomer.address.pincode,
                          ]
                            .filter(Boolean)
                            .join(', ') || 'Not available'}
                    </strong>
                  </div>
                </div>
              )}

            </div>

            {/* ORDER SUMMARY */}
            <div className="customer-detail-section">

              <h3>Order Summary</h3>

              <div className="customer-order-summary">

                <div>
                  <ShoppingBag size={19} />
                  <span>Total Orders</span>
                  <strong>{selectedCustomerOrders.length}</strong>
                </div>

                <div>
                  <IndianRupee size={19} />
                  <span>Total Order Value</span>
                  <strong>
                    ₹
                    {selectedCustomerOrders
                      .reduce(
                        (total, order) =>
                          total + Number(order.totalAmount || 0),
                        0
                      )
                      .toLocaleString('en-IN')}
                  </strong>
                </div>

              </div>

            </div>

            {/* ORDER HISTORY */}
            <div className="customer-detail-section">

              <h3>Order History</h3>

              {selectedCustomerOrders.length === 0 ? (

                <p className="customer-no-orders">
                  This customer has not placed any orders yet.
                </p>

              ) : (

                <div className="customer-history-list">

                  {selectedCustomerOrders.map((order) => (

                    <div className="customer-history-item" key={order.id}>

                      <div>
                        <strong>
                          #{order.id.slice(0, 8).toUpperCase()}
                        </strong>

                        <span>{formatDate(order.createdAt)}</span>
                      </div>

                      <div className="customer-history-right">
                        <strong>
                          ₹
                          {Number(order.totalAmount || 0).toLocaleString('en-IN')}
                        </strong>

                        <span className={`customer-history-status ${
                          (order.orderStatus || '').toLowerCase()
                        }`}>
                          {order.orderStatus || 'Unknown'}
                        </span>
                      </div>

                    </div>

                  ))}

                </div>

              )}

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
