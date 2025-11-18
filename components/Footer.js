function Footer() {
  try {
    return (
      <footer className="bg-gray-900 text-white py-12" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                  <div className="icon-zap text-xl text-white"></div>
                </div>
                <span className="text-2xl font-bold">BinnApps</span>
              </div>
              <p className="text-gray-400 mb-4">
                Marketplace aplikasi premium dengan sistem pembayaran realtime. Jadi seller & reseller, raih untung maksimal!
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-[var(--primary-color)] flex items-center justify-center transition-colors">
                  <div className="icon-instagram text-lg"></div>
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-[var(--primary-color)] flex items-center justify-center transition-colors">
                  <div className="icon-twitter text-lg"></div>
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-[var(--primary-color)] flex items-center justify-center transition-colors">
                  <div className="icon-facebook text-lg"></div>
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Link Cepat</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-[var(--primary-color)] transition-colors">Beranda</a></li>
                <li><a href="#apps" className="hover:text-[var(--primary-color)] transition-colors">Aplikasi</a></li>
                <li><a href="#how" className="hover:text-[var(--primary-color)] transition-colors">Cara Kerja</a></li>
                <li><a href="#testimonials" className="hover:text-[var(--primary-color)] transition-colors">Testimoni</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Kontak</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center space-x-2">
                  <div className="icon-message-circle text-lg text-[var(--primary-color)]"></div>
                  <span>WhatsApp: +62 838-8413-317</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="icon-wallet text-lg text-[var(--primary-color)]"></div>
                  <span>DANA: 0838-8413-317</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="icon-mail text-lg text-[var(--primary-color)]"></div>
                  <span>ytbintang4@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 BinnApps. All rights reserved.</p>
            <a href="developer-login.html" className="text-xs text-gray-600 hover:text-gray-500 mt-2 inline-block">Dev</a>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}