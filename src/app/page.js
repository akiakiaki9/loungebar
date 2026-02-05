import InteriorCarousel from "./components/carousel/Carousel";
import Contacts from "./components/contacts/Contacts";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import MenuPreview from "./components/menu/Menu";
import Navbar from "./components/navbar/Navbar";
import RoomsPreview from "./components/rooms/Rooms";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Header />
      <MenuPreview />
      <InteriorCarousel />
      <RoomsPreview />
      <Contacts />
      <Footer />
    </div>
  );
};