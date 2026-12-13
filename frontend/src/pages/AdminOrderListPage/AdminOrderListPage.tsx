import './AdminOrderListPage.css';
import { useState, useEffect } from 'react';
import type { Order } from '@/types/order.js';
import useModal from '@/lib/useModal';
import useForm from '@/lib/useForm';
import useAuth from '@/lib/useAuth';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { formatDate, formatPrice } from '@/lib/useFormat';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function AdminOrderListPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const { setErrorMessage, setDisplayErrorModal } = useModal();
  const { navigate } = useForm();
  const { refreshAuth } = useAuth();
  const [searchParams] = useSearchParams();
  const year = Number(searchParams.get('year'));
  const month = Number(searchParams.get('month'));

  useEffect(() => {
    const getOrders = async () => {
      const isValid = !isNaN(year) && !isNaN(month) && year > 2000 && month > 0 && month < 13;
      if (!isValid) {
        setErrorMessage('Invalid year or month');
        setDisplayErrorModal(true);
        return;
      }

      const url = `${API_BASE_URL}/api/admin/orders?year=${year}&month=${month}`;

      const res = await fetch(url, {
        credentials: 'include',
      });

      if (res.ok) {
        const data: Order[] = await res.json();
        setOrders(data);
      } else if (res.status === 401) {
        await refreshAuth();
        navigate('/login');
      } else {
        const data = await res.json();
        setErrorMessage(data.error);
        setDisplayErrorModal(true);
      }
    };

    getOrders();
  }, [refreshAuth, navigate, setErrorMessage, setDisplayErrorModal]);

  return (
    <div className='admin-order-list-page'>
      <div className='admin-order-list-page__header'>
        <p className='admin-order-list-page__eyebrow'>Order History</p>
        <h1 className='admin-order-list-page__title'>Browse Orders in {year}/{month}</h1>
      </div>

      {orders.length === 0 ? (
        <div className='admin-order-list__empty'>
          <h2>No orders yet</h2>
          <p>Order history will appear here.</p>
          <Link to='/admin' className='admin-order-list__button'>Continue Browsing</Link>
        </div>
      ) : (
        <section className='admin-order-list__grid'>
          {orders.map((order) => (
            <Link key={order.id} to={`/admin/orders/${order.id}`} className='admin-order-list__card'>
              <div className='admin-order-list__card-header'>
                <div>
                  <p className='admin-order-list__label'>Order</p>
                  <h2 className='admin-order-list__number'>#{order.id}</h2>
                </div>
                <span className={`admin-order-list__status admin-order-list__status--${order.status.toLowerCase()}`}>{order.status}</span>
              </div>

              <div className='admin-order-list__card-body'>
                <div className='admin-order-list__detail'>
                  <span className='admin-order-list__label'>Order date</span>
                  <span className='admin-order-list__value'>{formatDate(order.createdAt)}</span>
                </div>
                <div className='admin-order-list__detail'>
                  <span className='admin-order-list__label'>Total</span>
                  <span className='admin-order-list__total'>¥{formatPrice(order.totalAmount)}</span>
                </div>
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
