/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Experience from './components/Experience';
import MenuHighlights from './components/MenuHighlights';
import Ambience from './components/Ambience';
import Reviews from './components/Reviews';
import Reservation from './components/Reservation';
import Location from './components/Location';
import Footer from './components/Footer';
import OfferBanner from './components/OfferBanner';
import StickyReserve from './components/StickyReserve';

export default function App() {
  return (
    <div className="min-h-screen bg-aosa-beige font-sans selection:bg-aosa-accent selection:text-white">
      <OfferBanner />
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Experience />
        <MenuHighlights />
        <Ambience />
        <Reviews />
        <Reservation />
        <Location />
      </main>
      <Footer />
      <StickyReserve />
    </div>
  );
}
