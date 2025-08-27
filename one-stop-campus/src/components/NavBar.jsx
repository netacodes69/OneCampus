// src/components/Navbar.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";
import { 
  GraduationCap, 
  User, 
  Shield, 
  LogOut, 
  LogIn, 
  UserPlus,
  BookOpen
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate(); // <-- add this

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 shadow-lg px-2 py-4">
      <div className="w-full flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center space-x-2 ml-2">
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">OneCampus</h1>
            <p className="text-xs text-indigo-100 -mt-1">Solving College Together</p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center space-x-2 mr-2">
          {user ? (
            <>
              {user.role === "admin" ? (
                <>
                  <button 
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-all duration-300 hover:shadow-lg hover:scale-105"
                    onClick={() => navigate("/admin")}
                  >
                    <Shield className="w-4 h-4" />
                    <span className="font-medium">Admin Dashboard</span>
                  </button>
                  <button 
                    onClick={logout} 
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 border border-white/30 transition-all duration-300 hover:shadow-lg backdrop-blur-sm"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="font-medium">Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <button 
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition-all duration-300 hover:shadow-lg hover:scale-105"
                    onClick={() => navigate("/profile")}
                  >
                    <User className="w-4 h-4" />
                    <span className="font-medium">My Profile</span>
                  </button>
                  <button 
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all duration-300 hover:shadow-lg backdrop-blur-sm"
                    onClick={() => navigate("/resources")}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span className="font-medium">Resources</span>
                  </button>
                  <button 
                    onClick={logout} 
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 border border-white/30 transition-all duration-300 hover:shadow-lg backdrop-blur-sm"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="font-medium">Logout</span>
                  </button>
                </>
              )}
            </>
          ) : (
            <>
              <button 
                className="flex items-center space-x-2 px-6 py-2 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition-all duration-300 hover:shadow-lg hover:scale-105 font-medium"
                onClick={() => navigate("/login")} // <-- redirect to login
              >
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </button>
              <button 
                className="flex items-center space-x-2 px-6 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 border border-white/30 transition-all duration-300 hover:shadow-lg backdrop-blur-sm font-medium"
                onClick={() => navigate("/signup")} // <-- redirect to signup
              >
                <UserPlus className="w-4 h-4" />
                <span>Sign Up</span>
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
