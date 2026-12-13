import './AdminOrderMonthPage.css';
import { useState, useEffect } from 'react';
import type { OrderMonth } from '@/types/order.js';
import useModal from '@/lib/useModal';
import useForm from '@/lib/useForm';
import useAuth from '@/lib/useAuth';
import { Link } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function AdminOrderMonthPage() {
  const [orderMonths, setOrderMonths] = useState<OrderMonth[]>([]);
  const { setErrorMessage, setDisplayErrorModal } = useModal();
  const { navigate } = useForm();
  const { refreshAuth } = useAuth();

  useEffect(() => {
    const getOrderMonths = async () => {
      const url = `${API_BASE_URL}/api/admin/orders/months`;

      const res = await fetch(url, {
        credentials: 'include',
      });

      if (res.ok) {
        const data: OrderMonth[] = await res.json();
        setOrderMonths(data);
      } else if (res.status === 401) {
        await refreshAuth();
        navigate('/login');
      } else {
        const data = await res.json();
        setErrorMessage(data.error);
        setDisplayErrorModal(true);
      }
    };

    getOrderMonths();
  }, [refreshAuth, navigate, setErrorMessage, setDisplayErrorModal]);

  return (
    <div className='admin-order-month-page'>
      <div className='admin-order-month-page__header'>
        <p className='admin-order-month-page__eyebrow'>Order History</p>
        <h1 className='admin-order-month-page__title'>Browse by Month</h1>
      </div>

      {orderMonths.length > 0 ? (
        <div className='admin-order-month-page__month-list'>
          {orderMonths.map(({ year, month }) => (
            <Link key={`${year}-${month}`} to={`/admin/orders?year=${year}&month=${month}`} className='admin-order-month-page__month-link'>
              <span>{year}/{month}</span>
              <span className='admin-order-month-page__month-arrow'>→</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className='admin-order-month-page__empty'>
          <p>No orders yet.</p>
        </div>
      )}
    </div>
  );
}
