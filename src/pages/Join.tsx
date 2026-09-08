import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import styles from './Join.module.css';

const Join = () => {
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Welcome to VYBE! Your journey begins now.');
  };

  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="JOIN VYBE" 
          subtitle="Commit to your best self today."
          bgImage="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000&auto=format&fit=crop"
        />
        
        <section className={`section-padding ${styles.joinSection}`}>
          <div className={`container ${styles.container}`}>
            <div className={`scroll-reveal ${styles.formContainer}`}>
              <div className={styles.progress}>
                <div className={`${styles.step} ${step >= 1 ? styles.active : ''}`}>1. Plan</div>
                <div className={`${styles.step} ${step >= 2 ? styles.active : ''}`}>2. Details</div>
                <div className={`${styles.step} ${step >= 3 ? styles.active : ''}`}>3. Payment</div>
              </div>

              <form onSubmit={handleSubmit} className={styles.form}>
                {step === 1 && (
                  <div className={styles.stepContent}>
                    <h3>Select Your Membership</h3>
                    <div className={styles.planOptions}>
                      <label className={styles.planCard}>
                        <input type="radio" name="plan" value="monthly" defaultChecked />
                        <div className={styles.planDetails}>
                          <h4>Monthly Standard</h4>
                          <p className={styles.price}>$89 / mo</p>
                        </div>
                      </label>
                      <label className={styles.planCard}>
                        <input type="radio" name="plan" value="annual" />
                        <div className={styles.planDetails}>
                          <h4>Annual Elite</h4>
                          <p className={styles.price}>$799 / yr</p>
                        </div>
                      </label>
                    </div>
                    <Button variant="primary" onClick={() => setStep(2)}>CONTINUE</Button>
                  </div>
                )}

                {step === 2 && (
                  <div className={styles.stepContent}>
                    <h3>Personal Details</h3>
                    <div className={styles.inputGroup}>
                      <input type="text" placeholder="Full Name" required />
                      <input type="email" placeholder="Email Address" required />
                      <input type="tel" placeholder="Phone Number" required />
                      <input type="date" placeholder="Date of Birth" required />
                    </div>
                    <div className={styles.btnGroup}>
                      <Button variant="outline" onClick={() => setStep(1)}>BACK</Button>
                      <Button variant="primary" onClick={() => setStep(3)}>CONTINUE</Button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className={styles.stepContent}>
                    <h3>Payment Details</h3>
                    <div className={styles.inputGroup}>
                      <input type="text" placeholder="Cardholder Name" required />
                      <input type="text" placeholder="Card Number" required />
                      <div className={styles.row}>
                        <input type="text" placeholder="MM/YY" required />
                        <input type="text" placeholder="CVC" required />
                      </div>
                    </div>
                    <div className={styles.btnGroup}>
                      <Button variant="outline" onClick={() => setStep(2)}>BACK</Button>
                      <Button variant="primary" type="submit">COMPLETE SIGNUP</Button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Join;
