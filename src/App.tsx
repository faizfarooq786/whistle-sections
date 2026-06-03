import HeroSection from './components/HeroSection/HeroSection'
import ResultsSection from './components/ResultsSection/ResultsSection'
import HappySmilers from './components/HappySmilers/HappySmilers'
import FaqSection from './components/FaqSection/FaqSection'

/**
 * Whistle assessment — landing-page sections recreated from Figma:
 *  1. Hero                  (navbar, banner, headline, lead form)
 *  2. Results You'll Love   (before/after cards, JSONPlaceholder API)
 *  3. Happy Smilers!        (testimonial cards, JSONPlaceholder API + hover)
 *  4. Got Questions? (FAQ)  (accordion interaction, local JSON)
 */
export default function App() {
  return (
    <main>
      <HeroSection />
      <ResultsSection />
      <HappySmilers />
      <FaqSection />
    </main>
  )
}
