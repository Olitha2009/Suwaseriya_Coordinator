# Suwaseriya Coordinator

A comprehensive web application for emergency ambulance service coordination, specifically designed to connect heart patients with emergency medical services.

## 🚑 About

Suwaseriya Coordinator is an emergency medical service platform that ensures rapid connection between heart patients and emergency ambulance services. The application provides real-time coordination, GPS tracking, and vital monitoring capabilities to save lives during critical medical emergencies.

## ✨ Features

- **Emergency Patient Coordination** - Rapid connection between patients and ambulance services
- **Real-time Communication** - Live chat and communication features
- **GPS Tracking** - Real-time location tracking for ambulances
- **Live Vitals Monitoring** - Continuous patient vital signs monitoring
- **Dashboard Management** - Comprehensive dashboard for emergency service management
- **Authentication System** - Secure login and signup functionality
- **Patient Management** - Complete patient information and history tracking
- **Emergency Protocols** - Standardized emergency response procedures

## 🛠️ Technologies Used

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Framework**: Shadcn/ui components
- **Styling**: Tailwind CSS
- **Backend**: Supabase
- **State Management**: React Query (TanStack Query)
- **Routing**: React Router DOM
- **Forms**: React Hook Form with Zod validation

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Olitha2009/Suwaseriya_Coordinator.git
   cd Suwaseriya_Coordinator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   Update the `.env` file with your Supabase credentials.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 📱 Application Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── Dashboard.tsx    # Main dashboard component
│   ├── EmergencyAlert.tsx # Emergency alert system
│   └── ...
├── pages/              # Application pages
│   ├── DashboardPage.tsx
│   ├── EmergencyPage.tsx
│   ├── Login.tsx
│   └── ...
├── lib/                # Utility functions and configurations
├── hooks/              # Custom React hooks
└── assets/             # Static assets
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Deployment

The application can be deployed to various platforms:

- **Vercel** (Recommended for React apps)
- **Netlify**
- **GitHub Pages**
- **Supabase Hosting**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Emergency Contact

For emergency medical services, please contact your local emergency number immediately.

---

**Built with ❤️ for emergency medical services**
