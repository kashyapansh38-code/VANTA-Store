import Hero from "../components/home/Hero";
import TickerStrip from "../components/home/TickerStrip";
import FeaturedCollection from "../components/home/FeaturedCollection";
import NewDrop from "../components/home/NewDrop";
import BrandStory from "../components/home/BrandStory";
import Newsletter from "../components/home/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TickerStrip variant="dark" />
      <FeaturedCollection />
      <NewDrop />
      <BrandStory showLink />
      <TickerStrip variant="light" />
      <Newsletter />
    </>
  );
}