'use client';

import { useMemo } from 'react';
import styles from './YearlyOverview.module.css';

interface YearlyOverviewProps {
  currentDate: Date;
  selectedDate: Date;
  today: Date;
  onSelectDate: (date: Date) => void;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAYS_SHORT = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function getMiniGrid(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: { day: number | null }[] = [];
  for (let i = 0; i < firstDay; i++) cells.push({ day: null });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d });
  while (cells.length % 7 !== 0) cells.push({ day: null });
  return cells;
}

export default function YearlyOverview({ currentDate, selectedDate, today, onSelectDate }: YearlyOverviewProps) {
  const year = currentDate.getFullYear();

  const months = useMemo(() =>
    MONTHS.map((name, idx) => ({ name, idx, cells: getMiniGrid(year, idx) })),
    [year]
  );

  return (
    <div className={styles.yearGrid}>
      {months.map(({ name, idx, cells }) => (
        <div key={idx} className={styles.monthCard}>
          <h3 className={styles.monthName}>{name}</h3>
          <div className={styles.miniGrid}>
            {DAYS_SHORT.map((d, i) => (
              <div key={i} className={styles.miniDayHeader}>{d}</div>
            ))}
            {cells.map((cell, i) => {
              if (!cell.day) return <div key={i} className={styles.emptyCell} />;
              const date = new Date(year, idx, cell.day);
              const isToday = date.toDateString() === today.toDateString();
              const isSelected = date.toDateString() === selectedDate.toDateString();
              return (
                <button
                  key={i}
                  className={`${styles.miniCell} ${isToday ? styles.today : ''} ${isSelected ? styles.selected : ''}`}
                  onClick={() => onSelectDate(date)}
                  aria-label={date.toDateString()}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
