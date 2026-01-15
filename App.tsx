
import React, { useState, useCallback } from 'react';
import { Language, View } from './types';
import Header from './components/Header';
import Home from './components/Home';
import Introduction from './components/Introduction';
import InstitutionList from './components/InstitutionList';
import Routes from './components/Routes';
import { SCHOOLS, MASJIDS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [language, setLanguage] = useState<Language>('en');

  const handleNavigate = useCallback((view: View) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => (prev === 'en' ? 'ur' : 'en'));
  }, []);

  const renderContent = () => {
    switch (currentView) {
      case View.INTRO:
        return <Introduction language={language} />;
      case View.SCHOOLS:
        return <InstitutionList title={{ en: "Schools", ur: "سکول" }} data={SCHOOLS} language={language} />;
      case View.MASJIDS:
        return <InstitutionList title={{ en: "Masjids", ur: "مساجد" }} data={MASJIDS} language={language} />;
      case View.ROUTES:
        return <Routes language={language} />;
      case View.HOME:
      default:
        return <Home onNavigate={handleNavigate} language={language} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${language === 'ur' ? 'rtl urdu-font' : 'ltr'}`} dir={language === 'ur' ? 'rtl' : 'ltr'}>
      <Header 
        currentView={currentView} 
        onNavigate={handleNavigate} 
        language={language} 
        toggleLanguage={toggleLanguage} 
      />
      <main className="flex-grow">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {renderContent()}
        </div>
      </main>

      <footer className="pb-24 pt-8 text-center border-t border-slate-100 bg-white">
        <p className="text-slate-400 text-sm italic">
          {language === 'en' ? 'Made by Huzaifa Abbasi' : 'حذیفہ عباسی کی تخلیق'}
        </p>
      </footer>
      
      {/* Persistent Bottom Navigation for Mobile Feel */}
      {currentView !== View.HOME && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-3 flex justify-center shadow-lg z-50">
          <button 
            onClick={() => handleNavigate(View.HOME)}
            className="bg-emerald-600 text-white px-8 py-2 rounded-full font-bold active:scale-95 transition-transform"
          >
            {language === 'en' ? 'Back to Home' : 'ہوم پر واپس جائیں'}
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
