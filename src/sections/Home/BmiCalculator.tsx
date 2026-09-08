import React, { useState } from 'react';
import Button from '../../components/Button';
import styles from './BmiCalculator.module.css';

const BmiCalculator = () => {
  const [height, setHeight] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>('');

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    if (height && weight) {
      const h = parseFloat(height) / 100; // cm to m
      const w = parseFloat(weight);
      const bmiValue = w / (h * h);
      setBmi(parseFloat(bmiValue.toFixed(1)));

      if (bmiValue < 18.5) setCategory('Underweight');
      else if (bmiValue >= 18.5 && bmiValue <= 24.9) setCategory('Normal');
      else if (bmiValue >= 25 && bmiValue <= 29.9) setCategory('Overweight');
      else setCategory('Obese');
    }
  };

  return (
    <section className={`section-padding ${styles.bmiSection}`}>
      <div className={`container ${styles.container}`}>
        <div className={`scroll-reveal ${styles.content}`}>
          <h2 className={styles.title}>CHECK YOUR BMI</h2>
          <p className={styles.subtitle}>
            Body Mass Index is a simple calculation using a person's height and weight. It's a great starting point to understand your body composition.
          </p>
          <div className={styles.table}>
            <div className={styles.row}>
              <span>BMI below 18.5</span>
              <span className={styles.under}>Underweight</span>
            </div>
            <div className={styles.row}>
              <span>BMI 18.5 - 24.9</span>
              <span className={styles.normal}>Normal</span>
            </div>
            <div className={styles.row}>
              <span>BMI 25 - 29.9</span>
              <span className={styles.over}>Overweight</span>
            </div>
            <div className={styles.row}>
              <span>BMI 30+</span>
              <span className={styles.obese}>Obese</span>
            </div>
          </div>
        </div>

        <div className={`scroll-reveal ${styles.calculatorCard}`}>
          <form onSubmit={calculateBMI} className={styles.form}>
            <div className={styles.inputGroup}>
              <input 
                type="number" 
                placeholder="Height (cm)" 
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
              />
              <input 
                type="number" 
                placeholder="Weight (kg)" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
              />
            </div>
            <Button variant="primary" type="submit" className={styles.submitBtn}>CALCULATE NOW</Button>
          </form>

          {bmi !== null && (
            <div className={`${styles.result}`}>
              <div className={styles.resultValue}>Your BMI: <span>{bmi}</span></div>
              
              <div className={styles.bmiScale}>
                <div className={styles.bmiMarker} style={{ left: `${Math.min(Math.max((bmi - 15) / (40 - 15) * 100, 0), 100)}%` }}></div>
              </div>

              <div className={`${styles.resultCategory} ${styles[category.toLowerCase()]}`}>Category: <span>{category}</span></div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BmiCalculator;
