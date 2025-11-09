import Container from "@/shared/Container/Container";
import Footer from "@/shared/Footer/Footer";
import Navbar from "@/shared/Navbar/Navbar";
import SectionOne from "../components/SectionOne";
import SectionThree from "../components/SectionThree";
import SectionTwo from "../components/SectionTwo";

const Home = () => {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <Container>
        <main>
          <SectionOne />
          <SectionTwo />
          <SectionThree />
        </main>
      </Container>
      <Footer />
    </>
  );
};

export default Home;
