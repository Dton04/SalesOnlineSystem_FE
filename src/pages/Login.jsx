import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
   const navigate = useNavigate();
   const { login } = useAuth();
   const [formData, setFormData] = useState({
      email: '',
      password: '',
   });
   const [loading, setLoading] = useState(false);

   const handleChange = (e) => {
      setFormData({
         ...formData,
         [e.target.name]: e.target.value,
      });
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);

      try {
         await login(formData);
         toast.success('Đăng nhập thành công!');
         navigate('/dashboard');
      } catch (error) {
         console.error('Login error:', error);
         const message = error.response?.data?.message || 'Đăng nhập thất bại. Vui lòng thử lại.';
         toast.error(message);
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="min-h-screen flex items-center justify-center p-8">
         <div className="card glass animate-scale-in w-full max-w-md">
            <div className="card-header text-center">
               <h1 className="card-title text-3xl mb-2">Đăng Nhập</h1>
               <p className="card-subtitle">Chào mừng trở lại! Vui lòng đăng nhập để tiếp tục.</p>
            </div>

            <form onSubmit={handleSubmit}>
               <div className="form-group">
                  <label htmlFor="email" className="form-label">
                     Email
                  </label>
                  <input
                     type="email"
                     id="email"
                     name="email"
                     className="form-input"
                     placeholder="example@email.com"
                     value={formData.email}
                     onChange={handleChange}
                     required
                  />
               </div>

               <div className="form-group">
                  <label htmlFor="password" className="form-label">
                     Mật khẩu
                  </label>
                  <input
                     type="password"
                     id="password"
                     name="password"
                     className="form-input"
                     placeholder="••••••••"
                     value={formData.password}
                     onChange={handleChange}
                     required
                  />
               </div>

               <button
                  type="submit"
                  className="btn btn-primary w-full btn-lg mt-4"
                  disabled={loading}
               >
                  {loading ? (
                     <div className="flex items-center gap-2">
                        <div className="spinner w-5 h-5 border-2"></div>
                        Đang đăng nhập...
                     </div>
                  ) : (
                     'Đăng Nhập'
                  )}
               </button>
            </form>

            <div className="card-footer text-center">
               <p className="m-0 text-gray-400">
                  Chưa có tài khoản?{' '}
                  <Link to="/register" className="text-primary font-semibold hover:text-primary-light">
                     Đăng ký ngay
                  </Link>
               </p>
            </div>
         </div>
      </div>
   );
};

export default Login;
