'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './context/AuthContext';
import Link from 'next/link';

export default function Home() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="text-center space-y-12 p-8 relative z-10 max-w-6xl mx-auto">
        <div className="space-y-6 animate-fade-in">
          <div className="inline-block p-5 bg-white/10 backdrop-blur-xl rounded-3xl mb-4 shadow-2xl transform hover:scale-110 transition-all duration-300">
            <span className="text-8xl">📊</span>
          </div>
          <h1 className="text-7xl font-black text-white drop-shadow-2xl">
            Admin Dashboard
          </h1>
          <p className="text-2xl text-white/90 max-w-3xl mx-auto drop-shadow-lg font-light">
            A professional admin dashboard with authentication, analytics charts, and real-time data visualization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-16">
          <div className="group bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20 transform transition-all duration-500 hover:scale-105 hover:bg-white/20 cursor-pointer">
            <div className="text-6xl mb-6 transform transition-transform group-hover:rotate-12 group-hover:scale-110">🔐</div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Authentication
            </h3>
            <p className="text-base text-white/80 leading-relaxed">
              Secure login system with session management and protected routes
            </p>
          </div>

          <div className="group bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20 transform transition-all duration-500 hover:scale-105 hover:bg-white/20 cursor-pointer">
            <div className="text-6xl mb-6 transform transition-transform group-hover:rotate-12 group-hover:scale-110">📈</div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Interactive Charts
            </h3>
            <p className="text-base text-white/80 leading-relaxed">
              Beautiful, responsive charts powered by Chart.js
            </p>
          </div>

          <div className="group bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20 transform transition-all duration-500 hover:scale-105 hover:bg-white/20 cursor-pointer">
            <div className="text-6xl mb-6 transform transition-transform group-hover:rotate-12 group-hover:scale-110">📊</div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Analytics Data
            </h3>
            <p className="text-base text-white/80 leading-relaxed">
              Real-time analytics and comprehensive key metrics
            </p>
          </div>
        </div>

        <div className="mt-16">
          <Link
            href="/login"
            className="group inline-flex items-center gap-3 px-12 py-5 text-xl font-bold text-indigo-600 bg-white hover:bg-gray-50 rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95"
          >
            Get Started 
            <span className="transform transition-transform group-hover:translate-x-2">→</span>
          </Link>
        </div>

        <div className="mt-10">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 shadow-xl">
            <span className="text-2xl">💡</span>
            <p className="text-sm text-white font-medium">Demo: Any email + password (6+ characters)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
