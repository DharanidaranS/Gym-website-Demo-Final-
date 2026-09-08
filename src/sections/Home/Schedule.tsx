import React from 'react';
import styles from './Schedule.module.css';

const Schedule = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  const scheduleData = [
    { time: '06:00 AM', classes: ['Cardio', 'Cardio', 'Strength', 'Strength', 'Cardio', 'Strength', 'Closed'] },
    { time: '08:00 AM', classes: ['Strength', 'Strength', 'Cardio', 'Cardio', 'Strength', 'Functional', 'Closed'] },
    { time: '10:00 AM', classes: ['Functional', 'Functional', 'Functional', 'Functional', 'Functional', 'Cardio', 'Closed'] },
    { time: '05:00 PM', classes: ['Cardio', 'Cardio', 'Strength', 'Strength', 'Cardio', 'Functional', 'Closed'] },
    { time: '07:00 PM', classes: ['Strength', 'Strength', 'Cardio', 'Cardio', 'Strength', 'Closed', 'Closed'] }
  ];

  return (
    <section className={`section-padding ${styles.scheduleSection}`}>
      <div className={`container`}>
        <div className={`scroll-reveal ${styles.header}`}>
          <h2 className={styles.title}>WEEKLY SCHEDULE</h2>
          <p className={styles.subtitle}>Find the perfect time to build your vybe.</p>
        </div>

        <div className={`scroll-reveal ${styles.tableContainer}`}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Time</th>
                {days.map(day => (
                  <th key={day}>{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scheduleData.map((row, idx) => (
                <tr key={idx}>
                  <td className={styles.timeCol}>{row.time}</td>
                  {row.classes.map((cls, i) => (
                    <td key={i}>
                      {cls !== 'Closed' ? (
                        <span className={`${styles.badge} ${styles[cls.toLowerCase()]}`}>
                          {cls}
                        </span>
                      ) : (
                        <span className={styles.closed}>-</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Mobile View: Cards */}
        <div className={`scroll-reveal ${styles.mobileView}`}>
          {days.slice(0, 6).map((day, dIdx) => (
            <div key={day} className={styles.dayCard}>
              <h3>{day}</h3>
              <ul>
                {scheduleData.map((row, rIdx) => {
                  const cls = row.classes[dIdx];
                  if (cls === 'Closed') return null;
                  return (
                    <li key={rIdx}>
                      <span className={styles.mobTime}>{row.time}</span>
                      <span className={`${styles.badge} ${styles[cls.toLowerCase()]}`}>{cls}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Schedule;
