function Features() {
  try {
    const features = [
      {
        icon: 'zap',
        title: 'Otomatis 100%',
        description: 'Semua proses dari pemesanan hingga pengiriman akun dilakukan otomatis tanpa perlu admin'
      },
      {
        icon: 'clock',
        title: 'Instan & Cepat',
        description: 'Dapatkan akun premium Anda dalam hitungan menit setelah pembayaran terverifikasi'
      },
      {
        icon: 'shield-check',
        title: 'Aman & Terpercaya',
        description: 'Transaksi aman dengan enkripsi data dan sistem pembayaran terverifikasi'
      },
      {
        icon: 'credit-card',
        title: 'Pembayaran via DANA',
        description: 'Bayar langsung ke DANA admin, proses verifikasi otomatis dan cepat'
      },
      {
        icon: 'headphones',
        title: 'Support 24/7',
        description: 'Bot WhatsApp siap membantu Anda kapan saja dengan respons cepat'
      },
      {
        icon: 'star',
        title: 'Harga Terjangkau',
        description: 'Dapatkan aplikasi premium dengan harga terbaik dan promo menarik'
      }
    ];

    return (
      <section className="py-20 bg-white" data-name="features" data-file="components/Features.js">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Kenapa Pilih AutoApp Store?</h2>
            <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
              Platform terpercaya dengan sistem otomatis yang memudahkan Anda mendapatkan aplikasi premium
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 hover:scale-105 transition-transform">
                <div className="w-14 h-14 rounded-lg bg-[var(--bg-light)] flex items-center justify-center mb-4">
                  <div className={`icon-${feature.icon} text-2xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-[var(--text-muted)]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}