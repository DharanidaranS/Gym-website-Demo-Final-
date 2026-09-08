import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import PricingSection from '../sections/Home/PricingSection';
import Faq from '../sections/Home/Faq';

const Pricing = () => {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="MEMBERSHIPS" 
          subtitle="Invest in your strongest self."
          bgImage="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2000&auto=format&fit=crop"
        />
        <PricingSection />
        <Faq />
      </main>
      <Footer />
    </>
  );
};

export default Pricing;
