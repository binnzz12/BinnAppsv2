function SellerCTA() {
  try {
    return (
      <section className="py-20 gradient-neon" data-name="seller-cta" data-file="components/SellerCTA.js">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Gabung Jadi Bagian BinnApps!</h2>
              <p className="text-xl text-purple-100">
                Raih penghasilan tambahan dengan menjadi seller atau reseller kami
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-2xl p-8 hover:scale-105 transition-transform">
                <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mb-6 mx-auto">
                  <div className="icon-store text-3xl text-purple-600"></div>
                </div>
                <h3 className="text-2xl font-bold text-center mb-4 text-[var(--text-dark)]">Jadi Seller</h3>
                <ul className="space-y-3 mb-8 text-[var(--text-muted)]">
                  <li className="flex items-start space-x-2">
                    <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                    <span>Jual produk/layanan Anda sendiri</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                    <span>Pembayaran realtime langsung masuk</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                    <span>Kelola produk dengan mudah</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                    <span>Gratis tanpa biaya pendaftaran</span>
                  </li>
                </ul>
                <a href="seller-register.html" className="btn-primary w-full text-center block">
                  Daftar Seller
                </a>
              </div>
              
              <div className="bg-white rounded-2xl shadow-2xl p-8 hover:scale-105 transition-transform">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6 mx-auto">
                  <div className="icon-users text-3xl text-blue-600"></div>
                </div>
                <h3 className="text-2xl font-bold text-center mb-4 text-[var(--text-dark)]">Jadi Reseller</h3>
                <ul className="space-y-3 mb-8 text-[var(--text-muted)]">
                  <li className="flex items-start space-x-2">
                    <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                    <span>Harga khusus untuk reseller</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                    <span>Dashboard tracking penjualan</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                    <span>Komisi menarik setiap transaksi</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                    <span>Perlu persetujuan developer</span>
                  </li>
                </ul>
                <a href="reseller-register.html" className="btn-primary w-full text-center block">
                  Daftar Reseller
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('SellerCTA component error:', error);
    return null;
  }
}