import React, { useState } from 'react';
import Button from '../../components/Button';
import styles from './ContactCTA.module.css';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { Instagram } from '../../components/Icons';
import { motion, type Variants } from 'framer-motion';

const ContactCTA = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    program: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert('Enquiry sent successfully! We will contact you soon.');
    setFormData({ name: '', phone: '', email: '', program: '', message: '' });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1] 
      } 
    }
  };

  const infoItemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    },
    hover: { 
      backgroundColor: "rgba(32, 201, 120, 0.05)",
      x: 10,
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
      transition: { type: "spring", stiffness: 300, damping: 20 }
    }
  };

  const iconHoverVariants: Variants = {
    hidden: { scale: 0 },
    visible: { 
      scale: 1, 
      transition: { type: 'spring', stiffness: 200, damping: 15, delay: 0.5 } 
    },
    hover: { 
      rotate: [0, -15, 15, -15, 15, 0],
      scale: 1.1,
      backgroundColor: "rgba(32, 201, 120, 0.2)",
      borderColor: "rgba(32, 201, 120, 0.6)",
      transition: { duration: 0.5 }
    }
  };

  const formVariants: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut",
        delay: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.15
      } 
    }
  };

  const inputVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 300, damping: 24 } 
    }
  };

  return (
    <section className={`section-padding ${styles.contactSection}`}>
      <div className={`container ${styles.container}`}>
        
        <motion.div 
          className={styles.ctaInfo}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 variants={itemVariants} className={styles.title}>READY TO CHANGE YOUR VYBE?</motion.h2>
          <motion.p variants={itemVariants} className={styles.subtitle}>Your stronger version is waiting. Get in touch with us to start your journey today.</motion.p>
          
          <div className={styles.contactDetails}>
            <motion.div 
              variants={infoItemVariants} 
              className={styles.infoItem}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              style={{ padding: '15px', borderRadius: '12px', cursor: 'pointer', marginLeft: '-15px' }}
            >
              <motion.div variants={iconHoverVariants} className={styles.iconBox}><MapPin size={24} /></motion.div>
              <div>
                <h4>Location</h4>
                <p>123 Fitness Avenue, Iron District, City 10010</p>
              </div>
            </motion.div>
            
            <motion.div 
              variants={infoItemVariants} 
              className={styles.infoItem}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              style={{ padding: '15px', borderRadius: '12px', cursor: 'pointer', marginLeft: '-15px' }}
            >
              <motion.div variants={iconHoverVariants} className={styles.iconBox}><Phone size={24} /></motion.div>
              <div>
                <h4>Call Us</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </motion.div>
            
            <motion.div 
              variants={infoItemVariants} 
              className={styles.infoItem}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              style={{ padding: '15px', borderRadius: '12px', cursor: 'pointer', marginLeft: '-15px' }}
            >
              <motion.div variants={iconHoverVariants} className={styles.iconBox}><Mail size={24} /></motion.div>
              <div>
                <h4>Email Us</h4>
                <p>info@vybefitness.com</p>
              </div>
            </motion.div>
          </div>
          
          <motion.div variants={itemVariants} className={styles.socials}>
            <motion.a whileHover={{ y: -5, color: 'var(--green-main)' }} href="#" aria-label="Instagram"><Instagram size={28} /></motion.a>
            <motion.a whileHover={{ y: -5, color: 'var(--green-main)' }} href="#" aria-label="WhatsApp"><MessageCircle size={28} /></motion.a>
          </motion.div>

          <motion.div 
            variants={itemVariants} 
            className={styles.mapPlaceholder}
            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
          >
             {/* Map Placeholder */}
             <div className={styles.mapInner}>
               Google Maps Embed Placeholder
             </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className={styles.formContainer}
          variants={formVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ boxShadow: '0 20px 50px rgba(0,0,0,0.6)' }}
        >
          <motion.h3 variants={inputVariants} className={styles.formTitle}>SEND ENQUIRY</motion.h3>
          <motion.form onSubmit={handleSubmit} className={styles.form}>
            <motion.input 
              variants={inputVariants}
              whileFocus={{ scale: 1.02, borderColor: 'var(--green-main)' }}
              whileHover={{ scale: 1.01 }}
              type="text" 
              name="name" 
              placeholder="Your Name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
            <motion.input 
              variants={inputVariants}
              whileFocus={{ scale: 1.02, borderColor: 'var(--green-main)' }}
              whileHover={{ scale: 1.01 }}
              type="tel" 
              name="phone" 
              placeholder="Phone Number" 
              value={formData.phone} 
              onChange={handleChange} 
              required 
            />
            <motion.input 
              variants={inputVariants}
              whileFocus={{ scale: 1.02, borderColor: 'var(--green-main)' }}
              whileHover={{ scale: 1.01 }}
              type="email" 
              name="email" 
              placeholder="Email Address" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
            <motion.select 
              variants={inputVariants}
              whileFocus={{ scale: 1.02, borderColor: 'var(--green-main)' }}
              whileHover={{ scale: 1.01 }}
              name="program" 
              value={formData.program} 
              onChange={handleChange} 
              required
            >
              <option value="" disabled>Select Program of Interest</option>
              <option value="gym">General Gym Access</option>
              <option value="pt">Personal Training</option>
              <option value="strength">Strength Training</option>
              <option value="functional">Functional Fitness</option>
            </motion.select>
            <motion.textarea 
              variants={inputVariants}
              whileFocus={{ scale: 1.02, borderColor: 'var(--green-main)' }}
              whileHover={{ scale: 1.01 }}
              name="message" 
              placeholder="Your Message (Optional)" 
              rows={4} 
              value={formData.message} 
              onChange={handleChange} 
            ></motion.textarea>
            <motion.div 
              variants={inputVariants}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="primary" type="submit" className={styles.submitBtn} style={{ width: '100%' }}>SEND ENQUIRY</Button>
            </motion.div>
          </motion.form>
        </motion.div>

      </div>
    </section>
  );
};

export default ContactCTA;
