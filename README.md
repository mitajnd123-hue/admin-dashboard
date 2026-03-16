# Admin Dashboard

A professional admin dashboard built with Next.js, TypeScript, and Chart.js featuring authentication, analytics, and beautiful data visualizations.

## 🚀 Features

### ✅ Login Authentication
- Secure login system with session management
- Protected dashboard routes
- User state persistence with localStorage
- Auto-redirect to dashboard when authenticated

### 📊 Charts & Analytics
- **Line Chart**: Revenue trend visualization
- **Bar Chart**: Active users by day
- **Doughnut Chart**: Traffic source distribution
- Powered by Chart.js and react-chartjs-2

### 📈 Analytics Data
- Real-time statistics cards:
  - Total Revenue with growth percentage
  - Total Users with growth metrics
  - Orders tracking
  - Conversion rate analysis
- Recent activity feed
- Responsive grid layout

### 🎨 Modern UI
- Clean, professional design
- Dark mode support
- Responsive layout for all devices
- Tailwind CSS styling
- Smooth transitions and hover effects

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Chart.js + react-chartjs-2
- **State Management**: React Context API
- **Routing**: Next.js App Router (built-in)

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🔐 Demo Credentials

The dashboard uses a demo authentication system. To log in:

- **Email**: Any valid email format (e.g., admin@example.com)
- **Password**: Any password with minimum 6 characters

## 📱 Pages

- **Home** (`/`): Landing page with feature overview
- **Login** (`/login`): Authentication page
- **Dashboard** (`/dashboard`): Main analytics dashboard with charts

## 🎯 Usage

1. Visit `http://localhost:3000`
2. Click "Get Started" or navigate to `/login`
3. Enter any email and password (min 6 chars)
4. Access the dashboard with live charts and analytics
5. Click "Logout" to sign out

## 📂 Project Structure

```
admin-dashbord/
├── app/
│   ├── context/
│   │   └── AuthContext.tsx      # Authentication context & hooks
│   ├── dashboard/
│   │   ├── layout.tsx           # Dashboard layout with nav
│   │   └── page.tsx             # Dashboard with charts
│   ├── login/
│   │   └── page.tsx             # Login page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout with AuthProvider
│   └── page.tsx                 # Home page
├── public/                      # Static assets
└── package.json
```

## 🎨 Customization

### Adding New Charts

Edit `app/dashboard/page.tsx` and add new chart components using Chart.js.

### Connecting Real API

Update `app/context/AuthContext.tsx` login function to connect to your backend API.

## 📊 Analytics Features

- **Revenue Tracking**: 6-month revenue trend line chart
- **User Activity**: Daily active users bar chart
- **Traffic Sources**: Distribution of traffic by source
- **Real-time Stats**: Live updating metric cards
- **Activity Feed**: Recent system activities

## 🔒 Security Notes

⚠️ **Important**: This is a demo application. For production use:
- Implement proper backend authentication
- Use secure session management (JWT, cookies)
- Add HTTPS and rate limiting
- Add CSRF protection
- Use environment variables for sensitive data

---

Built with ❤️ using Next.js and Chart.js
