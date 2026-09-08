import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import AboutSection from '../sections/Home/About';
import Experience from '../sections/Home/Experience';
import Facilities from '../sections/Home/Facilities';

const About = () => {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="ABOUT VYBE" 
          subtitle="More than just a gym. A lifestyle shift."
          bgImage="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
        />
        <AboutSection />
        <Experience />
        <Facilities />
      </main>
      <Footer />
    </>
  );
};

export default About;
