import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import ContactCTA from '../sections/Home/ContactCTA';

const Contact = () => {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="CONTACT US" 
          subtitle="We are here to help."
          bgImage="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
        />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
};

export default Contact;
