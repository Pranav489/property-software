import BuilderSpotlight from "@/components/Home/BuilderSpotlight";
import FAQ from "@/components/Home/FAQ";
import FeaturedProperties from "@/components/Home/FeaturedProperties";
import HeroSlider from "@/components/Home/HeroSlider";
import HowItWorks from "@/components/Home/HowItWorks";
import LatestNews from "@/components/Home/LatestNews";
import PropertyCategories from "@/components/Home/PropertyCategories";
import PropertyTypeHighlights from "@/components/Home/PropertyTypeHighlights";
import RoleBasedCTA from "@/components/Home/RoleBasedCTA";
import StatsCounter from "@/components/Home/StatsCounter";
import Testimonials from "@/components/Home/Testimonials";
import TrendingLocations from "@/components/Home/TrendingLocations";

export default function Home() {
  return (
    <div>
      <HeroSlider />
      <PropertyCategories />
      <FeaturedProperties />
      <RoleBasedCTA />
      <HowItWorks />
      <TrendingLocations />
      <BuilderSpotlight />
      <PropertyTypeHighlights />
      <Testimonials />
      <StatsCounter />
      <LatestNews />
      <FAQ />
      {/* Rest of your homepage sections */}
    </div>
  )
}