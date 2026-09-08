import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import TestimonialsSection from '../sections/Home/TestimonialsSection';

const Reviews = () => {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="REVIEWS" 
          subtitle="Don't just take our word for it."
          bgImage="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000&auto=format&fit=crop"
        />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
};

export default Reviews;
