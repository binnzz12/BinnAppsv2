function SellerForm() {
  try {
    const [formData, setFormData] = React.useState({
      nama: '',
      alamat: '',
      gmail: '',
      umur: '',
      deskripsi: ''
    });

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      
      const message = `*PENDAFTARAN SELLER BARU*%0A%0A` +
        `Nama: ${formData.nama}%0A` +
        `Alamat: ${formData.alamat}%0A` +
        `Gmail: ${formData.gmail}%0A` +
        `Umur: ${formData.umur}%0A` +
        `Deskripsi Produk: ${formData.deskripsi}`;
      
      window.location.href = `https://wa.me/6285330105729?text=${message}`;
    };

    return (
      <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50 min-h-screen" data-name="seller-form" data-file="components/SellerForm.js">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Daftar Jadi Seller
            </h1>
            <p className="text-lg text-gray-600">
              Bergabung dengan BinnApps dan mulai jual aplikasi premium Anda sendiri
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  name="nama"
                  value={formData.nama}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Alamat</label>
                <textarea
                  name="alamat"
                  value={formData.alamat}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Masukkan alamat lengkap Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Gmail</label>
                <input
                  type="email"
                  name="gmail"
                  value={formData.gmail}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="email@gmail.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Umur</label>
                <input
                  type="number"
                  name="umur"
                  value={formData.umur}
                  onChange={handleChange}
                  required
                  min="17"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Minimal 17 tahun"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Deskripsi Produk/Layanan</label>
                <textarea
                  name="deskripsi"
                  value={formData.deskripsi}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Jelaskan produk atau layanan yang ingin Anda jual"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <div className="icon-send text-xl"></div>
                <span>Kirim & Hubungi Admin</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('SellerForm component error:', error);
    return null;
  }
}