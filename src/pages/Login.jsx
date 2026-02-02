import React, { useState } from 'react';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [showToast, setShowToast] = useState(true);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden font-display antialiased">
      {/* Background Decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl"></div>
        <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-3xl"></div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="absolute top-6 right-6 z-50 animate-fade-in-down">
          <div className="flex items-start gap-3 rounded-xl bg-white dark:bg-[#1a222d] border border-green-100 dark:border-green-900/30 p-4 shadow-card max-w-sm">
            <span className="material-symbols-outlined text-green-500 mt-0.5">check_circle</span>
            <div>
              <h4 className="font-bold text-sm text-[#111418] dark:text-white">System Online</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">Secure connection established with the studio server.</p>
            </div>
            <button
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors ml-2"
              onClick={() => setShowToast(false)}
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Card Container */}
      <div className="relative z-10 w-full max-w-[440px] flex flex-col">
        {/* Login Card */}
        <div className="bg-white dark:bg-[#151f2b] rounded-2xl shadow-card border border-slate-100 dark:border-slate-800 p-8 sm:p-10 w-full">
          {/* Branding / Logo Area */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-blue-400 flex items-center justify-center shadow-lg shadow-primary/20 mb-5">
              <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
            </div>
            <h2 className="text-[#111418] dark:text-white tracking-tight text-[28px] font-bold leading-tight text-center">
              Studio Portal
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-center mt-2 text-sm font-medium">
              Please log in to access your gallery
            </p>
          </div>

          {/* Login Form */}
          <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            {/* Email Field */}
            <div className="flex flex-col gap-2">
              <label className="text-[#111418] dark:text-slate-200 text-sm font-semibold leading-normal" htmlFor="email">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[20px]">mail</span>
                </div>
                <input
                  className="form-input flex w-full min-w-0 resize-none rounded-lg text-[#111418] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101922] focus:border-primary h-12 pl-10 pr-4 text-sm font-normal leading-normal transition-all"
                  id="email"
                  placeholder="you@example.com"
                  type="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-[#111418] dark:text-slate-200 text-sm font-semibold leading-normal" htmlFor="password">
                  Password
                </label>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-[20px]">lock</span>
                </div>
                <input
                  className="form-input flex w-full min-w-0 resize-none rounded-lg text-[#111418] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101922] focus:border-primary h-12 pl-10 pr-10 text-sm font-normal leading-normal transition-all"
                  id="password"
                  placeholder="••••••••"
                  type={showPassword ? "text" : "password"}
                />
                <button
                  className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? "visibility" : "visibility_off"}
                  </span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary hover:bg-blue-600 text-white text-sm font-bold leading-normal tracking-wide transition-all shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.98]">
                <span className="truncate">Access Gallery</span>
              </button>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-center mt-1">
              <a className="text-slate-500 dark:text-slate-400 text-sm font-medium hover:text-primary dark:hover:text-primary transition-colors underline-offset-4 hover:underline" href="/forgot-password">
                Forgot your password?
              </a>
            </div>
          </form>
        </div>

        {/* Footer Help Text */}
        <p className="text-center text-slate-500 dark:text-slate-500 text-xs mt-8">
          Don't have an access code? <a className="text-primary hover:underline font-medium" href="#">Contact the studio</a> for assistance.
        </p>
      </div>
    </div>
  );
}
