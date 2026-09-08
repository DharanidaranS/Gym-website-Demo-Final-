import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import GallerySection from '../sections/Home/GallerySection';

const Gallery = () => {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="GALLERY" 
          subtitle="Take a look inside VYBE."
          bgImage="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2000&auto=format&fit=crop"
        />
        <GallerySection />
      </main>
      <Footer />
    </>
  );
};

export default Gallery;
