import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import TrainersSection from '../sections/Home/TrainersSection';

const Trainers = () => {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="OUR COACHES" 
          subtitle="Learn from the best."
          bgImage="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2000&auto=format&fit=crop"
        />
        <TrainersSection />
      </main>
      <Footer />
    </>
  );
};

export default Trainers;
