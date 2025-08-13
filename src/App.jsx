import { useState, useEffect } from 'react'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isVisible, setIsVisible] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    setIsMobileMenuOpen(false) // Close mobile menu when navigating
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h2 className="text-xl sm:text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors duration-300">BioTech Lab Solutions</h2>
            </div>
            
            {/* Desktop Navigation */}
            <ul className="hidden md:flex space-x-8">
              <li><button 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeSection === 'home' 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                }`}
                onClick={() => scrollToSection('home')}
              >
                Home
              </button></li>
              <li><button 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeSection === 'equipment' 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                }`}
                onClick={() => scrollToSection('equipment')}
              >
                Flow Cytometer
              </button></li>
              <li><button 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeSection === 'features' 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                }`}
                onClick={() => scrollToSection('features')}
              >
                Features
              </button></li>
              <li><button 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeSection === 'applications' 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                }`}
                onClick={() => scrollToSection('applications')}
              >
                Applications
              </button></li>
              <li><button 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeSection === 'contact' 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                }`}
                onClick={() => scrollToSection('contact')}
              >
                Contact
              </button></li>
            </ul>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
              <ul className="py-4 space-y-2">
                <li><button 
                  className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-all duration-300 ${
                    activeSection === 'home' 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                  }`}
                  onClick={() => scrollToSection('home')}
                >
                  Home
                </button></li>
                <li><button 
                  className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-all duration-300 ${
                    activeSection === 'equipment' 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                  }`}
                  onClick={() => scrollToSection('equipment')}
                >
                  Flow Cytometer
                </button></li>
                <li><button 
                  className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-all duration-300 ${
                    activeSection === 'features' 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                  }`}
                  onClick={() => scrollToSection('features')}
                >
                  Features
                </button></li>
                <li><button 
                  className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-all duration-300 ${
                    activeSection === 'applications' 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                  }`}
                  onClick={() => scrollToSection('applications')}
                >
                  Applications
                </button></li>
                <li><button 
                  className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-all duration-300 ${
                    activeSection === 'contact' 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                  }`}
                  onClick={() => scrollToSection('contact')}
                >
                  Contact
                </button></li>
              </ul>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Full Screen */}
      <section id="home" className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-700 to-indigo-800 text-white flex items-center justify-center relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className={`space-y-6 md:space-y-8 transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-[-100px] opacity-0'}`}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent text-center md:text-left">
                Advanced Flow Cytometry
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-blue-100 leading-relaxed text-center md:text-left">
                Revolutionary cell analysis and sorting technology for modern biotechnology laboratories
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button 
                  className="bg-white text-blue-600 px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg text-base sm:text-lg"
                  onClick={() => scrollToSection('equipment')}
                >
                  Learn More
                </button>
                <button 
                  className="border-2 border-white/50 text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm text-base sm:text-lg"
                  onClick={() => scrollToSection('contact')}
                >
                  Get Quote
                </button>
              </div>
            </div>
            <div className={`flex justify-center transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-[100px] opacity-0'}`}>
              <div className="relative group">
                <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 sm:p-10 md:p-12 w-72 h-64 sm:w-80 sm:h-72 md:w-96 md:h-80 flex items-center justify-center border border-white/30 shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:bg-white/30">
                  <div className="text-center">
                    <div className="text-6xl sm:text-7xl md:text-8xl mb-4 sm:mb-6 animate-bounce">🔬</div>
                    <div className="text-2xl sm:text-3xl font-bold mb-2 animate-pulse">FC-3000</div>
                    <div className="text-blue-100 text-base sm:text-lg">Flow Cytometer</div>
                  </div>
                </div>
                {/* Floating particles */}
                <div className="absolute -top-4 -right-4 w-4 h-4 bg-yellow-300 rounded-full animate-ping"></div>
                <div className="absolute -bottom-4 -left-4 w-3 h-3 bg-green-300 rounded-full animate-ping delay-500"></div>
                <div className="absolute top-1/2 -right-8 w-2 h-2 bg-red-300 rounded-full animate-ping delay-1000"></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section id="equipment" className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">FC-3000 Flow Cytometer</h2>
            <p className="text-lg sm:text-xl text-gray-600">High-performance cell analysis and sorting equipment for precision research</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Advanced Cell Analysis Technology</h3>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                The FC-3000 is a state-of-the-art flow cytometer designed for high-throughput cell analysis, sorting, and characterization. This advanced equipment provides multi-parameter analysis with exceptional sensitivity and sorting precision for research and clinical applications.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 sm:p-6 rounded-xl border border-blue-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  <div className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Laser Lines</div>
                  <div className="text-blue-600 text-base sm:text-lg font-bold">4-6 configurable</div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 sm:p-6 rounded-xl border border-green-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  <div className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Detection Channels</div>
                  <div className="text-green-600 text-base sm:text-lg font-bold">Up to 18 parameters</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 sm:p-6 rounded-xl border border-purple-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  <div className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Sorting Speed</div>
                  <div className="text-purple-600 text-base sm:text-lg font-bold">Up to 70,000 cells/sec</div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 sm:p-6 rounded-xl border border-orange-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  <div className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Sample Flow Rate</div>
                  <div className="text-orange-600 text-base sm:text-lg font-bold">1-60 μL/min</div>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 sm:p-6 rounded-xl border border-red-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  <div className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Sorting Purity</div>
                  <div className="text-red-600 text-base sm:text-lg font-bold">&gt;98%</div>
                </div>
                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 sm:p-6 rounded-xl border border-indigo-200 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  <div className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Cell Size Range</div>
                  <div className="text-indigo-600 text-base sm:text-lg font-bold">0.5-50 μm</div>
                </div>
              </div>
            </div>
            <div className="flex justify-center order-1 lg:order-2 mb-8 lg:mb-0">
              <div className="relative group">
                <div className="bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-3xl p-8 sm:p-10 md:p-12 w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex flex-col items-center justify-center text-white shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-3xl">
                  <div className="text-7xl sm:text-8xl md:text-9xl mb-4 sm:mb-6 animate-pulse">🔬</div>
                  <div className="text-3xl sm:text-4xl font-bold mb-3">FC-3000</div>
                  <div className="text-center text-blue-100 text-base sm:text-lg">
                    <div>Advanced Flow Cytometer</div>
                    <div className="text-sm mt-2 opacity-80">Multi-Parameter Analysis</div>
                  </div>
                </div>
                {/* Animated rings */}
                <div className="absolute inset-0 rounded-3xl border-4 border-white/20 animate-spin-slow"></div>
                <div className="absolute inset-2 rounded-3xl border-2 border-white/10 animate-spin-slow-reverse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Key Features</h2>
            <p className="text-lg sm:text-xl text-gray-600">Discover what makes our flow cytometer stand out</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 animate-bounce">⚡</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">High-Speed Sorting</h3>
              <p className="text-gray-600 text-sm sm:text-base">Advanced droplet deflection technology enables sorting at up to 70,000 cells per second with exceptional purity.</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 animate-pulse">🎯</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Multi-Parameter Analysis</h3>
              <p className="text-gray-600 text-sm sm:text-base">Simultaneous detection of up to 18 parameters including fluorescence, scatter, and time-of-flight measurements.</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 animate-bounce delay-300">🔬</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Advanced Optics</h3>
              <p className="text-gray-600 text-sm sm:text-base">High-quality optical filters and detectors ensure optimal signal-to-noise ratio and minimal spectral overlap.</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 animate-pulse delay-500">💻</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Smart Software</h3>
              <p className="text-gray-600 text-sm sm:text-base">Intuitive analysis software with automated compensation, gating strategies, and advanced statistical tools.</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 animate-bounce delay-700">🔄</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Automated Calibration</h3>
              <p className="text-gray-600 text-sm sm:text-base">Built-in calibration beads and automated alignment systems ensure consistent performance and minimal downtime.</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 animate-pulse delay-1000">🛡️</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Safety Features</h3>
              <p className="text-gray-600 text-sm sm:text-base">Biohazard containment systems, UV sterilization, and automated cleaning protocols for safe operation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section id="applications" className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Applications</h2>
            <p className="text-lg sm:text-xl text-gray-600">Versatile flow cytometry for diverse scientific applications</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 sm:p-8 rounded-2xl border border-blue-200 hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2">
              <h3 className="text-lg sm:text-xl font-bold text-blue-900 mb-4 sm:mb-6">Immunology Research</h3>
              <ul className="space-y-2 sm:space-y-3 text-blue-800 text-sm sm:text-base">
                <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>T-cell subset analysis</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>B-cell differentiation</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>Cytokine profiling</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>Immune cell activation</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 sm:p-8 rounded-2xl border border-green-200 hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2">
              <h3 className="text-lg sm:text-xl font-bold text-green-900 mb-4 sm:mb-6">Cancer Research</h3>
              <ul className="space-y-2 sm:space-y-3 text-green-800 text-sm sm:text-base">
                <li className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>Cancer stem cell isolation</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>Drug resistance studies</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>Apoptosis analysis</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>Cell cycle profiling</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 sm:p-8 rounded-2xl border border-purple-200 hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2">
              <h3 className="text-lg sm:text-xl font-bold text-purple-900 mb-4 sm:mb-6">Stem Cell Biology</h3>
              <ul className="space-y-2 sm:space-y-3 text-purple-800 text-sm sm:text-base">
                <li className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>Pluripotency markers</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>Differentiation tracking</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>Cell sorting for culture</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>Quality assessment</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 sm:p-8 rounded-2xl border border-orange-200 hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2">
              <h3 className="text-lg sm:text-xl font-bold text-orange-900 mb-4 sm:mb-6">Clinical Diagnostics</h3>
              <ul className="space-y-2 sm:space-y-3 text-orange-800 text-sm sm:text-base">
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Blood cell counting</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Leukemia diagnosis</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>HIV monitoring</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Transplant monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Contact Us</h2>
            <p className="text-lg sm:text-xl text-gray-600">Get in touch for more information about our flow cytometer</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Get in Touch</h3>
              <p className="text-base sm:text-lg text-gray-600">
                Interested in our flow cytometry equipment? Contact our team for more information, pricing, and technical support.
              </p>
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center space-x-4 p-3 sm:p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <span className="text-2xl sm:text-3xl">📧</span>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">info@biotechlabs.com</span>
                </div>
                <div className="flex items-center space-x-4 p-3 sm:p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <span className="text-2xl sm:text-3xl">📞</span>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-4 p-3 sm:p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <span className="text-2xl sm:text-3xl">🏢</span>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">123 Science Park Dr, Biotech City, BC 12345</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-2xl border border-gray-100 hover:shadow-3xl transition-all duration-500 order-1 lg:order-2">
              <form className="space-y-4 sm:space-y-6">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    required 
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-base sm:text-lg"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    required 
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-base sm:text-lg"
                  />
                </div>
                <div>
                  <input 
                    type="text" 
                    placeholder="Organization" 
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-base sm:text-lg"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Message" 
                    rows="4" 
                    required 
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-300 text-base sm:text-lg"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 sm:py-4 px-6 sm:px-8 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-base sm:text-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8 sm:mb-12">
            <div>
              <h4 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-blue-400">BioTech Lab Solutions</h4>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">Advancing biotechnology through innovative laboratory equipment and solutions.</p>
            </div>
            <div>
              <h4 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-blue-400">Quick Links</h4>
              <ul className="space-y-2 sm:space-y-3">
                <li><button onClick={() => scrollToSection('equipment')} className="text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-x-2 text-sm sm:text-base">Equipment</button></li>
                <li><button onClick={() => scrollToSection('features')} className="text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-x-2 text-sm sm:text-base">Features</button></li>
                <li><button onClick={() => scrollToSection('applications')} className="text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-x-2 text-sm sm:text-base">Applications</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-x-2 text-sm sm:text-base">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-blue-400">Follow Us</h4>
              <div className="flex space-x-4 sm:space-x-6">
                <span className="text-2xl sm:text-3xl cursor-pointer hover:text-blue-400 transition-all duration-300 transform hover:scale-125">🔗</span>
                <span className="text-2xl sm:text-3xl cursor-pointer hover:text-blue-400 transition-all duration-300 transform hover:scale-125">📘</span>
                <span className="text-2xl sm:text-3xl cursor-pointer hover:text-blue-400 transition-all duration-300 transform hover:scale-125">🐦</span>
                <span className="text-2xl sm:text-3xl cursor-pointer hover:text-blue-400 transition-all duration-300 transform hover:scale-125">📷</span>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 sm:pt-8 text-center">
            <p className="text-gray-400 text-sm sm:text-base">&copy; 2024 BioTech Lab Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
