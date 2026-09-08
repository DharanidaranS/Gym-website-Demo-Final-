import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import ProgramsSection from '../sections/Home/ProgramsSection';
import Schedule from '../sections/Home/Schedule';

const Programs = () => {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="OUR PROGRAMS" 
          subtitle="Engineered for maximum results."
          bgImage="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2000&auto=format&fit=crop"
        />
        <ProgramsSection />
        <Schedule />
      </main>
      <Footer />
    </>
  );
};

export default Programs;
