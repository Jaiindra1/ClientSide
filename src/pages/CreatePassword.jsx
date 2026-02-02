import React, { useState } from 'react';

export default function CreatePassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="relative flex min-h-screen w-full flex-row overflow-hidden bg-background-light dark:bg-background-dark text-[#111418] dark:text-white font-display antialiased">
      {/* Left Side: Hero Image Section */}
      <div className="hidden lg:flex w-1/2 relative bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-90 grayscale"
          style={{
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCIp7_ckFOCmYBsR5bSxCUxAZteyXZXo2n86nf5aKdyBpvWfjcBCgcYNKDl93lD04aPhQg07-1PGuYEPYN7Q2ZpjUvCrcIsMFKHRYQmjEcBXmpaYUF3MeHddmtgPXGXuG_aUr_pPyqtJCdkj5N9yHEBJsAesvASYyyHI-mPwcBMiMa5p2Yo8wutcuKWH9nRBdOI4XMT9q6wg8rB-DZwCLJpBEyUvUikQvBu7scdCYuU3VNzoAf1NhSJPY5Jc9ge1PgJ_M2L0YqFsS5L')"
          }}
          aria-label="Black and white artistic studio photography showing camera equipment"
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <div className="relative z-10 flex flex-col justify-end p-12 w-full">
          <p className="text-white/80 font-serif text-lg italic tracking-wide">"Capturing moments, creating memories."</p>
          <p className="text-white/60 text-sm mt-2">Lumina Studios Client Portal</p>
        </div>
      </div>

      {/* Right Side: Form Section */}
      <div className="flex flex-1 flex-col justify-center items-center w-full lg:w-1/2 px-6 py-12 sm:px-12 lg:px-24 bg-white dark:bg-background-dark h-full overflow-y-auto">
        <div className="w-full max-w-[480px] flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col gap-3 text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-3xl">camera</span>
              <span className="font-serif font-bold text-xl tracking-tight text-[#111418] dark:text-white">Lumina Studios</span>
            </div>
            <h1 className="font-serif text-[#111418] dark:text-white text-4xl font-bold leading-tight tracking-[-0.02em] md:text-5xl">
              Create your password
            </h1>
            <h2 className="text-[#617589] dark:text-gray-400 text-base font-normal leading-relaxed">
              Please set a secure password to access your private gallery.
            </h2>
          </div>

          {/* Form Fields */}
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            {/* New Password Field */}
            <label className="flex flex-col gap-2">
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal">New Password</p>
              <div className="group flex w-full items-center rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-gray-800 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all duration-200">
                <div className="pl-4 text-[#617589] dark:text-gray-500 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </div>
                <input
                  className="flex w-full min-w-0 flex-1 resize-none bg-transparent border-none focus:ring-0 focus:outline-none h-12 px-3 text-[#111418] dark:text-white placeholder:text-[#9aa6b2] text-base font-normal leading-normal"
                  placeholder="••••••••"
                  type={showPassword ? "text" : "password"}
                />
                <button
                  className="pr-4 text-[#617589] dark:text-gray-500 hover:text-primary transition-colors flex items-center justify-center cursor-pointer outline-none focus:outline-none"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? "visibility" : "visibility_off"}
                  </span>
                </button>
              </div>
            </label>

            {/* Confirm Password Field */}
            <label className="flex flex-col gap-2">
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal">Confirm Password</p>
              <div className="group flex w-full items-center rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-gray-800 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all duration-200">
                <div className="pl-4 text-[#617589] dark:text-gray-500 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">lock_reset</span>
                </div>
                <input
                  className="flex w-full min-w-0 flex-1 resize-none bg-transparent border-none focus:ring-0 focus:outline-none h-12 px-3 text-[#111418] dark:text-white placeholder:text-[#9aa6b2] text-base font-normal leading-normal"
                  placeholder="••••••••"
                  type={showConfirmPassword ? "text" : "password"}
                />
                <button
                  className="pr-4 text-[#617589] dark:text-gray-500 hover:text-primary transition-colors flex items-center justify-center cursor-pointer outline-none focus:outline-none"
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showConfirmPassword ? "visibility" : "visibility_off"}
                  </span>
                </button>
              </div>
            </label>

            {/* Helper Text */}
            <div className="flex items-start gap-2 px-1">
              <span className="material-symbols-outlined text-[#617589] dark:text-gray-500 text-lg pt-0.5">info</span>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">
                Password must be at least 8 characters long and include a number or symbol.
              </p>
            </div>

            {/* Submit Button */}
            <button className="mt-2 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary hover:bg-blue-600 transition-colors text-white text-base font-bold leading-normal tracking-[0.015em] shadow-sm">
              Create Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
