"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./WallCalendar.module.css";

interface WallCalendarProps {
  currentDate: Date;
  startDate: Date | null;
  endDate: Date | null;
  today: Date;
  onSelectDate: (date: Date) => void;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  flipping: "prev" | "next" | null;
}

const MONTHS = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
];

const DAY_LABELS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

function buildGrid(year: number, month: number) {
  // Week starts Monday
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const offset = firstDay === 0 ? 6 : firstDay - 1; // Mon-based offset
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();

  const cells: { date: Date; isCurrentMonth: boolean }[] = [];
  for (let i = offset - 1; i >= 0; i--) {
    cells.push({
      date: new Date(year, month - 1, daysInPrev - i),
      isCurrentMonth: false,
    });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(year, month, d), isCurrentMonth: true });
  }
  while (cells.length < 42) {
    cells.push({
      date: new Date(year, month + 1, cells.length - offset - daysInMonth + 1),
      isCurrentMonth: false,
    });
  }
  return cells;
}

export default function WallCalendar({
  currentDate,
  startDate,
  endDate,
  today,
  onSelectDate,
  onPrev,
  onNext,
  onToday,
  flipping,
}: WallCalendarProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const cells = buildGrid(year, month);

  const [notesMap, setNotesMap] = useState<Record<string, string>>({});

  // Create a local key for the current month so notes change when flipping pages
  const monthKey = `${year}-${month}`;
  const currentNote = notesMap[monthKey] || "";

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotesMap((prev) => ({ ...prev, [monthKey]: e.target.value }));
  };

  const flipClass =
    flipping === "next"
      ? styles.flipNext
      : flipping === "prev"
        ? styles.flipPrev
        : "";

  return (
    <div className={styles.outerWrap}>
      {/* Spiral binding */}
      <div className={styles.spiral}>
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className={styles.ring} />
        ))}
      </div>

      {/* Calendar card with flip */}
      <div className={`${styles.card} ${flipClass}`}>
        {/* ── HERO IMAGE ── */}
        <div className={styles.heroWrap}>
          <Image
            src="/hero.png"
            alt="Calendar hero"
            fill
            className={styles.heroImg}
            priority
          />
          {/* Blue wave overlay */}
          <div className={styles.waveOverlay}>
            <svg
              viewBox="0 0 500 90"
              preserveAspectRatio="none"
              className={styles.waveSvg}
            >
              <path
                d="M0,90 L0,40 Q80,0 160,35 Q240,70 320,30 Q400,-10 500,20 L500,90 Z"
                fill="#1a9fd4"
              />
            </svg>
            <div className={styles.monthLabel}>
              <span className={styles.yearNum}>{year}</span>
              <span className={styles.monthName}>{MONTHS[month]}</span>
            </div>
          </div>
        </div>

        {/* ── BOTTOM SECTION ── */}
        <div className={styles.bottom}>
          {/* Notes column */}
          <div className={styles.notesCol}>
            <p className={styles.notesTitle}>Notes</p>
            <p></p>
            <div className={styles.notesContainer}>
              <textarea
                className={styles.notesInput}
                value={currentNote}
                onChange={handleNoteChange}
                placeholder="Write Here..."
                spellCheck={false}
              />
              <div className={styles.noteLines} aria-hidden="true">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className={styles.noteLine} />
                ))}
              </div>
            </div>
          </div>

          {/* Grid column */}
          <div className={styles.gridCol}>
            {/* Day headers */}
            <div className={styles.dayHeaders}>
              {DAY_LABELS.map((d) => (
                <div key={d} className={styles.dayLabel}>
                  {d}
                </div>
              ))}
            </div>

            {/* Date grid */}
            <div className={styles.grid}>
              {cells.map(({ date, isCurrentMonth }, idx) => {
                const isToday = date.toDateString() === today.toDateString();
                const isStart =
                  startDate && date.toDateString() === startDate.toDateString();
                const isEnd =
                  endDate && date.toDateString() === endDate.toDateString();
                const isSelected = isStart || isEnd;
                const isInRange =
                  startDate && endDate && date > startDate && date < endDate;
                const isSat = date.getDay() === 6;
                const isSun = date.getDay() === 0;
                return (
                  <button
                    key={idx}
                    className={[
                      styles.cell,
                      !isCurrentMonth ? styles.faded : "",
                      isInRange ? styles.inRangeCell : "",
                      isToday ? styles.todayCell : "",
                      isSelected && !isToday ? styles.selectedCell : "",
                      isSat && !isSelected && !isInRange ? styles.sat : "",
                      isSun && !isSelected && !isInRange ? styles.sun : "",
                    ].join(" ")}
                    onClick={() => onSelectDate(date)}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── NAV CONTROLS ── */}
        <div className={styles.nav}>
          <button
            className={styles.navBtn}
            onClick={onPrev}
            aria-label="Previous month"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className={styles.todayBtn} onClick={onToday}>
            Today
          </button>
          <button
            className={styles.navBtn}
            onClick={onNext}
            aria-label="Next month"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
