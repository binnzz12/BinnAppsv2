function Header() {
  try {
    return (
      <header className="bg-white shadow-md sticky top-0 z-50" data-name="header" data-file="components/Header.js">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center shadow-lg">
                <div className="icon-zap text-xl text-white"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">BinnApps</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="index.html" className="text-gray-700 hover:text-[var(--primary-color)] transition-colors">Beranda</a>
              <a href="index.html#apps" className="text-gray-700 hover:text-[var(--primary-color)] transition-colors">Aplikasi</a>
              <a href="seller-register.html" className="text-gray-700 hover:text-[var(--primary-color)] transition-colors">Jadi Seller</a>
              <a href="reseller-register.html" className="text-gray-700 hover:text-[var(--primary-color)] transition-colors">Jadi Reseller</a>
            </nav>
            
            <a href="https://wa.me/628388413317?text=Halo%20AutoApp%20Store" target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center space-x-2">
              <div className="icon-message-circle text-lg"></div>
              <span>Chat WhatsApp</span>
            </a>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}