import { Link } from 'react-router-dom';

const Home = () => {
   return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
         <div className="container mx-auto px-4 py-16">
            {/* Header */}
            <header className="text-center mb-20 animate-fade-in">
               <h1 className="text-6xl md:text-8xl font-extrabold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent animate-slide-down">
                  React + NestJS
               </h1>
               <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 animate-slide-up">
                  Modern full-stack application với React frontend và NestJS backend
               </p>
            </header>

            {/* Features Section */}
            <div className="mb-20">
               <h2 className="text-3xl font-bold text-white text-center mb-12">
                  Nhanh Chóng
               </h2>
               <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                  {/* Feature 1 */}
                  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20">
                     <div className="text-5xl mb-4">⚡</div>
                     <h3 className="text-xl font-bold text-white mb-3">Vite + React SWC cho hiệu suất tối ưu</h3>
                  </div>

                  {/* Feature 2 */}
                  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-pink-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-pink-500/20">
                     <div className="text-5xl mb-4">🎨</div>
                     <h3 className="text-xl font-bold text-white mb-3">Đẹp Mắt</h3>
                     <p className="text-gray-400">Tailwind CSS với dark mode hiện đại</p>
                  </div>

                  {/* Feature 3 */}
                  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20">
                     <div className="text-5xl mb-4">🔒</div>
                     <h3 className="text-xl font-bold text-white mb-3">Bảo Mật</h3>
                     <p className="text-gray-400">JWT authentication với token refresh</p>
                  </div>
               </div>
            </div>

            {/* CTA Section */}
            <div className="text-center mb-20">
               <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                  <Link
                     to="/login"
                     className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105"
                  >
                     <span className="relative z-10">Đăng Nhập</span>
                     <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Link>

                  <Link
                     to="/register"
                     className="px-8 py-4 bg-transparent border-2 border-purple-500 text-white font-semibold rounded-xl hover:bg-purple-500/10 transition-all duration-300 hover:scale-105"
                  >
                     Đăng Ký
                  </Link>
               </div>
            </div>

            {/* Tech Stack */}
            <div className="text-center">
               <p className="text-gray-400 mb-6 text-lg">Được xây dựng với</p>
               <div className="flex flex-wrap gap-4 justify-center max-w-4xl mx-auto">
                  {['React', 'Vite', 'Tailwind CSS', 'React Router', 'Axios', 'NestJS', 'Prisma', 'MySQL'].map((tech, index) => (
                     <span
                        key={tech}
                        className="px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full text-sm font-medium text-gray-300 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 animate-fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                     >
                        {tech}
                     </span>
                  ))}
               </div>
            </div>
         </div>
      </div>
   );
};

export default Home;
