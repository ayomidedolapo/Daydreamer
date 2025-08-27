import Navbar from "@/components/Navbar";
import PopUp10AnsLaRosee from "../components/PopUp10AnsLaRosee";
import NomineesSection from "@/components/nominees-section";
import WinnersSection from "@/components/winners-section";
import AcademySection from "@/components/academy-section";
import CollectionsSection from "@/components/collections-section";
import ShuffleSection from "@/components/shuffle-section";
import DirectoryTable from "@/components/directory-table";
import BlogSection from "@/components/blog-section";
import ProductShowcaseSection from "@/components/product-showcase-section";
import CallToActionSection from "@/components/call-to-action-section";
import Footer from "@/components/footer";
import BottomNavigationBar from "@/components/bottom-navigation-bar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <PopUp10AnsLaRosee />
      <NomineesSection />
      <WinnersSection />
      <AcademySection />
      <CollectionsSection />
      <ShuffleSection />
      <DirectoryTable />
      <BlogSection />
      <ProductShowcaseSection />
      <CallToActionSection />
      <Footer />
      <BottomNavigationBar />
      {/* Rest of your page content */}
    </div>
  );
}
