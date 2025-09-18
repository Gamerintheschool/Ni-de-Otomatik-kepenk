import React, { useState, useEffect } from "react";
import "./App.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { ServicesPage } from "./components/ServicesPage";
import { TestimonialsPage } from "./components/TestimonialsPage";
import { ContactPage } from "./components/ContactPage";

function App() {
  const [currentPage, setCurrentPage] = useState('/');

  const handleNavigation = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case '/':
        return <HomePage onNavigate={handleNavigation} />;
      case '/services':
        return <ServicesPage onNavigate={handleNavigation} />;
      case '/testimonials':
        return <TestimonialsPage onNavigate={handleNavigation} />;
      case '/contact':
        return <ContactPage onNavigate={handleNavigation} />;
      default:
        return <HomePage onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="App">
      <Header currentPage={currentPage} onNavigate={handleNavigation} />
      <main className="min-h-screen">
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigation} />
    </div>
  );
}

export default App;