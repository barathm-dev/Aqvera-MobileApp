
import { useEffect, useState } from 'react';

import {
  Droplets,
  LayoutDashboard,
  ShoppingBag,
  Users,
  IndianRupee,
  Clock,
  LogOut,
  ArrowUpRight,
  Search,
  Bell,
  Package,
  Wrench,
} from 'lucide-react';

import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

import './Dashboard.css';
import Orders from './Orders';
import Customers from './Customer';
import Dealers from './Dealers';
import Products from './Products';
import ServiceDesk from './ServiceDesk';

export default function Dashboard({ admin, onLogout }) {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activePage, setActivePage] = useState('dashboard');

  useEffect(() => {
    let ordersLoaded = false;
    let usersLoaded = false;

    const checkLoading = () => {
      if (ordersLoaded && usersLoaded) {
        setLoading(false);
      }
    };

    const unsubscribeOrders = onSnapshot(
      collection(db, 'orders'),
      (snapshot) => {
        const data = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));

        setOrders(data);
        ordersLoaded = true;
        setError('');
        checkLoading();
      },
      (error) => {
        console.error('Orders Fetch Error:', error);
        setError('Unable to load orders. Check Firestore permissions.');
        ordersLoaded = true;
        checkLoading();
      }
    );

    const unsubscribeUsers = onSnapshot(
      collection(db, 'users'),
      (snapshot) => {
        const allUsers = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));

        setCustomers(
          allUsers.filter((user) => user.role === 'Customer')
        );

        usersLoaded = true;
        checkLoading();
      },
      (error) => {
        console.error('Customers Fetch Error:', error);
        setError('Unable to load customer information.');
        usersLoaded = true;
        checkLoading();
      }
    );

    return () => {
      unsubscribeOrders();
      unsubscribeUsers();
    };
  }, []);

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === 'Placed'
  ).length;

  const totalCustomers = customers.length;

  const totalRevenue = orders
    .filter((order) => order.paymentStatus === 'Paid')
    .reduce(
      (total, order) => total + Number(order.totalAmount || 0),
      0
    );

  const recentOrders = [...orders]
    .sort((a, b) => {
      const dateA = a.createdAt?.toMillis?.() || 0;
      const dateB = b.createdAt?.toMillis?.() || 0;
      return dateB - dateA;
    })
    .slice(0, 5);

  const stats = [
    {
      title: 'Total Orders',
      value: totalOrders,
      description: 'All customer orders',
      icon: ShoppingBag,
      color: 'blue',
    },
    {
      title: 'Pending Orders',
      value: pendingOrders,
      description: 'Awaiting processing',
      icon: Clock,
      color: 'orange',
    },
    {
      title: 'Total Customers',
      value: totalCustomers,
      description: 'Registered customers',
      icon: Users,
      color: 'green',
    },
    {
      title: 'Total Revenue',
      value: `₹${totalRevenue.toLocaleString('en-IN')}`,
      description: 'Paid orders only',
      icon: IndianRupee,
      color: 'purple',
    },
  ];

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return '—';

    return timestamp.toDate().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getStatusClass = (status) => {
    const value = (status || '').toLowerCase();

    if (value === 'placed') return 'placed';
    if (value === 'processing') return 'processing';
    if (value === 'shipped') return 'shipped';
    if (value === 'delivered') return 'delivered';
    if (value === 'cancelled') return 'cancelled';

    return 'unknown';
  };

  const getInitials = (name) => {
    if (!name) return 'C';

    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('');
  };

  const pageTitles = {
    dashboard: 'Dashboard',
    orders: 'Orders',
    products: 'Products',
    customers: 'Customers',
    dealers: 'Dealer Management',
    services: 'Service Desk',
  };

  const pageDescriptions = {
    dashboard: 'Overview of your AQVERA store.',
    orders: 'View and manage customer orders.',
    products: 'Add, edit and manage your product catalogue.',
    customers: 'View and manage your registered customers.',
    dealers: 'View and manage dealer registrations.',
    services: 'View and manage customer service requests.',
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="brand-icon">
            <Droplets size={25} />
          </div>
          <span>AQVERA</span>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>

        <nav className="admin-navigation">
          <button
            className={`nav-item ${
              activePage === 'dashboard' ? 'active' : ''
            }`}
            onClick={() => setActivePage('dashboard')}
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>

          <button
            className={`nav-item ${
              activePage === 'orders' ? 'active' : ''
            }`}
            onClick={() => setActivePage('orders')}
          >
            <ShoppingBag size={19} />
            <span>Orders</span>
          </button>

          <button
            className={`nav-item ${
              activePage === 'customers' ? 'active' : ''
            }`}
            onClick={() => setActivePage('customers')}
          >
            <Users size={19} />
            <span>Customers</span>
          </button>

          <button
            className={`nav-item ${
              activePage === 'dealers' ? 'active' : ''
            }`}
            onClick={() => setActivePage('dealers')}
          >
            <Users size={18} />
            <span>Dealers</span>
          </button>

          <button
            className={`nav-item ${
              activePage === 'products' ? 'active' : ''
            }`}
            onClick={() => setActivePage('products')}
          >
            <Package size={19} />
            <span>Products</span>
          </button>

          <button
            className={`nav-item ${
              activePage === 'services' ? 'active' : ''
            }`}
            onClick={() => setActivePage('services')}
          >
            <Wrench size={19} />
            <span>Service Desk</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-admin-info">
            <div className="sidebar-avatar">A</div>

            <div className="sidebar-admin-text">
              <strong>Administrator</strong>
              <span>Admin Account</span>
            </div>
          </div>

          <button className="logout-button" onClick={onLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-title">
            <h1>{pageTitles[activePage]}</h1>
            <p>{pageDescriptions[activePage]}</p>
          </div>

          <div className="topbar-actions">
            <div className="admin-search">
              <Search size={17} />
              <span>Admin Panel</span>
            </div>

            <button
              className="notification-button"
              aria-label="Notifications"
            >
              <Bell size={19} />
            </button>

            <div className="topbar-profile">
              <div className="topbar-avatar">A</div>

              <div>
                <strong>Administrator</strong>
                <span>{admin?.email}</span>
              </div>
            </div>
          </div>
        </header>

        {activePage === 'orders' ? (
          <Orders orders={orders} loading={loading} />
        ) : activePage === 'products' ? (
          <Products />
        ) : activePage === 'customers' ? (
          <Customers
            customers={customers}
            orders={orders}
            loading={loading}
          />
        ) : activePage === 'dealers' ? (
          <Dealers />
        ) : activePage === 'services' ? (
          <ServiceDesk />
        ) : (
          <div className="admin-content">
            <section className="welcome-banner">
              <div>
                <span className="welcome-label">
                  AQVERA MANAGEMENT
                </span>

                <h2>Good to see you again!</h2>

                <p>
                  Here's an overview of your business performance.
                </p>
              </div>

              <div className="welcome-water-icon">
                <Droplets size={76} />
              </div>
            </section>

            <section className="overview-section">
              <div className="section-header">
                <div>
                  <h2>Business Overview</h2>
                  <p>Monitor your store's key numbers.</p>
                </div>

                <span className="live-label">
                  <span className="live-dot"></span>
                  Live updates
                </span>
              </div>

              {error && (
                <div className="dashboard-error">{error}</div>
              )}

              <div className="overview-grid">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div className="overview-card" key={stat.title}>
                      <div className="overview-card-top">
                        <div className={`overview-icon ${stat.color}`}>
                          <Icon size={22} />
                        </div>

                        <ArrowUpRight
                          size={18}
                          className="overview-arrow"
                        />
                      </div>

                      <div className="overview-value">
                        {loading ? '...' : stat.value}
                      </div>

                      <div className="overview-title">
                        {stat.title}
                      </div>

                      <div className="overview-description">
                        {loading
                          ? 'Loading information...'
                          : stat.description}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="orders-section">
              <div className="orders-section-header">
                <div>
                  <h2>Recent Orders</h2>
                  <p>
                    Keep track of your latest customer purchases.
                  </p>
                </div>

                <div className="orders-header-right">
                  <span className="orders-total">
                    {loading
                      ? 'Loading...'
                      : `${orders.length} total orders`}
                  </span>
                </div>
              </div>

              {loading ? (
                <div className="orders-empty">
                  <Clock size={32} />
                  <h3>Loading orders</h3>
                  <p>Fetching the latest order information.</p>
                </div>
              ) : recentOrders.length === 0 ? (
                <div className="orders-empty">
                  <ShoppingBag size={36} />
                  <h3>No orders yet</h3>
                  <p>New customer orders will appear here.</p>
                </div>
              ) : (
                <div className="orders-table-container">
                  <table className="admin-orders-table">
                    <thead>
                      <tr>
                        <th>ORDER ID</th>
                        <th>CUSTOMER</th>
                        <th>DATE</th>
                        <th>AMOUNT</th>
                        <th>PAYMENT</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>

                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id}>
                          <td>
                            <span className="table-order-id">
                              #{order.id.slice(0, 8).toUpperCase()}
                            </span>
                          </td>

                          <td>
                            <div className="customer-cell">
                              <div className="customer-avatar">
                                {getInitials(order.customerName)}
                              </div>

                              <div className="customer-details">
                                <strong>
                                  {order.customerName || 'Customer'}
                                </strong>

                                <span>
                                  {order.phone || 'No phone number'}
                                </span>
                              </div>
                            </div>
                          </td>

                          <td className="table-date">
                            {formatDate(order.createdAt)}
                          </td>

                          <td className="table-amount">
                            ₹
                            {Number(order.totalAmount || 0).toLocaleString(
                              'en-IN'
                            )}
                          </td>

                          <td>
                            <span className="payment-text">
                              {order.paymentStatus || 'Pending'}
                            </span>
                          </td>

                          <td>
                            <span
                              className={`status-pill ${getStatusClass(
                                order.orderStatus
                              )}`}
                            >
                              <span className="status-dot"></span>
                              {order.orderStatus || 'Unknown'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="orders-footer">
                Showing {loading ? '—' : recentOrders.length} of{' '}
                {loading ? '—' : orders.length} orders
              </div>
            </section>

            <footer className="admin-footer">
              AQVERA Admin Panel <span>•</span> Pure Water. Better Living.
            </footer>
          </div>
        )}
      </main>
    </div>
  );
}
