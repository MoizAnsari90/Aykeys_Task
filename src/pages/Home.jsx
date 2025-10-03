import Hero_section from "../components/Hero_Section";
import Header from "../components/Header";
import Service from "../components/Service";
import AboutUs from "../components/AboutUs";
import Install_Section from "../components/Install_Section";
import Reason from "../components/Reason";
import Blog from "../components/Blog";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div>
      <Header />
      <Hero_section />
      <Service />
      <AboutUs />
      <Install_Section />
      <Reason />
      <Blog />
      <Footer />

    </div>
  );
}

export default Home;
