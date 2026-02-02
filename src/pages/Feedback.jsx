import React, { useState } from 'react';

export default function Feedback() {
  const [rating, setRating] = useState(4);
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="bg-[#f8f7f6] dark:bg-[#211d11] font-jakarta text-[#171611] antialiased min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white dark:bg-[#2c281b] border-b border-[#f4f3f0] dark:border-[#3a3525] px-6 py-4">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between relative">
          <div className="flex items-center gap-4 text-[#171611] dark:text-white">
            <div className="size-8 text-[#e2b736]">
              <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z" fill="currentColor"></path>
                <path clipRule="evenodd" d="M7.24189 26.4066C7.31369 26.4411 7.64204 26.5637 8.52504 26.3738C9.59462 26.1438 11.0343 25.5311 12.7183 24.4963C14.7583 23.2426 17.0256 21.4503 19.238 19.238C21.4503 17.0256 23.2426 14.7583 24.4963 12.7183C25.5311 11.0343 26.1438 9.59463 26.3738 8.52504C26.5637 7.64204 26.4411 7.31369 26.4066 7.24189C26.345 7.21246 26.143 7.14535 25.6664 7.1918C24.9745 7.25925 23.9954 7.5498 22.7699 8.14278C20.3369 9.32007 17.3369 11.4915 14.4142 14.4142C11.4915 17.3369 9.32007 20.3369 8.14278 22.7699C7.5498 23.9954 7.25925 24.9745 7.1918 25.6664C7.14534 26.143 7.21246 26.345 7.24189 26.4066ZM29.9001 10.7285C29.4519 12.0322 28.7617 13.4172 27.9042 14.8126C26.465 17.1544 24.4686 19.6641 22.0664 22.0664C19.6641 24.4686 17.1544 26.465 14.8126 27.9042C13.4172 28.7617 12.0322 29.4519 10.7285 29.9001L21.5754 40.747C21.6001 40.7606 21.8995 40.931 22.8729 40.7217C23.9424 40.4916 25.3821 39.879 27.0661 38.8441C29.1062 37.5904 31.3734 35.7982 33.5858 33.5858C35.7982 31.3734 37.5904 29.1062 38.8441 27.0661C39.879 25.3821 40.4916 23.9425 40.7216 22.8729C40.931 21.8995 40.7606 21.6001 40.747 21.5754L29.9001 10.7285ZM29.2403 4.41187L43.5881 18.7597C44.9757 20.1473 44.9743 22.1235 44.6322 23.7139C44.2714 25.3919 43.4158 27.2666 42.252 29.1604C40.8128 31.5022 38.8165 34.012 36.4142 36.4142C34.012 38.8165 31.5022 40.8128 29.1604 42.252C27.2666 43.4158 25.3919 44.2714 23.7139 44.6322C22.1235 44.9743 20.1473 44.9757 18.7597 43.5881L4.41187 29.2403C3.29027 28.1187 3.08209 26.5973 3.21067 25.2783C3.34099 23.9415 3.8369 22.4852 4.54214 21.0277C5.96129 18.0948 8.43335 14.7382 11.5858 11.5858C14.7382 8.43335 18.0948 5.9613 21.0277 4.54214C22.4852 3.8369 23.9415 3.34099 25.2783 3.21067C26.5973 3.08209 28.1187 3.29028 29.2403 4.41187Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Lumina Studios</h2>
          </div>
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <a className="text-[#171611] dark:text-gray-200 text-sm font-medium leading-normal hover:text-[#e2b736] transition-colors" href="#">Home</a>
            <a className="text-[#171611] dark:text-gray-200 text-sm font-medium leading-normal hover:text-[#e2b736] transition-colors" href="#">Portfolio</a>
            <a className="text-[#171611] dark:text-gray-200 text-sm font-medium leading-normal hover:text-[#e2b736] transition-colors" href="#">Services</a>
            <a className="text-[#171611] dark:text-gray-200 text-sm font-medium leading-normal hover:text-[#e2b736] transition-colors" href="#">Contact</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="hidden md:flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-6 bg-[#e2b736] hover:bg-yellow-500 transition-colors text-[#171611] text-sm font-bold leading-normal tracking-[0.015em]">
              <span className="truncate">Book Now</span>
            </button>
            <button className="md:hidden text-[#171611] dark:text-white">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-[640px] bg-white dark:bg-[#2c281b] rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-[#f4f3f0] dark:border-[#3a3525] overflow-hidden">
          <div className="p-8 pb-4 flex flex-col items-center text-center">
            <div className="mb-6 relative">
              <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden ring-4 ring-[#f8f7f6] dark:ring-[#211d11] shadow-lg">
                <img
                  alt="Event Cover"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY4mzLeZI7DrPraqE89-dT3y_AVy7EyfQrjo6E2nJ_-3TLdJ64g0L_WKJ2wqLgduv2LT2tH6AE2lxntYT2ycJUjj8jtOQyo9MBjVpYZCzsPN-jkgbRas67Tr_kgKB0lF7LZWytFiV57xQleEAa3GhZnSa_nArccivRPZBBqkIxid57KTrjag1DSdbe98AAWhAq987leC6-OZeC67-2DdyBhrO3jpqovFqegiRL8ZNAPwiGMi4S0pA5fASqZxQCBukE0JVOoD-DIaZH"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#e2b736] text-[#171611] p-1.5 rounded-full shadow-sm flex items-center justify-center">
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>favorite</span>
              </div>
            </div>
            <h1 className="text-[#171611] dark:text-white text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em] mb-2">
              We loved capturing your moments!
            </h1>
            <p className="text-[#877e64] dark:text-gray-400 text-lg font-normal">
              Smith Wedding • Oct 24, 2023
            </p>
          </div>

          <div className="px-8 py-6 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 sm:gap-4 group">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className={`transition-all transform hover:scale-110 focus:outline-none ${
                    (hoverRating || rating) >= star ? 'text-[#e2b736]' : 'text-[#e5e3dc] dark:text-[#4a4535]'
                  }`}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                >
                  <span className={`material-symbols-outlined text-4xl sm:text-5xl ${(hoverRating || rating) >= star ? 'star-filled' : 'star-outline'}`}>
                    star
                  </span>
                </button>
              ))}
            </div>
            <p className="text-[#171611] dark:text-white text-sm font-medium animate-pulse">
              Click to rate your experience
            </p>
          </div>

          <div className="px-8 pb-10 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[#171611] dark:text-gray-200 text-base font-bold leading-normal" htmlFor="photographer">
                Who was your photographer?
              </label>
              <div className="relative">
                <select
                  className="appearance-none w-full bg-[#f8f7f6] dark:bg-[#211d11] border border-[#e5e3dc] dark:border-[#4a4535] text-[#171611] dark:text-white rounded-xl h-14 px-4 pr-10 focus:ring-2 focus:ring-[#e2b736] focus:border-transparent outline-none transition-shadow text-base"
                  id="photographer"
                  defaultValue=""
                >
                  <option disabled value="">Select a staff member</option>
                  <option value="sarah">Sarah Jenkins</option>
                  <option value="mike">Mike Ross</option>
                  <option value="elena">Elena Fisher</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#877e64]">
                  <span className="material-symbols-outlined">expand_more</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[#171611] dark:text-gray-200 text-base font-bold leading-normal" htmlFor="comments">
                Additional Comments (Optional)
              </label>
              <textarea
                className="w-full bg-[#f8f7f6] dark:bg-[#211d11] border border-[#e5e3dc] dark:border-[#4a4535] text-[#171611] dark:text-white rounded-xl min-h-[140px] p-4 focus:ring-2 focus:ring-[#e2b736] focus:border-transparent outline-none transition-shadow text-base resize-none placeholder:text-[#877e64]/70"
                id="comments"
                placeholder="Tell us more about your experience... What was your favorite moment?"
              ></textarea>
            </div>

            <div className="pt-2">
              <button className="w-full h-14 bg-[#e2b736] hover:bg-[#c9a22f] text-[#171611] text-base font-bold rounded-xl shadow-sm transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 group">
                <span>Submit Feedback</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{ fontSize: '20px' }}>arrow_forward</span>
              </button>
              <p className="text-center text-xs text-[#877e64] mt-4">
                Your feedback helps us create better memories.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-[#877e64] text-sm">
        <p>© 2023 Lumina Studios. All rights reserved.</p>
      </footer>
    </div>
  );
}
