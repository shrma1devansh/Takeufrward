'use client';

import styles from './CalendarHeader.module.css';

type View = 'month' | 'year';

interface CalendarHeaderProps {
  currentDate: Date;
  view: View;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewChange: (view: View) => void;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function CalendarHeader({
  currentDate, view, onPrev, onNext, onToday, onViewChange,
}: CalendarHeaderProps) {
  const label = view === 'month'
    ? `${MONTHS[currentDate.getMonth()]} ${currentDate.getFullYear()}`
    : `${currentDate.getFullYear()}`;

  return (
    <div className={styles.header}>
      <div className={styles.titleBlock}>
        <h1 className={styles.title}>{label}</h1>
        <span className={styles.subtitle}>
          {view === 'month' ? 'Monthly View' : 'Yearly Overview'}
        </span>
      </div>

      <div className={styles.controls}>
        {/* View toggle */}
        <div className={styles.viewToggle}>
          <button
            className={`${styles.toggleBtn} ${view === 'month' ? styles.active : ''}`}
            onClick={() => onViewChange('month')}
          >
            Month
          </button>
          <button
            className={`${styles.toggleBtn} ${view === 'year' ? styles.active : ''}`}
            onClick={() => onViewChange('year')}
          >
            Year
          </button>
        </div>

        {/* Navigation */}
        <div className={styles.navGroup}>
          <button className={styles.todayBtn} onClick={onToday}>Today</button>
          <button className={styles.navBtn} onClick={onPrev} aria-label="Previous">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className={styles.navBtn} onClick={onNext} aria-label="Next">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
