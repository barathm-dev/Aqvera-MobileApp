
import { useEffect, useState } from 'react';
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  Wrench,
  Clock,
  User,
  Phone,
  MapPin,
  CalendarDays,
  CheckCircle,
} from 'lucide-react';


import './ServiceDesk.css';

import { db } from '../firebase';

export default function ServiceDesk() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState('');

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'serviceBookings'),
      (snapshot) => {
        const data = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));

        data.sort((a, b) => {
          const dateA = a.createdAt?.toMillis?.() || 0;
          const dateB = b.createdAt?.toMillis?.() || 0;
          return dateB - dateA;
        });

        setBookings(data);
        setLoading(false);
      },
      (error) => {
        console.error('Service bookings error:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const updateStatus = async (bookingId, status) => {
    try {
      setUpdatingId(bookingId);

      await updateDoc(doc(db, 'serviceBookings', bookingId), {
        status,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Service status update error:', error);
      window.alert('Unable to update service status.');
    } finally {
      setUpdatingId('');
    }
  };

  const formatDate = (value) => {
    if (!value) return '—';

    if (value.toDate) {
      return value.toDate().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    }

    return String(value);
  };

  const getStatusClass = (status) => {
    return (status || 'pending').toLowerCase().replaceAll(' ', '-');
  };

  const pendingCount = bookings.filter(
    (item) => item.status === 'Pending'
  ).length;

  const activeCount = bookings.filter(
    (item) => ['Scheduled', 'In Progress'].includes(item.status)
  ).length;

  const completedCount = bookings.filter(
    (item) => item.status === 'Completed'
  ).length;

  return (
    <div className="admin-content service-desk">
      <div className="service-summary">
        <div className="service-summary-card">
          <Clock size={22} />
          <div>
            <strong>{pendingCount}</strong>
            <span>Pending Requests</span>
          </div>
        </div>

        <div className="service-summary-card">
          <Wrench size={22} />
          <div>
            <strong>{activeCount}</strong>
            <span>Active Services</span>
          </div>
        </div>

        <div className="service-summary-card">
          <CheckCircle size={22} />
          <div>
            <strong>{completedCount}</strong>
            <span>Completed Services</span>
          </div>
        </div>
      </div>

      <section className="service-list-section">
        <div className="service-list-heading">
          <div>
            <h2>Service Requests</h2>
            <p>View and update customer service bookings.</p>
          </div>
          <span>{bookings.length} total requests</span>
        </div>

        {loading ? (
          <div className="service-empty">Loading service requests...</div>
        ) : bookings.length === 0 ? (
          <div className="service-empty">
            <Wrench size={38} />
            <h3>No service requests yet</h3>
            <p>Customer bookings will appear here.</p>
          </div>
        ) : (
          <div className="service-booking-list">
            {bookings.map((booking) => (
              <article className="service-booking-card" key={booking.id}>
                <div className="service-card-top">
                  <div>
                    <span className="service-request-id">
                      REQUEST #{booking.id.slice(0, 8).toUpperCase()}
                    </span>
                    <h3>{booking.serviceType || 'Service Request'}</h3>
                  </div>

                  <span
                    className={`service-status ${getStatusClass(
                      booking.status
                    )}`}
                  >
                    {booking.status || 'Pending'}
                  </span>
                </div>

                <div className="service-details-grid">
                  <div>
                    <User size={16} />
                    <span>{booking.customerName || 'Customer'}</span>
                  </div>

                  <div>
                    <Phone size={16} />
                    <span>{booking.phone || 'Not provided'}</span>
                  </div>

                  <div>
                    <CalendarDays size={16} />
                    <span>
                      Preferred: {formatDate(booking.preferredDate)}
                    </span>
                  </div>

                  <div>
                    <Clock size={16} />
                    <span>
                      Booked: {formatDate(booking.createdAt)}
                    </span>
                  </div>

                  <div className="service-address">
                    <MapPin size={16} />
                    <span>{booking.address || 'No address provided'}</span>
                  </div>
                </div>

                {booking.description ? (
                  <p className="service-description">
                    {booking.description}
                  </p>
                ) : null}

                <div className="service-card-actions">
                  <label htmlFor={`status-${booking.id}`}>
                    Update status
                  </label>

                  <select
                    id={`status-${booking.id}`}
                    value={booking.status || 'Pending'}
                    disabled={updatingId === booking.id}
                    onChange={(event) =>
                      updateStatus(booking.id, event.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>

                  {updatingId === booking.id && (
                    <span className="service-updating">Updating...</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
