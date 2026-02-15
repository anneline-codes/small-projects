import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import {
  Home,
  Trash2,
  BarChart3,
  AlertTriangle,
  Settings,
  LogOut,
  Bell,
  User,
  Search,
  Wrench,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Leaf,
} from "lucide-react";
import "./index.css";

// Main App Component with Routing
export default function EcoSenseApp() {
  const [currentPage, setCurrentPage] = useState("login");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage("login");
  };

  if (currentPage === "login") {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <Dashboard
      onLogout={handleLogout}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
    />
  );
}

// Login Page Component
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a4d2e] via-[#2d5016] to-[#1e5a35] flex items-center justify-center p-4 overflow-hidden relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=DM+Sans:wght@400;500;700&display=swap');
        
        * {
          font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        h1, h2, h3, .title-font {
          font-family: 'Poppins', sans-serif;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        
        @keyframes ripple {
          0% { transform: scale(0); opacity: 1; }
          100% { transform: scale(4); opacity: 0; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }
        
        .login-card {
          backdrop-filter: blur(20px);
          background: rgba(255, 255, 255, 0.95);
        }
        
        .input-field {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .input-field:focus {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(134, 188, 37, 0.3);
        }
        
        .btn-primary {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .btn-primary::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        
        .btn-primary:hover::before {
          width: 300px;
          height: 300px;
        }
        
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 20px 40px -10px rgba(134, 188, 37, 0.6);
        }
        
        .floating-leaf {
          animation: float 8s ease-in-out infinite;
        }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        @media (max-width: 768px) {
          .login-container {
            padding: 1.5rem;
          }
        }
      `}</style>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-10 w-32 h-32 bg-green-400 rounded-full opacity-20 blur-3xl floating-leaf"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="absolute top-40 right-20 w-40 h-40 bg-yellow-300 rounded-full opacity-15 blur-3xl floating-leaf"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-32 left-1/4 w-36 h-36 bg-green-300 rounded-full opacity-20 blur-3xl floating-leaf"
          style={{ animationDelay: "4s" }}
        ></div>
        <div
          className="absolute bottom-20 right-1/3 w-28 h-28 bg-emerald-400 rounded-full opacity-25 blur-3xl floating-leaf"
          style={{ animationDelay: "1s" }}
        ></div>

        {/* Decorative Leaves */}
        <Leaf
          className="absolute top-10 right-1/4 w-16 h-16 text-green-400 opacity-10 animate-float"
          style={{ animationDelay: "0.5s" }}
        />
        <Leaf
          className="absolute bottom-1/4 left-20 w-20 h-20 text-yellow-300 opacity-10 animate-float"
          style={{ animationDelay: "3s" }}
        />
        <Leaf
          className="absolute top-1/3 right-10 w-12 h-12 text-green-300 opacity-15 animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      {/* Login Card */}
      <div className="login-container w-full max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding */}
          <div className="hidden md:block animate-fade-in-up">
            <div className="text-white space-y-6">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20">
                  <Trash2
                    className="w-12 h-12 text-green-300"
                    strokeWidth={2.5}
                  />
                </div>
                <div>
                  <h1 className="text-5xl font-black title-font tracking-tight">
                    EcoSense
                  </h1>
                  <p className="text-2xl font-bold title-font text-green-300">
                    Rwanda
                  </p>
                </div>
              </div>

              <h2 className="text-4xl font-bold title-font leading-tight mb-4">
                Smart Waste Management
                <br />
                <span className="text-green-300">For a Greener Future</span>
              </h2>

              <p className="text-lg text-green-100 leading-relaxed max-w-md">
                Monitor and manage smart waste bins across Kigali with real-time
                analytics, instant alerts, and comprehensive reporting tools.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="glass-effect rounded-xl p-4 text-center">
                  <div className="text-3xl font-black text-green-300">30+</div>
                  <div className="text-sm text-green-100 mt-1">Active Bins</div>
                </div>
                <div className="glass-effect rounded-xl p-4 text-center">
                  <div className="text-3xl font-black text-yellow-300">
                    520kg
                  </div>
                  <div className="text-sm text-green-100 mt-1">
                    Daily Collection
                  </div>
                </div>
                <div className="glass-effect rounded-xl p-4 text-center">
                  <div className="text-3xl font-black text-white">95%</div>
                  <div className="text-sm text-green-100 mt-1">Efficiency</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div
            className="animate-slide-in-right"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="login-card rounded-3xl shadow-2xl p-8 md:p-10 border border-white/20">
              {/* Mobile Logo */}
              <div className="md:hidden flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center">
                  <Trash2 className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h1 className="text-2xl font-black title-font text-gray-800">
                    EcoSense
                  </h1>
                  <p className="text-sm font-bold title-font text-green-600">
                    Rwanda
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-3xl font-bold title-font text-gray-800 mb-2">
                  Welcome Back
                </h3>
                <p className="text-gray-600 text-base">
                  Sign in to access your dashboard
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@ecosense.rw"
                      className="input-field w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 text-gray-800 font-medium"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="input-field w-full pl-12 pr-12 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 text-gray-800 font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-600 font-medium">
                      Remember me
                    </span>
                  </label>
                  <a
                    href="#"
                    className="text-sm font-semibold text-green-600 hover:text-green-700 transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-4 rounded-xl hover:from-green-700 hover:to-green-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg shadow-lg"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500 font-medium">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-semibold text-gray-700">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </button>
                <button className="flex items-center justify-center gap-2 py-3 border-2 border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-semibold text-gray-700">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  GitHub
                </button>
              </div>

              {/* Sign Up Link */}
              <p className="text-center text-sm text-gray-600 mt-6">
                Don't have an account?{" "}
                <a
                  href="#"
                  className="font-bold text-green-600 hover:text-green-700 transition-colors"
                >
                  Sign up now
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Dashboard Component (Responsive Version)
function Dashboard({ onLogout, currentPage, setCurrentPage }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredBin, setHoveredBin] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const bins = [
    {
      id: "SB-001",
      location: "KIGALI CONVENTION CENTER",
      fillLevel: 30,
      status: "NORMAL",
      analysis: "NORMAL",
    },
    {
      id: "SB-002",
      location: "NYARUTARAMA GOLF CLUB",
      fillLevel: 75,
      status: "WARNING",
      analysis: "NORMAL",
    },
    {
      id: "SB-003",
      location: "NYABUGOGO BUS PARK",
      fillLevel: 90,
      status: "URGENT",
      analysis: "URGENT",
    },
    {
      id: "SB-004",
      location: "KIMIRONKO PUBLIC MARKET",
      fillLevel: 95,
      status: "URGENT",
      analysis: "URGENT",
    },
  ];

  const getFillColor = (level) => {
    if (level <= 50) return "#86BC25";
    if (level <= 80) return "#C6D82E";
    return "#DC2626";
  };

  const getStatusColor = (status) => {
    if (status === "NORMAL") return "bg-[#4A7C2F] text-white";
    if (status === "WARNING") return "bg-[#B8B62E] text-white";
    return "bg-[#8B2020] text-white";
  };

  return (
    <div className="flex h-screen bg-[#C8C8C8] font-sans overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=DM+Sans:wght@400;500;700&display=swap');
        
        * {
          font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        h1, h2, h3, .title-font {
          font-family: 'Poppins', sans-serif;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideIn {
          from { transform: translateX(-10px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        .animate-slide-in {
          animation: slideIn 0.4s ease-out forwards;
        }
        
        .stat-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        
        .nav-item {
          transition: all 0.2s ease;
          position: relative;
        }
        
        .nav-item:hover {
          background: rgba(0, 0, 0, 0.25);
        }
        
        .nav-item.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 5px;
          background: #86BC25;
        }
        
        .fill-bar {
          transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        table tr {
          transition: background-color 0.2s ease;
        }
        
        table tr:hover {
          background-color: rgba(134, 188, 37, 0.05) !important;
        }
        
        .filter-btn {
          transition: all 0.2s ease;
          font-weight: 600;
          letter-spacing: 0.025em;
        }
        
        .filter-btn:hover:not(.active) {
          transform: translateY(-1px);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        
        .notification-badge {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        input::placeholder {
          color: #999;
          font-weight: 400;
        }
        
        .recycling-icon {
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.15));
        }
        
        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
            transition: transform 0.3s ease;
          }
          
          .sidebar.open {
            transform: translateX(0);
          }
        }
      `}</style>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 w-12 h-12 bg-green-700 text-white rounded-xl shadow-lg flex items-center justify-center"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`sidebar ${sidebarOpen ? "open" : ""} fixed md:static w-[275px] h-full bg-gradient-to-br from-[#1a4d2e] via-[#1e5a35] to-[#1a4d2e] text-white flex-shrink-0 shadow-2xl z-40`}
      >
        <div className="px-7 py-7 border-b border-white/10">
          <h1 className="text-[2.2rem] font-extrabold tracking-tight leading-none title-font">
            EcoSense
          </h1>
          <h2 className="text-[1.8rem] font-extrabold tracking-tight leading-none mt-0.5 title-font">
            Rwanda
          </h2>
        </div>

        <nav className="mt-6">
          <a
            href="#"
            className="nav-item active flex items-center px-7 py-4 bg-black/20"
            onClick={() => setSidebarOpen(false)}
          >
            <Home className="w-7 h-7 mr-4" strokeWidth={2} />
            <span className="text-[1.05rem] font-medium tracking-wide">
              Home
            </span>
          </a>
          <a
            href="#"
            className="nav-item flex items-center px-7 py-4"
            onClick={() => setSidebarOpen(false)}
          >
            <Trash2 className="w-7 h-7 mr-4" strokeWidth={2} />
            <span className="text-[1.05rem] font-medium tracking-wide">
              Smart bins
            </span>
          </a>
          <a
            href="#"
            className="nav-item flex items-center px-7 py-4"
            onClick={() => setSidebarOpen(false)}
          >
            <svg
              className="w-7 h-7 mr-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span className="text-[1.05rem] font-medium tracking-wide">
              Waste collection
            </span>
          </a>
          <a
            href="#"
            className="nav-item flex items-center px-7 py-4"
            onClick={() => setSidebarOpen(false)}
          >
            <BarChart3 className="w-7 h-7 mr-4" strokeWidth={2} />
            <span className="text-[1.05rem] font-medium tracking-wide">
              Recycling analysis
            </span>
          </a>
          <a
            href="#"
            className="nav-item flex items-center px-7 py-4"
            onClick={() => setSidebarOpen(false)}
          >
            <Search className="w-7 h-7 mr-4" strokeWidth={2} />
            <span className="text-[1.05rem] font-medium tracking-wide">
              Reports
            </span>
          </a>
          <a
            href="#"
            className="nav-item flex items-center px-7 py-4"
            onClick={() => setSidebarOpen(false)}
          >
            <AlertTriangle className="w-7 h-7 mr-4" strokeWidth={2} />
            <span className="text-[1.05rem] font-medium tracking-wide">
              Alerts
            </span>
          </a>
          <a
            href="#"
            className="nav-item flex items-center px-7 py-4"
            onClick={() => setSidebarOpen(false)}
          >
            <Settings className="w-7 h-7 mr-4" strokeWidth={2} />
            <span className="text-[1.05rem] font-medium tracking-wide">
              Settings
            </span>
          </a>
          <a
            href="#"
            className="nav-item flex items-center px-7 py-4"
            onClick={() => {
              onLogout();
              setSidebarOpen(false);
            }}
          >
            <LogOut className="w-7 h-7 mr-4" strokeWidth={2} />
            <span className="text-[1.05rem] font-medium tracking-wide">
              Logout
            </span>
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="bg-[#B8B8B8] px-4 md:px-8 py-4 flex items-center justify-between shadow-md border-b-2 border-white/40">
          <div className="flex-1 max-w-[560px] ml-0 md:ml-0">
            <div className="relative hidden sm:block">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#666] w-5 h-5"
                strokeWidth={2.5}
              />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-12 pr-5 py-3.5 rounded-full bg-white border-0 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-[0.95rem] font-normal"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-5">
            <div className="relative cursor-pointer group">
              <Bell
                className="w-6 md:w-7 h-6 md:h-7 text-[#1a4d2e] transition-transform group-hover:scale-110"
                strokeWidth={2}
              />
              <span className="notification-badge absolute -top-1 -right-1.5 bg-[#DC2626] text-white text-[0.65rem] md:text-[0.7rem] font-bold rounded-full w-4 md:w-5 h-4 md:h-5 flex items-center justify-center shadow-lg">
                4
              </span>
            </div>
            <div className="flex items-center gap-2 md:gap-3 cursor-pointer group">
              <div className="w-9 md:w-11 h-9 md:h-11 bg-[#888] rounded-full flex items-center justify-center shadow-md transition-transform group-hover:scale-105">
                <User
                  className="w-5 md:w-6 h-5 md:h-6 text-white"
                  strokeWidth={2}
                />
              </div>
              <span className="hidden sm:inline font-semibold text-[0.95rem] md:text-[1.05rem] text-gray-800">
                Veolia
              </span>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 p-4 md:p-8 overflow-auto bg-[#C8C8C8]">
          <div className="mb-6 md:mb-7 animate-fade-in">
            <h2 className="text-[1.75rem] md:text-[2.2rem] font-extrabold text-gray-800 mb-1 tracking-tight title-font">
              Smart bins
            </h2>
            <p className="text-gray-600 text-base md:text-[1.15rem] font-medium">
              Kigali
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-6 md:mb-8">
            <div
              className="stat-card bg-gradient-to-br from-[#5fa432] to-[#4a8528] text-white p-5 md:p-7 rounded-xl flex items-center gap-4 md:gap-5 shadow-lg animate-slide-in"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="recycling-icon bg-white/15 p-3 md:p-4 rounded-xl backdrop-blur-sm">
                <Trash2
                  className="w-10 md:w-14 h-10 md:h-14"
                  strokeWidth={2.5}
                />
              </div>
              <div>
                <div className="text-[2.5rem] md:text-[3.5rem] font-black leading-none mb-1">
                  30
                </div>
                <div className="text-base md:text-[1.25rem] font-semibold tracking-wide">
                  Current active bins
                </div>
              </div>
            </div>
            <div
              className="stat-card bg-gradient-to-br from-[#d4d633] to-[#b8b62e] text-white p-5 md:p-7 rounded-xl flex items-center gap-4 md:gap-5 shadow-lg animate-slide-in"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="recycling-icon bg-white/15 p-3 md:p-4 rounded-xl backdrop-blur-sm">
                <Trash2
                  className="w-10 md:w-14 h-10 md:h-14"
                  strokeWidth={2.5}
                />
              </div>
              <div>
                <div className="text-[2.5rem] md:text-[3.5rem] font-black leading-none mb-1">
                  520kg
                </div>
                <div className="text-base md:text-[1.25rem] font-semibold tracking-wide">
                  Wastes collected today
                </div>
              </div>
            </div>
            <div
              className="stat-card bg-gradient-to-br from-[#e57373] to-[#c62828] text-white p-5 md:p-7 rounded-xl flex items-center gap-4 md:gap-5 shadow-lg animate-slide-in sm:col-span-2 lg:col-span-1"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="recycling-icon bg-white/15 p-3 md:p-4 rounded-xl backdrop-blur-sm">
                <Wrench
                  className="w-10 md:w-14 h-10 md:h-14"
                  strokeWidth={2.5}
                />
              </div>
              <div>
                <div className="text-[2.5rem] md:text-[3.5rem] font-black leading-none mb-1">
                  12
                </div>
                <div className="text-base md:text-[1.25rem] font-semibold tracking-wide">
                  Under repair
                </div>
              </div>
            </div>
          </div>

          {/* Map and Status Section */}
          <div
            className="bg-white rounded-2xl shadow-xl p-5 md:p-7 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex flex-col md:flex-row justify-between items-start gap-5 md:gap-0 mb-6 md:mb-7">
              <h3 className="text-xl md:text-[1.75rem] font-bold text-gray-800 tracking-tight title-font">
                Smart bin list
              </h3>
              <div className="bg-gray-50 rounded-xl p-4 md:p-5 border border-gray-200 w-full md:w-auto">
                <h3 className="text-lg md:text-[1.75rem] font-bold mb-3 md:mb-4 text-gray-800 tracking-tight title-font">
                  Status
                </h3>
                <div className="flex md:flex-col gap-4 md:gap-3">
                  <div className="flex items-center gap-2 md:gap-3">
                    <Trash2
                      className="w-6 md:w-7 h-6 md:h-7 text-[#4A7C2F]"
                      strokeWidth={2.5}
                    />
                    <span className="text-sm md:text-[1.1rem] font-bold text-[#4A7C2F]">
                      10 normal
                    </span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3">
                    <Trash2
                      className="w-6 md:w-7 h-6 md:h-7 text-[#DC2626]"
                      strokeWidth={2.5}
                    />
                    <span className="text-sm md:text-[1.1rem] font-bold text-[#DC2626]">
                      8 critical
                    </span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3">
                    <Trash2
                      className="w-6 md:w-7 h-6 md:h-7 text-[#B8B62E]"
                      strokeWidth={2.5}
                    />
                    <span className="text-sm md:text-[1.1rem] font-bold text-[#B8B62E]">
                      2 warning
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mb-6 md:mb-7 h-48 md:h-[280px] bg-gradient-to-br from-[#e8f5e9] via-[#f1f8e9] to-[#fff9c4] rounded-xl shadow-inner relative overflow-hidden border border-gray-200 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <svg
                  className="w-16 h-16 mx-auto mb-2 opacity-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
                <p className="font-semibold">Interactive Map View</p>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 md:gap-3 mb-5 md:mb-6">
              {["All", "Normal", "Warning", "Critical"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`filter-btn px-4 md:px-7 py-2 md:py-2.5 rounded-lg text-sm md:text-[0.95rem] ${
                    activeFilter === filter
                      ? "bg-[#1a4d2e] text-white shadow-md active"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {filter}
                </button>
              ))}
              <button className="filter-btn ml-auto px-4 md:px-7 py-2 md:py-2.5 bg-black text-white rounded-lg shadow-md hover:bg-gray-900 text-sm md:text-[0.95rem]">
                Next
              </button>
            </div>

            {/* Enhanced Table - Responsive */}
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full min-w-[640px]">
                <thead className="bg-gray-50">
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left py-3 md:py-4 px-3 md:px-5 font-bold text-gray-700 text-xs md:text-[0.95rem] tracking-wide">
                      ID
                    </th>
                    <th className="text-left py-3 md:py-4 px-3 md:px-5 font-bold text-gray-700 text-xs md:text-[0.95rem] tracking-wide">
                      LOCATION
                    </th>
                    <th className="text-left py-3 md:py-4 px-3 md:px-5 font-bold text-gray-700 text-xs md:text-[0.95rem] tracking-wide">
                      FILL LEVEL
                    </th>
                    <th className="text-left py-3 md:py-4 px-3 md:px-5 font-bold text-gray-700 text-xs md:text-[0.95rem] tracking-wide">
                      STATUS
                    </th>
                    <th className="text-left py-3 md:py-4 px-3 md:px-5 font-bold text-gray-700 text-xs md:text-[0.95rem] tracking-wide">
                      ANALYSIS
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {bins.map((bin) => (
                    <tr
                      key={bin.id}
                      className="border-b border-gray-100 cursor-pointer"
                      onMouseEnter={() => setHoveredBin(bin.id)}
                      onMouseLeave={() => setHoveredBin(null)}
                    >
                      <td className="py-3 md:py-5 px-3 md:px-5 font-bold text-gray-800 text-xs md:text-[0.95rem]">
                        {bin.id}
                      </td>
                      <td className="py-3 md:py-5 px-3 md:px-5 text-gray-700 text-xs md:text-[0.95rem] font-medium">
                        {bin.location}
                      </td>
                      <td className="py-3 md:py-5 px-3 md:px-5">
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="flex-1 bg-gray-200 rounded-full h-5 md:h-7 max-w-[200px] md:max-w-[280px] overflow-hidden shadow-inner">
                            <div
                              className="fill-bar h-5 md:h-7 rounded-full flex items-center justify-center text-white font-bold text-[0.7rem] md:text-[0.85rem] shadow-sm"
                              style={{
                                width: `${bin.fillLevel}%`,
                                backgroundColor: getFillColor(bin.fillLevel),
                              }}
                            >
                              {bin.fillLevel}%
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 md:py-5 px-3 md:px-5">
                        <span
                          className={`px-3 md:px-5 py-1 md:py-2 rounded-md text-[0.7rem] md:text-[0.85rem] font-bold tracking-wide shadow-sm ${getStatusColor(bin.status)}`}
                        >
                          {bin.status}
                        </span>
                      </td>
                      <td className="py-3 md:py-5 px-3 md:px-5">
                        <span
                          className={`px-3 md:px-5 py-1 md:py-2 rounded-md text-[0.7rem] md:text-[0.85rem] font-bold tracking-wide shadow-sm ${getStatusColor(bin.analysis)}`}
                        >
                          {bin.analysis}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Render App
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <EcoSenseApp />
  </React.StrictMode>,
);
