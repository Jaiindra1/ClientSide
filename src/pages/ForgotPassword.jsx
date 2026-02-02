import React from 'react';

export default function ForgotPassword() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-[#111418] dark:text-white min-h-screen flex flex-col justify-center items-center p-4 relative antialiased">
      {/* Top Navigation */}
      <header className="absolute top-0 w-full flex items-center justify-between px-6 py-4 md:px-10">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="size-8 text-primary">
            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_6_543)">
                <path d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z" fill="currentColor"></path>
                <path clipRule="evenodd" d="M7.24189 26.4066C7.31369 26.4411 7.64204 26.5637 8.52504 26.3738C9.59462 26.1438 11.0343 25.5311 12.7183 24.4963C14.7583 23.2426 17.0256 21.4503 19.238 19.238C21.4503 17.0256 23.2426 14.7583 24.4963 12.7183C25.5311 11.0343 26.1438 9.59463 26.3738 8.52504C26.5637 7.64204 26.4411 7.31369 26.4066 7.24189C26.345 7.21246 26.143 7.14535 25.6664 7.1918C24.9745 7.25925 23.9954 7.5498 22.7699 8.14278C20.3369 9.32007 17.3369 11.4915 14.4142 14.4142C11.4915 17.3369 9.32007 20.3369 8.14278 22.7699C7.5498 23.9954 7.25925 24.9745 7.1918 25.6664C7.14534 26.143 7.21246 26.345 7.24189 26.4066ZM29.9001 10.7285C29.4519 12.0322 28.7617 13.4172 27.9042 14.8126C26.465 17.1544 24.4686 19.6641 22.0664 22.0664C19.6641 24.4686 17.1544 26.465 14.8126 27.9042C13.4172 28.7617 12.0322 29.4519 10.7285 29.9001L21.5754 40.747C21.6001 40.7606 21.8995 40.931 22.8729 40.7217C23.9424 40.4916 25.3821 39.879 27.0661 38.8441C29.1062 37.5904 31.3734 35.7982 33.5858 33.5858C35.7982 31.3734 37.5904 29.1062 38.8441 27.0661C39.879 25.3821 40.4916 23.9425 40.7216 22.8729C40.931 21.8995 40.7606 21.6001 40.747 21.5754L29.9001 10.7285ZM29.2403 4.41187L43.5881 18.7597C44.9757 20.1473 44.9743 22.1235 44.6322 23.7139C44.2714 25.3919 43.4158 27.2666 42.252 29.1604C40.8128 31.5022 38.8165 34.012 36.4142 36.4142C34.012 38.8165 31.5022 40.8128 29.1604 42.252C27.2666 43.4158 25.3919 44.2714 23.7139 44.6322C22.1235 44.9743 20.1473 44.9757 18.7597 43.5881L4.41187 29.2403C3.29027 28.1187 3.08209 26.5973 3.21067 25.2783C3.34099 23.9415 3.8369 22.4852 4.54214 21.0277C5.96129 18.0948 8.43335 14.7382 11.5858 11.5858C14.7382 8.43335 18.0948 5.9613 21.0277 4.54214C22.4852 3.8369 23.9415 3.34099 25.2783 3.21067C26.5973 3.08209 28.1187 3.29028 29.2403 4.41187Z" fill="currentColor" fillRule="evenodd"></path>
              </g>
              <defs>
                <clipPath id="clip0_6_543"><rect fill="white" height="48" width="48"></rect></clipPath>
              </defs>
            </svg>
          </div>
          <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Studio Name</h2>
        </div>
        <a className="hidden sm:flex text-sm font-medium text-[#617589] dark:text-gray-400 hover:text-[#111418] dark:hover:text-white transition-colors" href="#">
          Need help?
        </a>
      </header>

      {/* Central Card Layout */}
      <main className="w-full max-w-[480px] flex flex-col items-center">
        <div className="w-full bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3844] overflow-hidden">
          {/* Padding wrapper */}
          <div className="p-8 sm:p-10 flex flex-col gap-6">
            {/* Icon/Illustration */}
            <div className="flex justify-center mb-2">
              <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-4xl">lock_reset</span>
              </div>
            </div>

            {/* Page Heading */}
            <div className="text-center flex flex-col gap-2">
              <h1 className="text-[#111418] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">Forgot Password?</h1>
              <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">
                No worries, we'll send you reset instructions.
              </p>
            </div>

            {/* Form */}
            <form className="flex flex-col gap-5 w-full mt-2" onSubmit={(e) => e.preventDefault()}>
              {/* Text Field */}
              <label className="flex flex-col flex-1 w-full gap-2 group">
                <span className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal">Email Address</span>
                <div className="relative">
                  <input
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white border border-[#dbe0e6] dark:border-[#3e4a56] bg-white dark:bg-[#1a2632] h-12 px-4 placeholder:text-[#9ca3af] dark:placeholder:text-[#6b7280] text-base font-normal leading-normal focus:outline-0 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 pl-11"
                    placeholder="name@example.com"
                    required
                    type="email"
                  />
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#617589] dark:text-gray-500 pointer-events-none flex items-center">
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                  </div>
                </div>
              </label>

              {/* Submit Button */}
              <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-primary hover:bg-blue-600 dark:hover:bg-blue-500 text-white text-base font-bold leading-normal tracking-[0.015em] transition-colors shadow-sm active:scale-[0.99]">
                <span className="truncate">Send Reset Link</span>
              </button>
            </form>

            {/* Status Message */}
            <div className="rounded-lg bg-blue-50 dark:bg-blue-900/20 p-4 border border-blue-100 dark:border-blue-900/50 flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl mt-0.5">info</span>
              <p className="text-sm text-[#3e546b] dark:text-blue-200 leading-relaxed">
                If an account exists with this email, a reset link will be sent shortly.
              </p>
            </div>
          </div>

          {/* Footer of card */}
          <div className="bg-[#fcfdfe] dark:bg-[#151f28] p-4 border-t border-[#f0f2f4] dark:border-[#2a3844] flex justify-center">
            <a className="flex items-center gap-2 text-sm font-bold text-[#617589] dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors group" href="/login">
              <span className="material-symbols-outlined text-lg transition-transform group-hover:-translate-x-1">arrow_back</span>
              Return to Log in
            </a>
          </div>
        </div>
      </main>

      {/* Background Decoration */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none opacity-40 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-white to-transparent dark:from-[#1a2632] dark:to-transparent"></div>
      </div>
    </div>
  );
}
