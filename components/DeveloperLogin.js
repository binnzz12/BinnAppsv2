function DeveloperLogin() {
  try {
    const [credentials, setCredentials] = React.useState({
      email: '',
      password: ''
    });
    const [error, setError] = React.useState('');

    const handleChange = (e) => {
      setCredentials({
        ...credentials,
        [e.target.name]: e.target.value
      });
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      setError('Fitur login developer sedang dalam pengembangan. Hubungi admin untuk akses.');
    };

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 py-12 px-4" data-name="developer-login" data-file="components/DeveloperLogin.js">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4 shadow-2xl">
              <div className="icon-shield text-4xl text-white"></div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Developer Login</h1>
            <p className="text-gray-400">Akses khusus untuk developer BinnApps</p>
          </div>

          <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-700">
            {error && (
              <div className="mb-6 p-4 bg-red-900 bg-opacity-50 rounded-lg border border-red-500 text-red-200 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Gmail Developer</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <div className="icon-mail text-lg text-gray-400"></div>
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={credentials.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-700 border-2 border-gray-600 text-white focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="developer@gmail.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Password</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <div className="icon-lock text-lg text-gray-400"></div>
                  </div>
                  <input
                    type="password"
                    name="password"
                    value={credentials.password}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-700 border-2 border-gray-600 text-white focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <div className="icon-log-in text-xl"></div>
                <span>Login</span>
              </button>
            </form>

            <div className="mt-6 text-center">
              <a href="index.html" className="text-purple-400 hover:text-purple-300 text-sm">
                ← Kembali ke Beranda
              </a>
            </div>
          </div>

          <div className="mt-6 text-center text-gray-500 text-sm">
            <p>Hanya untuk developer yang berwenang</p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('DeveloperLogin component error:', error);
    return null;
  }
}