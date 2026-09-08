import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import TransformationsSection from '../sections/Home/Transformations';
import Quote from '../sections/Home/Quote';

const Transformations = () => {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="SUCCESS STORIES" 
          subtitle="Real people. Real results."
          bgImage="https://images.unsplash.com/photo-1526506118432-5dbbf7bc19e3?q=80&w=2000&auto=format&fit=crop"
        />
        <TransformationsSection />
        <Quote />
      </main>
      <Footer />
    </>
  );
};

export default Transformations;
