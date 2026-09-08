import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import BmiCalculatorSection from '../sections/Home/BmiCalculator';

const BmiCalculator = () => {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="BMI CALCULATOR" 
          subtitle="Know where you stand."
          bgImage="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2000&auto=format&fit=crop"
        />
        <BmiCalculatorSection />
      </main>
      <Footer />
    </>
  );
};

export default BmiCalculator;
