import React, { useEffect } from 'react';

// Import Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Programs from './components/Programs';
import Trainers from './components/Trainers';
import Schedule from './components/Schedule';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
    // Ensure smooth scroll applies if not already in index.css
    useEffect(() => {
        document.documentElement.style.scrollBehavior = 'smooth';
    }, []);

    return (
        <div className="min-h-screen bg-background text-textprimary font-sans selection:bg-accent selection:text-white">
            <Navbar />
            <main>
                <Hero />
                <Stats />
                <Programs />
                <Trainers />
                <Schedule />
                <Pricing />
                <Testimonials />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

export default App;
