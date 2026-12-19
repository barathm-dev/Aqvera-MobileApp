
import { useEffect, useMemo, useState } from 'react';
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore';
import {
  Search,
  Users,
  Eye,
  X,
  Mail,
  Phone,
  CalendarDays,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { db } from '../firebase';
import './Dealers.css';

function Dealers() {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedDealer, setSelectedDealer] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'users'),
      (snapshot) => {
        const dealerList = snapshot.docs
          .map((item) => ({
            id: item.id,
            ...item.data()
          }))
          .filter((user) => user.role === 'Dealer');

        setDealers(dealerList);
        setLoading(false);
        setError('');
      },
      (err) => {
        console.error('Dealer loading error:', err);
        setError('Unable to load dealers. Please check your permissions.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const filteredDealers = useMemo(() => {
    return dealers.filter((dealer) => {
      const name = dealer.fullName || dealer.name || '';
      const email = dealer.email || '';
      const phone = dealer.phone || dealer.phoneNumber || '';
      const status = dealer.status || 'Pending';

      const matchesSearch =
        name.toLowerCase().includes(search.toLowerCase()) ||
        email.toLowerCase().includes(search.toLowerCase()) ||
        phone.toString().includes(search);

      const matchesFilter =
        filter === 'All' || status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [dealers, search, filter]);

  const updateDealerStatus = async (dealer, newStatus) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${newStatus.toLowerCase()} this dealer?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(dealer.id);

      await updateDoc(doc(db, 'users', dealer.id), {
        status: newStatus,
        statusUpdatedAt: serverTimestamp()
      });

      if (selectedDealer?.id === dealer.id) {
        setSelectedDealer({
          ...dealer,
          status: newStatus
        });
      }
    } catch (err) {
      console.error('Dealer status update error:', err);
      alert('Unable to update dealer status. Please try again.');
    } finally {
      setUpdatingId(null);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'D';

    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  const getStatusClass = (status) => {
    if (status === 'Approved') return 'approved';
    if (status === 'Rejected') return 'rejected';
    return 'pending';
  };

  const pendingCount = dealers.filter(
    (dealer) => (dealer.status || 'Pending') === 'Pending'
  ).length;

  const approvedCount = dealers.filter(
    (dealer) => dealer.status === 'Approved'
  ).length;

  const rejectedCount = dealers.filter(
    (dealer) => dealer.status === 'Rejected'
  ).length;

  const formatDate = (dateValue) => {
    if (!dateValue) return 'Not available';

    const date = dateValue.toDate
      ? dateValue.toDate()
      : new Date(dateValue);

    if (Number.isNaN(date.getTime())) return 'Not available';

    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="dealers-page">
      <div className="dealer-stats">
        <div className="dealer-stat-card">
          <div className="dealer-stat-icon total">
            <Users size={22} />
          </div>
          <div>
            <p>Total Dealers</p>
            <h2>{dealers.length}</h2>
          </div>
        </div>

        <div className="dealer-stat-card">
          <div className="dealer-stat-icon pending">
            <Clock size={22} />
          </div>
          <div>
            <p>Pending Requests</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="dealer-stat-card">
          <div className="dealer-stat-icon approved">
            <CheckCircle size={22} />
          </div>
          <div>
            <p>Approved Dealers</p>
            <h2>{approvedCount}</h2>
          </div>
        </div>

        <div className="dealer-stat-card">
          <div className="dealer-stat-icon rejected">
            <XCircle size={22} />
          </div>
          <div>
            <p>Rejected Dealers</p>
            <h2>{rejectedCount}</h2>
          </div>
        </div>
      </div>

      <div className="dealers-table-card">
        <div className="dealers-toolbar">
          <div>
            <h2>Registered Dealers</h2>
            <p>Manage dealer accounts and approval requests.</p>
          </div>

          <div className="dealer-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search dealers..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="dealer-filters">
          {['All', 'Pending', 'Approved', 'Rejected'].map((status) => (
            <button
              key={status}
              className={filter === status ? 'active' : ''}
              onClick={() => setFilter(status)}
            >
              {status}
              {status === 'All' && ` (${dealers.length})`}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="dealer-message">Loading dealers...</div>
        ) : error ? (
          <div className="dealer-message error">{error}</div>
        ) : filteredDealers.length === 0 ? (
          <div className="dealer-message">No dealers found.</div>
        ) : (
          <div className="dealer-table-wrapper">
            <table className="dealer-table">
              <thead>
                <tr>
                  <th>Dealer</th>
                  <th>Phone</th>
                  <th>Registered</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDealers.map((dealer) => {
                  const status = dealer.status || 'Pending';
                  const name = dealer.fullName || dealer.name || 'Unnamed Dealer';

                  return (
                    <tr key={dealer.id}>
                      <td>
                        <div className="dealer-person">
                          <div className="dealer-avatar">
                            {getInitials(name)}
                          </div>
                          <div>
                            <strong>{name}</strong>
                            <span>{dealer.email || 'No email'}</span>
                          </div>
                        </div>
                      </td>

                      <td>{dealer.phone || dealer.phoneNumber || 'Not provided'}</td>

                      <td>{formatDate(dealer.createdAt)}</td>

                      <td>
                        <span className={`dealer-status ${getStatusClass(status)}`}>
                          {status}
                        </span>
                      </td>

                      <td>
                        <div className="dealer-actions">
                          <button
                            className="dealer-view-btn"
                            onClick={() => setSelectedDealer(dealer)}
                          >
                            <Eye size={16} />
                            View
                          </button>

                          {status === 'Pending' && (
                            <>
                              <button
                                className="dealer-approve-btn"
                                disabled={updatingId === dealer.id}
                                onClick={() => updateDealerStatus(dealer, 'Approved')}
                              >
                                Approve
                              </button>

                              <button
                                className="dealer-reject-btn"
                                disabled={updatingId === dealer.id}
                                onClick={() => updateDealerStatus(dealer, 'Rejected')}
                              >
                                Reject
                              </button>
                            </>
                          )}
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

      {selectedDealer && (
        <div
          className="dealer-modal-overlay"
          onClick={() => setSelectedDealer(null)}
        >
          <div
            className="dealer-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dealer-modal-header">
              <div>
                <h2>Dealer Details</h2>
                <p>Registration information</p>
              </div>

              <button
                className="dealer-close-btn"
                onClick={() => setSelectedDealer(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="dealer-profile">
              <div className="dealer-profile-avatar">
                {getInitials(
                  selectedDealer.fullName || selectedDealer.name
                )}
              </div>

              <h3>
                {selectedDealer.fullName ||
                  selectedDealer.name ||
                  'Unnamed Dealer'}
              </h3>

              <span
                className={`dealer-status ${getStatusClass(
                  selectedDealer.status || 'Pending'
                )}`}
              >
                {selectedDealer.status || 'Pending'}
              </span>
            </div>

            <div className="dealer-details-list">
              <div>
                <Mail size={18} />
                <section>
                  <span>Email Address</span>
                  <strong>{selectedDealer.email || 'Not provided'}</strong>
                </section>
              </div>

              <div>
                <Phone size={18} />
                <section>
                  <span>Phone Number</span>
                  <strong>
                    {selectedDealer.phone ||
                      selectedDealer.phoneNumber ||
                      'Not provided'}
                  </strong>
                </section>
              </div>

              <div>
                <CalendarDays size={18} />
                <section>
                  <span>Registration Date</span>
                  <strong>{formatDate(selectedDealer.createdAt)}</strong>
                </section>
              </div>
            </div>

            {selectedDealer.address && (
              <div className="dealer-address">
                <strong>Address</strong>
                <p>{selectedDealer.address}</p>
              </div>
            )}

            {(selectedDealer.status || 'Pending') === 'Pending' && (
              <div className="dealer-modal-actions">
                <button
                  className="dealer-approve-btn"
                  disabled={updatingId === selectedDealer.id}
                  onClick={() =>
                    updateDealerStatus(selectedDealer, 'Approved')
                  }
                >
                  Approve Dealer
                </button>

                <button
                  className="dealer-reject-btn"
                  disabled={updatingId === selectedDealer.id}
                  onClick={() =>
                    updateDealerStatus(selectedDealer, 'Rejected')
                  }
                >
                  Reject Dealer
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dealers;
