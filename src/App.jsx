import { useState } from 'react';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

import {
  navLinks,
  heroData,
  aboutData,
  skillsData,
  learningList,
  projectsData,
  contactData,
  footerData,
} from './data';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`${darkMode ? 'dark' : ''} bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-body font-normal antialiased transition-colors duration-300`}
    >
      <Navbar
        links={navLinks}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
      />
      <Hero
        eyebrow={heroData.eyebrow}
        title={heroData.title}
        description={heroData.description}
      />
      <main>
        <About short={aboutData.short} full={aboutData.full} />
        <Skills skills={skillsData} learning={learningList} />
        <Projects projects={projectsData} />
        <Contact
          intro={contactData.intro}
          email={contactData.email}
          campus={contactData.campus}
          regNo={contactData.regNo}
        />
      </main>
      <Footer
        name={footerData.name}
        regNo={footerData.regNo}
        campus={footerData.campus}
        campusLine2={footerData.campusLine2}
      />
    </div>
  );
}

export default App;
