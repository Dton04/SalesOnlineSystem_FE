import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
   const { user, logout } = useAuth();
   const navigate = useNavigate();

   const handleLogout = () => {
      logout();
      navigate('/login');
   };

   return (
      <div className="min-h-screen p-8">
         <div className="container mx-auto max-w-7xl">
            {/* Header */}
            <header className="flex justify-between items-center mb-12">
               <div>
                  <h1 className="text-4xl font-bold mb-2 animate-slide-down">Dashboard</h1>
                  <p className="text-gray-400 m-0">
                     Chào mừng trở lại, {user?.fullName || user?.email}!
                  </p>
               </div>
               <button onClick={handleLogout} className="btn btn-outline">
                  Đăng Xuất
               </button>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-slide-up">
               <div className="card glass">
                  <div className="flex items-center gap-4">
                     <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-3xl">
                        👤
                     </div>
                     <div>
                        <p className="m-0 text-gray-500 text-sm">Tổng Người Dùng</p>
                        <h2 className="text-3xl font-bold m-0">1,234</h2>
                     </div>
                  </div>
               </div>

               <div className="card glass">
                  <div className="flex items-center gap-4">
                     <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-secondary to-green-500 flex items-center justify-center text-3xl">
                        📊
                     </div>
                     <div>
                        <p className="m-0 text-gray-500 text-sm">Dự Án Hoạt Động</p>
                        <h2 className="text-3xl font-bold m-0">42</h2>
                     </div>
                  </div>
               </div>

               <div className="card glass">
                  <div className="flex items-center gap-4">
                     <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-accent-pink to-accent-orange flex items-center justify-center text-3xl">
                        ⚡
                     </div>
                     <div>
                        <p className="m-0 text-gray-500 text-sm">Hiệu Suất</p>
                        <h2 className="text-3xl font-bold m-0">98%</h2>
                     </div>
                  </div>
               </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               {/* Recent Activity */}
               <div className="card">
                  <div className="card-header">
                     <h3 className="card-title">Hoạt Động Gần Đây</h3>
                     <p className="card-subtitle">Các hoạt động mới nhất của bạn</p>
                  </div>
                  <div className="card-body">
                     <div className="flex flex-col gap-4">
                        {[
                           { icon: '✅', text: 'Hoàn thành dự án ABC', time: '2 giờ trước' },
                           { icon: '📝', text: 'Cập nhật tài liệu', time: '5 giờ trước' },
                           { icon: '🎯', text: 'Đạt mục tiêu tuần', time: '1 ngày trước' },
                           { icon: '💬', text: 'Phản hồi 5 bình luận', time: '2 ngày trước' },
                        ].map((activity, index) => (
                           <div
                              key={index}
                              className="flex items-center gap-4 p-4 bg-background-elevated rounded-lg transition-all duration-250 cursor-pointer hover:bg-background-hover hover:translate-x-1"
                           >
                              <span className="text-3xl">{activity.icon}</span>
                              <div className="flex-1">
                                 <p className="m-0 font-medium">{activity.text}</p>
                                 <small className="text-gray-500">{activity.time}</small>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>

               {/* Quick Actions */}
               <div className="card">
                  <div className="card-header">
                     <h3 className="card-title">Thao Tác Nhanh</h3>
                     <p className="card-subtitle">Các tác vụ thường dùng</p>
                  </div>
                  <div className="card-body">
                     <div className="grid grid-cols-2 gap-4">
                        {[
                           { icon: '➕', label: 'Tạo Mới', color: 'primary' },
                           { icon: '📊', label: 'Báo Cáo', color: 'secondary' },
                           { icon: '⚙️', label: 'Cài Đặt', color: 'accent-orange' },
                           { icon: '👥', label: 'Nhóm', color: 'accent-green' },
                        ].map((action, index) => (
                           <button
                              key={index}
                              className="btn btn-secondary flex-col h-auto py-6"
                           >
                              <span className="text-4xl mb-2">{action.icon}</span>
                              <span className="text-sm">{action.label}</span>
                           </button>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

            {/* User Info Card */}
            <div className="card glass mt-8">
               <div className="card-header">
                  <h3 className="card-title">Thông Tin Tài Khoản</h3>
               </div>
               <div className="card-body">
                  <div className="flex flex-col gap-2">
                     <div className="flex justify-between">
                        <span className="text-gray-400">Email:</span>
                        <span className="font-medium">{user?.email}</span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-gray-400">Họ và Tên:</span>
                        <span className="font-medium">{user?.fullName || 'Chưa cập nhật'}</span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-gray-400">Vai trò:</span>
                        <span className="font-medium px-3 py-1 bg-gradient-to-br from-primary to-purple-600 rounded-full text-sm">
                           {user?.role || 'USER'}
                        </span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default Dashboard;
