import React from 'react';
import { NavLink } from 'react-router-dom';
import { Dumbbell, User, Flame, Activity } from 'lucide-react';
import { programs } from '../../data/programs';
import styles from './ProgramsSection.module.css';

const iconMap: { [key: string]: React.ElementType } = {
  Dumbbell, User, Flame, Activity
};

const ProgramsSection = () => {
  return (
    <section className={`section-padding ${styles.programsSection}`}>
      <div className={`container`}>
        <div className={`scroll-reveal ${styles.header}`}>
          <h4 className={styles.subtitle}>Our Programs</h4>
          <h2 className={styles.title}>TRAIN YOUR WAY</h2>
        </div>

        <div className={styles.grid}>
          {programs.map((prog, idx) => {
            const IconComponent = iconMap[prog.icon] || Dumbbell;
            
            return (
              <div key={prog.id} className={`scroll-reveal ${styles.card}`} style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className={styles.imageWrapper}>
                  <img src={prog.image} alt={prog.title} className={styles.image} />
                  <div className={styles.overlay}></div>
                </div>
                <div className={styles.content}>
                  <div className={styles.iconWrapper}>
                    <IconComponent size={28} />
                  </div>
                  <h3 className={styles.cardTitle}>{prog.title}</h3>
                  <p className={styles.cardDesc}>{prog.description}</p>
                  <NavLink to={`/programs`} className={styles.exploreBtn}>
                    Explore <span>&rarr;</span>
                  </NavLink>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
