function PopularApps() {
  try {
    const apps = [
      { name: 'Spotify Premium', price: 'Rp 17.500', originalPrice: 'Rp 25.000', discount: '30%', period: '/bulan', icon: 'music', color: 'bg-green-500' },
      { name: 'Netflix', price: 'Rp 35.000', originalPrice: 'Rp 50.000', discount: '30%', period: '/bulan', icon: 'tv', color: 'bg-red-500' },
      { name: 'Canva Pro', price: 'Rp 24.500', originalPrice: 'Rp 35.000', discount: '30%', period: '/bulan', icon: 'palette', color: 'bg-blue-500' },
      { name: 'ChatGPT Plus', price: 'Rp 52.500', originalPrice: 'Rp 75.000', discount: '30%', period: '/bulan', icon: 'bot', color: 'bg-purple-500' },
      { name: 'Microsoft 365', price: 'Rp 42.000', originalPrice: 'Rp 60.000', discount: '30%', period: '/bulan', icon: 'briefcase', color: 'bg-orange-500' },
      { name: 'YouTube Premium', price: 'Rp 21.000', originalPrice: 'Rp 30.000', discount: '30%', period: '/bulan', icon: 'play-circle', color: 'bg-rose-500' }
    ];

    return (
      <section id="apps" className="py-20 bg-[var(--bg-light)]" data-name="popular-apps" data-file="components/PopularApps.js">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Aplikasi Premium Populer</h2>
            <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
              Pilih dari berbagai aplikasi premium terbaik dengan harga terjangkau
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {apps.map((app, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-lg ${app.color} flex items-center justify-center`}>
                    <div className={`icon-${app.icon} text-2xl text-white`}></div>
                  </div>
                  <span className="px-3 py-1 bg-orange-500 text-white rounded-full text-sm font-bold animate-pulse">
                    -{app.discount}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-2">{app.name}</h3>
                <div className="mb-4">
                  <div className="flex items-baseline">
                    <span className="text-3xl font-bold text-[var(--primary-color)]">{app.price}</span>
                    <span className="text-[var(--text-muted)] ml-1">{app.period}</span>
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm text-gray-400 line-through">{app.originalPrice}</span>
                    <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded font-semibold">HEMAT30</span>
                  </div>
                </div>
                
                <a href={`https://wa.me/628388413317?text=Halo%20AutoApp%20Store,%20saya%20ingin%20beli%20${app.name}`} target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center flex items-center justify-center space-x-2">
                  <div className="icon-shopping-cart text-lg"></div>
                  <span>Beli Sekarang</span>
                </a>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <a href="catalog.html" className="btn-outline inline-flex items-center space-x-2">
              <span>Lihat Semua Aplikasi</span>
              <div className="icon-arrow-right text-lg"></div>
            </a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('PopularApps component error:', error);
    return null;
  }
}