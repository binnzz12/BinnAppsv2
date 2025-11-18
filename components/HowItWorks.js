function HowItWorks() {
  try {
    const steps = [
      {
        number: '1',
        title: 'Pilih Aplikasi',
        description: 'Pilih aplikasi premium yang Anda inginkan dari katalog kami',
        icon: 'mouse-pointer-click'
      },
      {
        number: '2',
        title: 'Chat via WhatsApp',
        description: 'Klik tombol "Beli Sekarang" dan chat bot kami akan memandu Anda',
        icon: 'message-circle'
      },
      {
        number: '3',
        title: 'Bayar via DANA',
        description: 'Transfer ke DANA admin +62 838-8413-317 sesuai instruksi bot',
        icon: 'credit-card'
      },
      {
        number: '4',
        title: 'Terima Akun',
        description: 'Dapatkan akun premium Anda secara otomatis setelah pembayaran terverifikasi',
        icon: 'check-circle'
      }
    ];

    return (
      <section id="how" className="py-20 bg-white" data-name="how-it-works" data-file="components/HowItWorks.js">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Cara Kerja</h2>
            <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
              Proses mudah dan cepat hanya dalam 4 langkah sederhana
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto shadow-lg">
                    <div className={`icon-${step.icon} text-3xl text-white`}></div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-[var(--accent-color)] text-white font-bold flex items-center justify-center text-lg shadow-md">
                    {step.number}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-[var(--text-muted)]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('HowItWorks component error:', error);
    return null;
  }
}