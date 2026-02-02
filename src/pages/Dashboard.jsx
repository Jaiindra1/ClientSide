import React from 'react';

export default function Dashboard() {
  return (
    <div className="bg-[#f9fafb] text-[#111418] font-display antialiased min-h-screen flex flex-col overflow-x-hidden">
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e7eb] bg-[#f9fafb] px-6 py-4 lg:px-12">
        <div className="flex items-center gap-3 text-[#111418]">
          <div className="flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl text-[#111418]">shutter_speed</span>
          </div>
          <h2 className="text-[#111418] text-xl font-bold leading-tight tracking-tight font-jakarta uppercase">Lumina Studios</h2>
        </div>
        <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
          <a className="text-sm font-medium text-accent-gold border-b-2 border-accent-gold pb-1" href="#">Dashboard</a>
          <a className="text-sm font-medium text-[#617589] hover:text-[#111418] transition-colors" href="#">Portfolio</a>
          <a className="text-sm font-medium text-[#617589] hover:text-[#111418] transition-colors" href="#">About</a>
          <a className="text-sm font-medium text-[#617589] hover:text-[#111418] transition-colors" href="#">Services</a>
          <a className="text-sm font-medium text-[#617589] hover:text-[#111418] transition-colors" href="#">Contact</a>
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 rounded-full bg-white border border-[#e5e7eb] px-4 py-2 shadow-sm">
            <span className="material-symbols-outlined text-lg text-[#617589]">person</span>
            <span className="text-sm font-semibold text-[#111418]">Welcome, Sarah Miller</span>
          </div>
          <button className="flex items-center justify-center cursor-pointer overflow-hidden rounded-full h-10 px-6 border border-[#e5e7eb] bg-white text-[#111418] text-sm font-bold hover:bg-[#f9fafb] transition-colors shadow-sm">
            <span className="truncate">Logout</span>
          </button>
        </div>
      </header>

      <main className="flex-1 px-4 py-8 lg:px-12 xl:px-40">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 flex flex-col gap-2">
            <h1 className="text-4xl lg:text-5xl font-medium tracking-tight text-[#111418]">Project Overview</h1>
            <p className="text-[#617589] text-lg font-normal">Track your wedding photography progress and details.</p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
              <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-900/5 transition-all hover:shadow-md">
                <div
                  className="absolute inset-0 z-0 h-64 w-full bg-cover bg-center"
                  style={{
                    backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuB8K-TdLOH02YPXTHPaiTGDvg7gMI40-tP5n7UJEttmqPgPyIrzJf2sitAiRtKcqFHh5fzayvXUX2nujt5zANDn1IUMLiBLj393duo2mVSOCosJC4deqpfjQy5pbqWruk04H9VllNAXHLe_XyL2_AgQatQaf21IChJbNQD_8GySw2h9el7_fhyxvnwNrcpRnA7GYS5FCeAJtrsujm1rXlgt8Bs1A_xXM0xY8TOop_acY7k0gcXT0rUM6LU3llkScihE32fxY61E_NPk')"
                  }}
                  aria-label="Elegant wedding couple holding hands in a sunlit garden"
                ></div>
                <div className="relative z-10 flex h-full min-h-[400px] flex-col justify-end p-6 lg:p-8">
                  <div className="mb-6">
                    <div className="mb-2 inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm border border-white/10">
                      Project ID: #WD-2023-882
                    </div>
                    <h2 className="text-3xl font-bold text-white lg:text-4xl">
                      <a href="/event-details" className="hover:underline">Wedding Photography</a>
                    </h2>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-white/90">
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-lg">calendar_today</span>
                        <span className="text-base font-medium">October 12, 2023</span>
                      </div>
                      <span className="hidden h-1 w-1 rounded-full bg-white/60 sm:block"></span>
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-lg">location_on</span>
                        <span className="text-base font-medium">The Grand Estate</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full rounded-xl bg-white/95 p-6 backdrop-blur shadow-lg">
                    <div className="flex justify-between">
                      {/* Step 1 */}
                      <div className="flex flex-1 flex-col items-center gap-2">
                        <div className="flex w-full items-center">
                          <div className="h-[2px] w-full bg-primary"></div>
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                            <span className="material-symbols-outlined text-sm font-bold">check</span>
                          </div>
                          <div className="h-[2px] w-full bg-primary"></div>
                        </div>
                        <p className="text-xs font-bold text-primary uppercase tracking-wider">New</p>
                      </div>
                      {/* Step 2 */}
                      <div className="flex flex-1 flex-col items-center gap-2">
                        <div className="flex w-full items-center">
                          <div className="h-[2px] w-full bg-primary"></div>
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                            <span className="material-symbols-outlined text-sm font-bold">check</span>
                          </div>
                          <div className="h-[2px] w-full bg-primary"></div>
                        </div>
                        <p className="text-xs font-bold text-primary uppercase tracking-wider">Assigned</p>
                      </div>
                      {/* Step 3 */}
                      <div className="flex flex-1 flex-col items-center gap-2">
                        <div className="flex w-full items-center">
                          <div className="h-[2px] w-full bg-primary"></div>
                          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border-2 border-primary text-primary shadow-lg shadow-primary/20">
                            <div className="h-3 w-3 rounded-full bg-primary"></div>
                          </div>
                          <div className="h-[2px] w-full bg-[#e5e7eb]"></div>
                        </div>
                        <p className="text-xs font-bold text-[#111418] uppercase tracking-wider">Shoot Done</p>
                      </div>
                      {/* Step 4 */}
                      <div className="flex flex-1 flex-col items-center gap-2">
                        <div className="flex w-full items-center">
                          <div className="h-[2px] w-full bg-[#e5e7eb]"></div>
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f0f2f4] text-[#a0aec0]">
                            <span className="material-symbols-outlined text-sm">circle</span>
                          </div>
                          <div className="h-[2px] w-full bg-[#e5e7eb]"></div>
                        </div>
                        <p className="text-xs font-medium text-[#a0aec0] uppercase tracking-wider">Delivered</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-[#111418]">Services Provided</h3>
                  <button className="text-sm font-medium text-primary hover:underline">View Details</button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {[
                    { icon: 'photo_camera', label: 'Photography' },
                    { icon: 'videocam', label: 'Videography' },
                    { icon: 'book_2', label: 'Premium Album' },
                    { icon: 'flight', label: 'Drone Coverage' },
                  ].map((service) => (
                    <div key={service.label} className="flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f9fafb] py-2 pl-3 pr-4 transition-colors hover:border-primary/30 hover:bg-primary/5">
                      <span className="material-symbols-outlined text-[20px] text-primary">{service.icon}</span>
                      <span className="text-sm font-medium text-[#111418]">{service.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
              <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
                <div className="flex items-center gap-3 border-b border-[#f0f2f4] pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
                    <span className="material-symbols-outlined">payments</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#111418]">Financial Summary</h3>
                  </div>
                </div>
                <div className="py-6">
                  <p className="text-sm font-medium text-[#617589]">Total Amount</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-4xl font-bold text-[#111418]">$4,500.00</p>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700 ring-1 ring-inset ring-green-600/20">
                      Finalized
                    </span>
                    <span className="text-sm text-[#617589]">Paid on Oct 10, 2023</span>
                  </div>
                </div>
                <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-600 transition-all">
                  <span className="material-symbols-outlined text-lg">download</span>
                  Download Invoice
                </button>
              </div>

              <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
                <h3 className="mb-4 text-lg font-bold text-[#111418]">Assigned Staff</h3>
                <div className="flex items-start gap-4">
                  <div className="relative h-16 w-16 shrink-0">
                    <img
                      alt="Photographer Profile"
                      className="h-full w-full rounded-full object-cover shadow-sm"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQILT2WYlYBHwTLhHPE3QFEGnG-B3cXPX2UKSy7jDiEibw43kUq_KvfPRTD1fvh_oJegKCmq3qW6UNy7i2kozmpbz4eq65eIXJR-Kexe8rWQLcxPs8ruIRJ-ICCjpBmpTtcrThyBuTd7X8WNo2bYTTDIyByYr5Y-LI3jcN-N5GCOB3OjMJOULPovKjixtS38BQ-nAfL-gqcN6YJOami97kzIYhzWPMWsI_b3s5ICzQlfYQDas6oQm3nOo3e5mXmN6mO_FRmPDTztk2"
                    />
                    <div className="absolute bottom-0 right-0 h-4 w-4 rounded-full bg-green-500 ring-2 ring-white"></div>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-lg font-bold text-[#111418]">James O'Connor</p>
                    <p className="text-sm font-medium text-primary">Lead Photographer</p>
                    <p className="mt-1 text-sm text-[#617589] line-clamp-2">Specializing in candid moments and natural light photography.</p>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button className="flex-1 rounded-full border border-[#e5e7eb] py-2 text-sm font-bold text-[#111418] hover:bg-[#f9fafb] transition-colors">
                    View Portfolio
                  </button>
                  <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e5e7eb] text-[#111418] hover:bg-[#f9fafb] hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">mail</span>
                  </button>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl bg-[#101922] p-6 shadow-sm">
                <div className="absolute right-0 top-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-primary/20 blur-2xl"></div>
                <h3 className="relative z-10 text-lg font-bold text-white">Need Assistance?</h3>
                <p className="relative z-10 mt-2 text-sm text-gray-400">Our support team is available to help with any questions regarding your event.</p>
                <button className="relative z-10 mt-4 text-sm font-bold text-white underline decoration-primary decoration-2 underline-offset-4 hover:text-primary transition-colors">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
