'use client';

import { useMemo } from 'react';
import styles from './CalendarGrid.module.css';

interface CalendarGridProps {
  currentDate: Date;
  selectedDate: Date;
  today: Date;
  onSelectDate: (date: Date) => void;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Sample event data keyed by "YYYY-MM-DD"
const EVENTS: Record<string, { label: string; color: string }[]> = {
  [`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-10`]: [
    { label: 'Editorial Review', color: '#006193' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-15`]: [
    { label: 'Asset Drop', color: '#8b4c00' },
    { label: 'Strategy', color: '#42617c' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-20`]: [
    { label: 'Q1 Identity', color: '#006193' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-25`]: [
    { label: 'Launch', color: '#8b4c00' },
  ],
};

function getKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export default function CalendarGrid({ currentDate, selectedDate, today, onSelectDate }: CalendarGridProps) {
  const cells = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const cells: { date: Date; isCurrentMonth: boolean }[] = [];

    // Prev month padding
    for (let i = firstDay - 1; i >= 0; i--) {
      cells.push({ date: new Date(year, month - 1, daysInPrevMonth - i), isCurrentMonth: false });
    }
    // Current month
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ date: new Date(year, month, d), isCurrentMonth: true });
    }
    // Next month fill
    const remaining = 42 - cells.length;
    for (let d = 1; d <= remaining; d++) {
      cells.push({ date: new Date(year, month + 1, d), isCurrentMonth: false });
    }

    return cells;
  }, [currentDate]);

  return (
    <div className={styles.wrapper}>
      {/* Day headers */}
      <div className={styles.dayHeaders}>
        {DAYS.map(day => (
          <div key={day} className={styles.dayHeader}>{day}</div>
        ))}
      </div>

      {/* Grid */}
      <div className={styles.grid}>
        {cells.map(({ date, isCurrentMonth }, idx) => {
          const key = getKey(date);
          const events = EVENTS[key] || [];
          const isToday = date.toDateString() === today.toDateString();
          const isSelected = date.toDateString() === selectedDate.toDateString();

          return (
            <button
              key={idx}
              className={`${styles.cell} ${!isCurrentMonth ? styles.otherMonth : ''} ${isToday ? styles.today : ''} ${isSelected ? styles.selected : ''}`}
              onClick={() => onSelectDate(date)}
              aria-label={date.toDateString()}
            >
              <span className={styles.dateNum}>{date.getDate()}</span>
              {events.length > 0 && (
                <div className={styles.events}>
                  {events.slice(0, 2).map((ev, i) => (
                    <div key={i} className={styles.eventChip} style={{ background: ev.color + '22', color: ev.color, borderLeft: `2px solid ${ev.color}` }}>
                      {ev.label}
                    </div>
                  ))}
                  {events.length > 2 && (
                    <div className={styles.moreEvents}>+{events.length - 2} more</div>
                  )}
                </div>
              )}
              {/* Note lines for empty cells */}
              {events.length === 0 && isCurrentMonth && (
                <div className={styles.noteLines}>
                  <div className={styles.noteLine} />
                  <div className={styles.noteLine} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
