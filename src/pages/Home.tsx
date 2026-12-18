import Hero from '../components/Hero';
import Home2 from './Home2';
// import About from '../components/About';
// import Services from '../components/Services';

export default function Home() {
    return (
        <>
            <section id="home" className="w-full">
                <Hero />
            </section>
            <section id="home" className="w-full">
                <Home2 />
            </section>

            {/* <section id="about" className="w-full">
                <About />
            </section>

            <section id="our-services" className="w-full py-12 px-4 max-w-7xl mx-auto">
                <Services />
            </section> */}
        </>
    );
}