import HeroSection from "./sections/HeroSection";
import CoreFeaturesSection from "./sections/CoreFeaturesSection";
import PersonalizedTrainingSection from "./sections/PersonalizedTrainingSection";
import AIDietSection from "./sections/AIDietSection";
import FooterSection from "./sections/FooterSection";

const HomePage = () => {
    return (
        <>
            <HeroSection />
            <CoreFeaturesSection />
            <PersonalizedTrainingSection />
            <AIDietSection />
            <FooterSection />
        </>
    );
};

export default HomePage;
