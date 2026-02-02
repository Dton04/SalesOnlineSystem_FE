# React Frontend Application

Modern React application built with Vite, featuring a beautiful dark theme design system with Tailwind CSS and integration with NestJS backend.

## 🚀 Features

- ⚡ **Vite + React SWC** - Lightning fast development and build
- 🎨 **Tailwind CSS** - Beautiful dark theme with utility-first CSS
- 🔒 **JWT Authentication** - Secure login/register with token refresh
- 📱 **Responsive Design** - Works perfectly on all devices
- 🎭 **Glassmorphism Effects** - Modern UI with backdrop blur
- ✨ **Smooth Animations** - Micro-interactions for better UX
- 🔔 **Toast Notifications** - Beautiful feedback with react-hot-toast


## 📦 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Client-side routing
- **Axios** - HTTP client with interceptors
- **React Hot Toast** - Toast notifications
- **PostCSS** - CSS processing


## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 🔧 Configuration

### Backend API URL

Update the API base URL in `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: 'http://localhost:3000/api/v1', // Change this to your backend URL
  // ...
});
```

## 📁 Project Structure

```
REACTFE/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── auth/       # Authentication components
│   │   └── layout/     # Layout components
│   ├── context/        # React Context providers
│   │   └── AuthContext.jsx
│   ├── pages/          # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Dashboard.jsx
│   ├── services/       # API services
│   │   ├── api.js
│   │   └── authService.js
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles & design system
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Design System

The application uses Tailwind CSS with custom configuration in `tailwind.config.js`:

### Custom Colors
```javascript
colors: {
  primary: 'hsl(250, 84%, 54%)',      // Purple/Blue
  secondary: 'hsl(190, 84%, 54%)',    // Cyan
  accent: {
    pink: 'hsl(330, 84%, 54%)',
    orange: 'hsl(25, 95%, 53%)',
    green: 'hsl(142, 71%, 45%)',
  },
  background: {
    DEFAULT: 'hsl(230, 21%, 11%)',    // Dark background
    elevated: 'hsl(230, 21%, 15%)',
    card: 'hsl(230, 21%, 18%)',
    hover: 'hsl(230, 21%, 22%)',
  },
}
```

### Custom Components (in `index.css`)
- **Buttons**: `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-outline`, `.btn-ghost`
- **Forms**: `.form-input`, `.form-textarea`, `.form-select`, `.form-label`
- **Cards**: `.card`, `.card-header`, `.card-body`, `.card-footer`
- **Effects**: `.glass` (glassmorphism)
- **Utilities**: `.text-gradient`, `.spinner`

### Tailwind Utilities
Use standard Tailwind classes throughout the app:
- Layout: `flex`, `grid`, `container`, `mx-auto`
- Spacing: `p-4`, `m-8`, `gap-6`
- Typography: `text-xl`, `font-bold`, `text-gray-400`
- Colors: `bg-primary`, `text-white`, `border-gray-700`
- Effects: `hover:shadow-lg`, `transition-all`, `animate-fade-in`


## 🔐 Authentication Flow

1. **Register**: User creates account → Redirected to login
2. **Login**: User logs in → JWT tokens stored → Redirected to dashboard
3. **Protected Routes**: Automatic redirect to login if not authenticated
4. **Token Refresh**: Automatic token refresh on 401 errors
5. **Logout**: Clear tokens and redirect to login

## 🌐 Available Routes

- `/` - Home/Landing page
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Protected dashboard (requires authentication)

## 📝 API Integration

The app expects the following backend endpoints:

- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh` - Refresh access token

### Expected Response Format

**Login/Register Response:**
```json
{
  "accessToken": "jwt_token_here",
  "refreshToken": "refresh_token_here",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "fullName": "User Name",
    "role": "USER"
  }
}
```

## 🎯 Development Tips

1. **Hot Module Replacement (HMR)**: Changes reflect instantly during development
2. **CSS Variables**: Customize colors and spacing in `src/index.css`
3. **Toast Notifications**: Use `toast.success()`, `toast.error()`, `toast.loading()`
4. **Protected Routes**: Wrap components with `<PrivateRoute>` to require authentication

## 🚀 Deployment

1. Build the application:
```bash
npm run build
```

2. The `dist` folder contains the production-ready files

3. Deploy to your preferred hosting:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3 + CloudFront

## 📄 License

MIT

## 👨‍💻 Author

Built with ❤️ using React + Vite
