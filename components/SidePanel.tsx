'use client';

import styles from './SidePanel.module.css';

interface SidePanelProps {
  selectedDate: Date;
  today: Date;
}

const DEADLINES = [
  { label: 'Draft Editorial Strategy', tag: 'Strategy', color: '#006193' },
  { label: 'Winter Collection Launch', tag: 'Launch', color: '#8b4c00' },
  { label: 'Asset Review Session', tag: 'Review', color: '#42617c' },
  { label: 'Q1 Visual Identity', tag: 'Branding', color: '#006193' },
];

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

export default function SidePanel({ selectedDate, today }: SidePanelProps) {
  const isToday = selectedDate.toDateString() === today.toDateString();

  return (
    <aside className={styles.panel}>
      {/* Selected Date Card */}
      <div className={styles.dateCard}>
        <div className={styles.dateNumber}>{selectedDate.getDate()}</div>
        <div className={styles.dateInfo}>
          <span className={styles.dateMonth}>{MONTH_NAMES[selectedDate.getMonth()]}</span>
          <span className={styles.dateYear}>{selectedDate.getFullYear()}</span>
        </div>
        {isToday && <div className={styles.todayBadge}>Today</div>}
      </div>

      {/* Pro tip */}
      <div className={styles.tipCard}>
        <div className={styles.tipLabel}>PRO-TIP</div>
        <p className={styles.tipText}>
          Highlight dates by selecting a start and end point to block editorial cycles.
        </p>
      </div>

      {/* Upcoming Deadlines */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Upcoming Deadlines</h3>
        <ul className={styles.deadlineList}>
          {DEADLINES.map((item, i) => (
            <li key={i} className={styles.deadlineItem}>
              <span className={styles.deadlineDot} style={{ background: item.color }} />
              <div className={styles.deadlineContent}>
                <span className={styles.deadlineLabel}>{item.label}</span>
                <span className={styles.deadlineTag}>{item.tag}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Notes area */}
      <div className={styles.notesSection}>
        <h3 className={styles.sectionTitle}>Workspace Notes</h3>
        <div className={styles.notesArea}>
          <p className={styles.notesPlaceholder}>
            Reviewing the &ldquo;Precision&rdquo; editorial flow&hellip;
          </p>
          {[...Array(4)].map((_, i) => (
            <div key={i} className={styles.noteLine} />
          ))}
        </div>
      </div>
    </aside>
  );
}
