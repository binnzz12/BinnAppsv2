function Hero() {
  try {
    return (
      <section id="home" className="gradient-bg py-20" data-name="hero" data-file="components/Hero.js">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm font-semibold">
                💎 Platform Jual Beli Aplikasi Premium
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Marketplace Aplikasi Premium <br/>dengan Sistem Realtime! ⚡
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-purple-100">
              Pembayaran DANA Langsung Masuk! Transaksi Realtime.<br/>
              Jadi Seller & Reseller, Raih Untung Maksimal! 💰
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
              <a href="#apps" className="btn-primary bg-white text-[var(--primary-color)] hover:bg-gray-100 flex items-center space-x-2 shadow-2xl">
                <div className="icon-shopping-cart text-lg"></div>
                <span>Beli Sekarang</span>
              </a>
              <a href="seller-register.html" className="btn-outline border-white text-white hover:bg-white hover:text-[var(--primary-color)]">
                Daftar Seller
              </a>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="icon-check-circle text-lg"></div>
                <span>Spotify Premium</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="icon-check-circle text-lg"></div>
                <span>Netflix</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="icon-check-circle text-lg"></div>
                <span>Canva Pro</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="icon-check-circle text-lg"></div>
                <span>ChatGPT Plus</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="icon-check-circle text-lg"></div>
                <span>Microsoft 365</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}