// "use client";

// import Image from "next/image";

// export default function ShopHero() {
//   return (
//     <section className="relative overflow-hidden bg-[#DDF5FA]">
//       <div className="mx-auto grid min-h-[320px] max-w-[1600px] lg:grid-cols-2">

//         {/* =========================
//             LEFT CONTENT
//         ========================== */}

//         <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-16 lg:py-14">

//           {/* Small Label */}

//           <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#075B3A] sm:text-sm">
//             Wellness Collection
//           </p>


//           {/* Main Heading */}

//           <h1 className="text-4xl font-bold tracking-tight text-[#30383A] sm:text-5xl lg:text-[52px]">
//             PAIN MANAGEMENT
//           </h1>


//           {/* Description */}

//           <p className="mt-3 max-w-xl text-sm font-semibold uppercase leading-6 tracking-wide text-[#34484C] sm:text-base">
//             Relief, Mobility &amp; Protection for Your Joints &amp; Muscles
//           </p>


//           {/* =========================
//               FEATURES
//           ========================== */}

//           <div className="mt-7 space-y-4">

//             {/* Transdermal Patches */}

//             <div className="flex items-center gap-4">

//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white bg-white/80 shadow-sm">

//                 <svg
//                   className="h-6 w-6 text-[#527A79]"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   aria-hidden="true"
//                 >
//                   <rect
//                     x="4"
//                     y="4"
//                     width="16"
//                     height="16"
//                     rx="3"
//                     stroke="currentColor"
//                     strokeWidth="1.5"
//                   />

//                   <rect
//                     x="7"
//                     y="7"
//                     width="10"
//                     height="10"
//                     rx="1.5"
//                     stroke="currentColor"
//                     strokeWidth="1.2"
//                   />

//                   <path
//                     d="M10 10h4M10 13h4"
//                     stroke="currentColor"
//                     strokeWidth="1.2"
//                     strokeLinecap="round"
//                   />
//                 </svg>

//               </div>

//               <span className="text-base font-semibold text-[#34484C] sm:text-lg">
//                 TRANSDERMAL PATCHES
//               </span>

//             </div>


//             {/* Therapeutic Oils */}

//             <div className="flex items-center gap-4">

//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white bg-white/80 shadow-sm">

//                 <svg
//                   className="h-6 w-6 text-[#527A79]"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   aria-hidden="true"
//                 >
//                   <path
//                     d="M12 3C12 3 6 9.2 6 13.5a6 6 0 0 0 12 0C18 9.2 12 3 12 3Z"
//                     stroke="currentColor"
//                     strokeWidth="1.5"
//                   />

//                   <path
//                     d="M9.5 15c.4 1.4 1.2 2.1 2.5 2.4"
//                     stroke="currentColor"
//                     strokeWidth="1.4"
//                     strokeLinecap="round"
//                   />
//                 </svg>

//               </div>

//               <span className="text-base font-semibold text-[#34484C] sm:text-lg">
//                 THERAPEUTIC OILS
//               </span>

//             </div>


//             {/* Oral Supplements */}

//             <div className="flex items-center gap-4">

//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white bg-white/80 shadow-sm">

//                 <svg
//                   className="h-6 w-6 text-[#527A79]"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   aria-hidden="true"
//                 >
//                   <path
//                     d="m8 7 9 9"
//                     stroke="currentColor"
//                     strokeWidth="1.6"
//                     strokeLinecap="round"
//                   />

//                   <path
//                     d="M6.5 8.5 8 7l8.5 8.5-1.5 1.5L6.5 8.5Z"
//                     stroke="currentColor"
//                     strokeWidth="1.4"
//                     strokeLinejoin="round"
//                   />

//                   <path
//                     d="m5 17 2-2"
//                     stroke="currentColor"
//                     strokeWidth="1.5"
//                     strokeLinecap="round"
//                   />
//                 </svg>

//               </div>

//               <span className="text-base font-semibold text-[#34484C] sm:text-lg">
//                 ORAL SUPPLEMENTS
//               </span>

//             </div>

//           </div>

//         </div>


//         {/* =========================
//             RIGHT IMAGE
//         ========================== */}

//         <div className="relative min-h-[280px] lg:min-h-[420px]">

//           <Image
//             src="https://static.wixstatic.com/media/2a37a4_2062190176b343ac9b633be3c1e0f5d1~mv2.jpg/v1/fit/w_1471,h_827,q_90,enc_avif,quality_auto/2a37a4_2062190176b343ac9b633be3c1e0f5d1~mv2.jpg"
//             alt="Pain Management"
//             fill
//             priority
//             sizes="(max-width: 1024px) 100vw, 50vw"
//             className="object-cover object-center"
//           />

//           {/* Soft Blend */}

//           <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#DDF5FA] via-[#DDF5FA]/30 to-transparent lg:w-1/3" />

//         </div>

//       </div>
//     </section>
//   );
// }