// src/App.tsx
import React, { useEffect } from "react";
import { Switch, Route, useLocation } from "react-router-dom";

// --- Components ---
import Header from "./components/Header";
import Footer from "./components/Footer";
import ContactForm from "./components/sections/ContactForm"; 

// --- Pages ---
import Home from "./pages/Home";
import Challenges from "./pages/Challenges";
import ServicesPage from "./pages/Services";

// ✅ Import Portfolio & The New Project Detail Page
import Portfolio from "./pages/portfolio/Portfolio";
import ProjectDetail from "./pages/portfolio/ProjectDetail"; 

// --- Sections ---
import Industries from "./components/sections/Industries";
// import CaseStudies from "./components/sections/CaseStudies";
import About from "./components/sections/AboutUs/index"; 

const App: React.FC = () => {
  const { pathname } = useLocation();

  // ✅ Scroll to top whenever the route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />

      {/* === PAGE CONTENT === */}
      <main>
        <Switch>
          {/* === MAIN HOME PAGE === */}
          <Route exact path="/" component={Home} />

          {/* Home with Scroll Target */}
          <Route
            exact
            path="/go/:section"
            render={({ match }) => (
              <Home scrollTo={match.params.section} />
            )}
          />

          {/* === SEPARATE PAGES === */}
          <Route exact path="/challenges" component={Challenges} />
          <Route exact path="/services" component={ServicesPage} />
          
          {/* ✅ PORTFOLIO ROUTES */}
          {/* 1. Main List of Projects */}
          <Route exact path="/portfolio" component={Portfolio} />
          {/* 2. Dynamic Project Details (e.g., /portfolio/automotive) */}
          <Route exact path="/portfolio/:slug" component={ProjectDetail} />
          
          {/* Standalone sections */}
          <Route exact path="/about" component={About} />
          <Route exact path="/industries" component={Industries} />
        </Switch>
      </main>

      {/* === GLOBAL CONTACT FORM === */}
      <div id="contact-us">
        <ContactForm />
      </div>

      {/* === FOOTER === */}
      <Footer />
    </>
  );
};

export default App;