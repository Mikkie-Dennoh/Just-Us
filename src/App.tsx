import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import TechStack from './sections/TechStack';
import Features from './sections/Features';
import UserJourney from './sections/UserJourney';
import ApiEndpoints from './sections/ApiEndpoints';
import Security from './sections/Security';
import SeoSection from './sections/SeoSection';
import Footer from './sections/Footer';

export default function App() {
  return (
    <div>
      <Navigation />
      <Hero />
      <TechStack />
      <Features />
      <UserJourney />
      <ApiEndpoints />
      <Security />
      <SeoSection />
      <Footer />
    </div>
  );
}
