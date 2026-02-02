import React from 'react';

export default function EventDetails() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main-light dark:text-text-main-dark font-display antialiased transition-colors duration-200 flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-surface-light dark:bg-surface-dark border-b border-gray-100 dark:border-gray-800">
        <div className="px-6 lg:px-10 py-4 flex items-center justify-between max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-4">
            <div className="text-primary flex items-center justify-center size-8">
              <span className="material-symbols-outlined text-3xl">camera_alt</span>
            </div>
            <h2 className="text-lg font-bold tracking-tight">Lumina Studios</h2>
          </div>
          <nav className="hidden md:flex items-center justify-center flex-1 gap-8">
            <a className="text-sm font-medium hover:text-primary transition-colors" href="/dashboard">My Events</a>
            <a className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors" href="#">Portfolio</a>
            <a className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors" href="#">About</a>
            <a className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors" href="#">Services</a>
            <a className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors" href="#">Contact</a>
          </nav>
          <div className="flex items-center gap-4">
            <div
              className="bg-center bg-no-repeat bg-cover rounded-full size-10 border-2 border-white dark:border-gray-700 shadow-sm"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDDfm-8AN0cRR2eskHTxiMBt6SFzCl74FRpUgd5FiZouaxi8iK6L2ahohV80T_q-igVvF451fYI2Wplj8_-Q3b5oc4DwwX0AxgBI0T9rksHxknDASU-B8QwhzcmSWDy3Nq0vCfA8xAhozjte2Jy3qSVekWCysLubt4wctGGVOMvfm1c2diaEz60EMgDwO61UhgbjOp6wyL-v8NdoOZzNz6jovdnjdnjaahzMphINiwLR7s_7Uy0GvBWNS_4DPHZevixzSNvuW6Ax4Ta")' }}
              aria-label="User profile avatar showing a smiling person"
            ></div>
          </div>
        </div>
      </header>

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-10 py-8 md:py-12 flex flex-col gap-10">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 mb-1">
              <span className="px-3 py-1 bg-primary/10 dark:bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider rounded-full">Wedding Photography</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">The Miller Wedding</h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-text-secondary-light dark:text-text-secondary-dark mt-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">calendar_today</span>
                <span className="text-base font-medium">October 14, 2023</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">location_on</span>
                <span className="text-base font-medium">Napa Valley, CA</span>
              </div>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg border border-green-100 dark:border-green-900/30">
              <span className="material-symbols-outlined text-xl">check_circle</span>
              <span className="font-bold text-sm">Shoot Completed</span>
            </div>
          </div>
        </section>

        <section className="w-full overflow-x-auto pb-4">
          <div className="min-w-[800px] flex items-start justify-between relative px-4">
            <div className="absolute top-5 left-0 right-0 h-[2px] bg-gray-200 dark:bg-gray-800 -z-10 mx-10"></div>

            {/* Step: Enquiry */}
            <div className="flex flex-col items-center gap-3 w-32 group">
              <div className="size-10 rounded-full flex items-center justify-center bg-primary text-white shadow-md z-10">
                <span className="material-symbols-outlined text-xl">check</span>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-text-main-light dark:text-text-main-dark">Enquiry</p>
                <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">Aug 12</p>
              </div>
            </div>

            <div className="h-[2px] bg-primary flex-grow mt-5 -mx-8 z-0"></div>

            {/* Step: Booking */}
            <div className="flex flex-col items-center gap-3 w-32 group">
              <div className="size-10 rounded-full flex items-center justify-center bg-primary text-white shadow-md z-10">
                <span className="material-symbols-outlined text-xl">check</span>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-text-main-light dark:text-text-main-dark">Booking</p>
                <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">Aug 15</p>
              </div>
            </div>

            <div className="h-[2px] bg-primary flex-grow mt-5 -mx-8 z-0"></div>

            {/* Step: Shoot Day */}
            <div className="flex flex-col items-center gap-3 w-32 group">
              <div className="size-10 rounded-full flex items-center justify-center bg-primary text-white shadow-md z-10">
                <span className="material-symbols-outlined text-xl">camera_alt</span>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-text-main-light dark:text-text-main-dark">Shoot Day</p>
                <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">Oct 14</p>
              </div>
            </div>

            <div className="h-[2px] bg-gradient-to-r from-primary to-gray-200 dark:to-gray-800 flex-grow mt-5 -mx-8 z-0"></div>

            {/* Step: Editing */}
            <div className="flex flex-col items-center gap-3 w-32 group">
              <div className="size-10 rounded-full flex items-center justify-center bg-white dark:bg-surface-dark border-2 border-primary text-primary shadow-md z-10 relative">
                <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-primary/20 opacity-75"></span>
                <span className="material-symbols-outlined text-xl relative">edit_note</span>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-primary">Editing</p>
                <p className="text-xs text-primary font-medium mt-1">In Progress</p>
              </div>
            </div>

            <div className="h-[2px] bg-gray-200 dark:bg-gray-800 flex-grow mt-5 -mx-8 z-0"></div>

            {/* Step: Delivery */}
            <div className="flex flex-col items-center gap-3 w-32 group opacity-50">
              <div className="size-10 rounded-full flex items-center justify-center bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 z-10">
                <span className="material-symbols-outlined text-xl">redeem</span>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold">Delivery</p>
                <p className="text-xs mt-1">Est. Nov 01</p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden group">
              <div className="relative h-64 md:h-80 w-full overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCkTZUxVTfysd_jKo-XcpS9iqDL5dv1fUzZ_vf0gdM7iJMF_mjIZtDwKiT7dDzUOE1x1wklFSqAceSRkQhXYWT6U48pEFruaGPgMY6uoF8Eezb4ALvBt2ttjx4aXWzC9sNICo_d05LS0oz8mkZmCCEaiMYdr7rii3WCUHhToCFZAYEXZ0mz9GLMXMYaE90ejgOyc69kWyiBCFNdLHvwB_RRNPQzrdJMY9zYUDsZBQFYdMp4D5FkI7WaTrJ0oSorzD5px5tERtSxu4WU")' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 text-white w-full">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">Wedding Gallery</h3>
                  <p className="text-gray-200 text-sm md:text-base max-w-xl">
                    Your memories are being carefully curated. We are currently hand-selecting and color-grading your best moments to ensure perfection.
                  </p>
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 bg-surface-light dark:bg-surface-dark">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-primary">
                    <span className="material-symbols-outlined text-2xl">timelapse</span>
                  </div>
                  <div>
                    <p className="font-bold text-text-main-light dark:text-text-main-dark">Estimated Completion</p>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Approximately 2 weeks remaining</p>
                  </div>
                </div>
                <div className="relative group/tooltip w-full sm:w-auto">
                  <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 px-8 py-3 rounded-xl font-bold cursor-not-allowed border border-gray-200 dark:border-gray-700 transition-all" disabled>
                    <span className="material-symbols-outlined text-lg">lock_clock</span>
                    <span>View Gallery</span>
                  </button>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 bg-gray-900 text-white text-xs rounded-lg py-2 px-3 opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none text-center shadow-lg">
                    Gallery is currently locked during the editing phase.
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 flex flex-col gap-6">
            <h3 className="text-xl font-bold px-1">Downloads</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="p-5 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/30 flex items-center gap-4 transition-colors">
                <div className="size-12 rounded-lg bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm text-gray-300 dark:text-gray-600">
                  <span className="material-symbols-outlined text-2xl">lock</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-400 dark:text-gray-500">High-Res Collection</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Print Ready • Locked</span>
                </div>
              </div>
              <div className="p-5 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/30 flex items-center gap-4 transition-colors">
                <div className="size-12 rounded-lg bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm text-gray-300 dark:text-gray-600">
                  <span className="material-symbols-outlined text-2xl">lock</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-400 dark:text-gray-500">Social Media Edits</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Web Optimized • Locked</span>
                </div>
              </div>
              <a href="/feedback" className="group cursor-pointer p-5 rounded-xl border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark flex items-center gap-4 hover:border-primary/50 hover:shadow-md transition-all">
                <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">visibility</span>
                </div>
                <div className="flex flex-col grow">
                  <span className="font-bold text-text-main-light dark:text-text-main-dark group-hover:text-primary transition-colors">Sneak Peeks</span>
                  <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">5 Photos Available</span>
                </div>
                <span className="material-symbols-outlined text-gray-300 group-hover:text-primary">arrow_forward</span>
              </a>
            </div>

            <div className="mt-4 p-6 bg-primary text-white rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-white/10 size-24 rounded-full blur-xl"></div>
              <div className="relative z-10 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined">support_agent</span>
                  <span className="font-bold">Questions?</span>
                </div>
                <p className="text-sm text-blue-100 leading-relaxed">Need prints rushed or have questions about the timeline? We're here to help.</p>
                <button className="mt-2 w-full py-2 bg-white text-primary text-sm font-bold rounded-lg hover:bg-blue-50 transition-colors">Contact Studio</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800 py-8 bg-surface-light dark:bg-surface-dark mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-secondary-light dark:text-text-secondary-dark">
          <p>© 2023 Lumina Studios. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="hover:text-primary" href="#">Privacy Policy</a>
            <a className="hover:text-primary" href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
