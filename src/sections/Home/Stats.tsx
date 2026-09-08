import React from 'react';
import AnimatedCounter from '../../components/AnimatedCounter';
import styles from './Stats.module.css';

const StatCard = ({ stat }: { stat: any }) => {
  const [hoverCount, setHoverCount] = React.useState(0);

  return (
    <div 
      className={`scroll-reveal ${styles.statItem}`}
      onMouseEnter={() => setHoverCount(prev => prev + 1)}
    >
      <h2 className={styles.number}>
        <AnimatedCounter 
          key={hoverCount} 
          end={stat.value} 
          suffix={stat.suffix} 
          duration={hoverCount > 0 ? 1000 : 2000} 
        />
      </h2>
      <p className={styles.label}>{stat.label}</p>
    </div>
  );
};

const Stats = () => {
  const statsData = [
    { value: 10, suffix: '+', label: 'Years of Excellence' },
    { value: 500, suffix: '+', label: 'Active Members' },
    { value: 25, suffix: '+', label: 'Certified Trainers' },
    { value: 1000, suffix: '+', label: 'Transformations' }
  ];

  return (
    <section className={styles.statsSection}>
      <div className={`container ${styles.container}`}>
        {statsData.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>
    </section>
  );
};

export default Stats;
