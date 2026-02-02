import React, { useState } from 'react';

export default function ResetPassword() {
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="font-display bg-background-light dark:bg-background-dark min-h-screen flex flex-col text-[#111418] dark:text-white antialiased">
      {/* Top Navigation */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f2f4] dark:border-b-gray-800 bg-white dark:bg-[#101922] px-10 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-4 text-[#111418] dark:text-white">
          <div className="size-8 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">camera</span>
          </div>
          <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Studio Lens</h2>
        </div>
        <div className="hidden md:flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-9">
            <a className="text-[#111418] dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium leading-normal" href="/">Home</a>
            <a className="text-[#111418] dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium leading-normal" href="#">Portfolio</a>
            <a className="text-[#111418] dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium leading-normal" href="#">Book Online</a>
          </div>
          <a href="/login" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#f0f2f4] dark:bg-gray-800 text-[#111418] dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Login</span>
          </a>
        </div>
        <button className="md:hidden p-2 text-gray-600 dark:text-gray-300">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]"></div>
          <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]"></div>
        </div>

        <div className="w-full max-w-[480px] bg-white dark:bg-[#1a2632] rounded-xl shadow-lg border border-[#e5e7eb] dark:border-gray-800 z-10 overflow-hidden">
          {/* Header Section */}
          <div className="px-8 pt-10 pb-6 flex flex-col gap-3 text-center">
            <div className="mx-auto bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-primary text-3xl">lock_reset</span>
            </div>
            <h1 className="text-[#111418] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">Reset Your Password</h1>
            <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">Enter a new password below to secure your account.</p>
          </div>

          {/* Form Section */}
          <div className="px-8 pb-10 flex flex-col gap-6">
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              {/* New Password Field */}
              <div className="flex flex-col gap-2">
                <label className="text-[#111418] dark:text-gray-200 text-sm font-semibold leading-normal" htmlFor="new-password">New Password</label>
                <div className="relative flex items-center">
                  <input
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dbe0e6] dark:border-gray-600 bg-white dark:bg-[#101922] focus:border-primary h-12 placeholder:text-[#9ca3af] px-4 text-base font-normal leading-normal transition-all"
                    id="new-password"
                    placeholder="••••••••••••"
                    type={showNewPassword ? "text" : "password"}
                  />
                  <button
                    className="absolute right-3 text-[#617589] dark:text-gray-400 hover:text-primary transition-colors flex items-center justify-center p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showNewPassword ? "visibility" : "visibility_off"}
                    </span>
                  </button>
                </div>
                {/* Password Strength */}
                <div className="flex flex-col gap-2 mt-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-[#617589] dark:text-gray-400">Strength</span>
                    <span className="text-xs font-medium text-[#617589] dark:text-gray-400">Weak</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#f0f2f4] dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-red-400 w-[20%] rounded-full"></div>
                  </div>
                  <ul className="text-xs text-[#617589] dark:text-gray-500 list-disc list-inside px-1">
                    <li>At least 8 characters</li>
                  </ul>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div className="flex flex-col gap-2">
                <label className="text-[#111418] dark:text-gray-200 text-sm font-semibold leading-normal" htmlFor="confirm-password">Confirm New Password</label>
                <div className="relative flex items-center">
                  <input
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/20 border border-[#dbe0e6] dark:border-gray-600 bg-white dark:bg-[#101922] focus:border-primary h-12 placeholder:text-[#9ca3af] px-4 text-base font-normal leading-normal transition-all"
                    id="confirm-password"
                    placeholder="••••••••••••"
                    type={showConfirmPassword ? "text" : "password"}
                  />
                  <button
                    className="absolute right-3 text-[#617589] dark:text-gray-400 hover:text-primary transition-colors flex items-center justify-center p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showConfirmPassword ? "visibility" : "visibility_off"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full flex items-center justify-center gap-2 rounded-lg h-12 px-4 bg-primary hover:bg-blue-600 text-white text-base font-bold leading-normal tracking-[0.015em] transition-all shadow-md hover:shadow-lg active:scale-[0.98]">
                <span className="truncate">Reset Password</span>
              </button>
            </form>

            {/* Back Link */}
            <div className="text-center pt-2">
              <a className="inline-flex items-center gap-1.5 text-sm font-medium text-[#617589] dark:text-gray-400 hover:text-[#111418] dark:hover:text-white transition-colors group" href="/login">
                <span className="material-symbols-outlined text-lg group-hover:-translate-x-0.5 transition-transform">arrow_back</span>
                Back to Login
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
