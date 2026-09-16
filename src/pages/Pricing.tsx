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
        />
        <PricingSection />
        <Faq />
      </main>
      <Footer />
    </>
  );
};

export default Pricing;
