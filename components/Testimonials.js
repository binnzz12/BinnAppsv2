function Testimonials() {
  try {
    const testimonials = [
      {
        name: 'Budi Santoso',
        role: 'Freelancer',
        text: 'Prosesnya super cepat! Dalam 5 menit sudah dapat akun Spotify Premium. Recommended banget!',
        rating: 5,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Budi'
      },
      {
        name: 'Siti Nurhaliza',
        role: 'Mahasiswa',
        text: 'Harganya terjangkau dan pelayanannya otomatis. Tidak perlu nunggu admin lagi. Mantap!',
        rating: 5,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Siti'
      },
      {
        name: 'Ahmad Rifai',
        role: 'Content Creator',
        text: 'Sudah langganan Canva Pro dari sini. Selalu dapat akun dengan cepat. Puas!',
        rating: 5,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad'
      }
    ];

    return (
      <section id="testimonials" className="py-20 bg-[var(--bg-light)]" data-name="testimonials" data-file="components/Testimonials.js">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Apa Kata Pelanggan Kami?</h2>
            <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
              Ribuan pelanggan puas telah mempercayai AutoApp Store
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="icon-star text-yellow-400 text-lg"></div>
                  ))}
                </div>
                
                <p className="text-[var(--text-muted)] mb-6 italic">"{testimonial.text}"</p>
                
                <div className="flex items-center space-x-3">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-[var(--text-muted)]">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Testimonials component error:', error);
    return null;
  }
}