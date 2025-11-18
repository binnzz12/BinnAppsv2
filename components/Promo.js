function Promo() {
  try {
    const [isVisible, setIsVisible] = React.useState(true);

    if (!isVisible) return null;

    return (
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 relative" data-name="promo-banner" data-file="components/Promo.js">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-3 text-center">
            <div className="icon-zap text-xl animate-pulse"></div>
            <p className="text-sm md:text-base font-semibold">
              🎉 PROMO SPESIAL! Diskon hingga 30% untuk semua aplikasi premium. Gunakan kode: <span className="bg-white text-orange-500 px-2 py-1 rounded font-bold">HEMAT30</span>
            </p>
            <div className="icon-zap text-xl animate-pulse"></div>
          </div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition-colors"
          aria-label="Close promo banner"
        >
          <div className="icon-x text-lg"></div>
        </button>
      </div>
    );
  } catch (error) {
    console.error('Promo component error:', error);
    return null;
  }
}