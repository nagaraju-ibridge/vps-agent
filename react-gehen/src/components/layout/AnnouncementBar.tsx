import navigation from '../../data/navigation.json';

export function AnnouncementBar() {
  const message =
    navigation.announcements[0] ||
    'FESTIVE OFFER: BUY 1 GET 1. ADD 2 SAREES TO THE CART TO AVAIL THE OFFER.';

  return (
    <div className="announcement-bar" role="region" aria-label="Announcement">
      <span>{message}</span>
    </div>
  );
}
