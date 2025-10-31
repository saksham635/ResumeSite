import HeroSection from "../HeroSection";
import profilePhoto from "@assets/photo_1761936488801.jpg";

export default function HeroSectionExample() {
  return (
    <HeroSection
      name="Saksham"
      title="Data Scientist"
      email="saksham635automobile@gmail.com"
      phone="620783462"
      location="Jalandhar, Punjab, India"
      linkedinUrl="https://linkedin.com"
      photoUrl={profilePhoto}
      onDownloadResume={() => console.log("Download resume triggered")}
    />
  );
}
