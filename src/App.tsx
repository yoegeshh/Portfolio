import { useState } from 'react';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';

const tabs = [
  { id: 'about', label: 'About Me', component: About },
  { id: 'skills', label: 'Skills', component: Skills },
  { id: 'education', label: 'Education', component: Education },
  { id: 'projects', label: 'Projects', component: Projects },
  { id: 'contact', label: 'Contact', component: Contact },
];

function App() {
  const [activeTab, setActiveTab] = useState('about');

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || About;

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Rahul Kumar</h1>
              <p className="text-blue-600 font-medium">Full Stack Developer</p>
            </div>
            
            {/* Navigation Tabs */}
            <nav className="flex space-x-1 bg-gray-50 rounded-lg p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="transition-all duration-500 ease-in-out">
          <ActiveComponent />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600">© 2025 yoegesh. All rights reserved.</p>
            <p className="text-blue-600 mt-2">Built with React & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;