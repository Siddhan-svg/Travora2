import { useMemo } from 'react';
import DashboardShell from '@/components/DashboardShell';
import './DashboardPage.css';

export function DiscoverPage() {
  const destinations = useMemo(
    () => [
      {
        title: 'Weekend Escape',
        subtitle: 'Save 20% on boutique stays',
        price: 'From $150',
        rating: '4.8',
        badge: 'Offer',
        image: '/dashboard/weekend-escape.jpg',
      },
      {
        title: 'Couples Coupon',
        subtitle: '$120 off romantic getaways',
        price: '$300 $180',
        rating: '4.9',
        badge: 'Deal',
        image: '/dashboard/coupons.jpg',
      },
      {
        title: 'Lisbon Walks',
        subtitle: 'Local gems & hidden treasures',
        price: '$45',
        rating: '4.9',
        badge: 'Experience',
        image: '/dashboard/lisbon-walks.jpg',
      },
      {
        title: 'Food Trails',
        subtitle: 'Culinary experiences worldwide',
        price: '$45',
        rating: '4.7',
        badge: 'Experience',
        image: '/dashboard/food-trails.jpg',
      },
      {
        title: 'Seaside Villa',
        subtitle: 'Bali, Indonesia',
        price: '$180/night',
        rating: '4.8',
        badge: 'Stay',
        image: '/dashboard/bali-villa.jpg',
      },
      {
        title: 'Mountain Lodge',
        subtitle: 'Swiss Alps',
        price: '$220/night',
        rating: '4.9',
        badge: 'Stay',
        image: '/dashboard/swiss-lodge.jpg',
      },
    ],
    [],
  );

  return (
    <DashboardShell
      title="Discover"
      subtitle="Find your next adventure"
      activePage="discover"
      searchPlaceholder="Search destinations..."
    >
      <div className="discover-header animate-slide-up">
        <h2>Curated for you ✨</h2>
        <p>Handpicked stays and experiences within your budget</p>
      </div>

      <div className="destinations-grid">
        {destinations.map((destination, index) => (
          <div
            key={destination.title}
            className="destination-card animate-scale-in"
            style={{ animationDelay: `${0.1 + index * 0.1}s` }}
          >
            <img
              src={destination.image}
              alt={destination.title}
              className="destination-image"
            />
            <div className="destination-content">
              <span className="destination-badge">{destination.badge}</span>
              <h3 className="destination-title">{destination.title}</h3>
              <p className="destination-subtitle">{destination.subtitle}</p>
              <div className="destination-footer">
                <span className="destination-price">{destination.price}</span>
                <span className="destination-rating">⭐ {destination.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}

export default DiscoverPage;
