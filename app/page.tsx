'use client';

import { useState, useRef } from 'react';
import WallCalendar from '@/components/WallCalendar';
import styles from './page.module.css';

export default function Home() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [flipping, setFlipping] = useState<'prev' | 'next' | null>(null);

  const handleSelectDate = (date: Date) => {
    if (!startDate || (startDate && endDate) || date < startDate) {
      setStartDate(date);
      setEndDate(null);
    } else {
      setEndDate(date);
    }
  };

  const navigate = (direction: 'prev' | 'next') => {
    if (flipping) return;
    setFlipping(direction);
    setTimeout(() => {
      setCurrentDate(prev =>
        direction === 'next'
          ? new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
          : new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
      );
      setFlipping(null);
    }, 500);
  };

  const goToToday = () => {
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    setStartDate(todayMidnight);
    setEndDate(null);
  };

  return (
    <main className={styles.app}>
      <div className={styles.bg} />
      <div className={styles.center}>
        <WallCalendar
          currentDate={currentDate}
          startDate={startDate}
          endDate={endDate}
          today={today}
          onSelectDate={handleSelectDate}
          onPrev={() => navigate('prev')}
          onNext={() => navigate('next')}
          onToday={goToToday}
          flipping={flipping}
        />
      </div>
    </main>
  );
}
