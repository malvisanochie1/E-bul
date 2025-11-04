// 'use client'; // Required for client-side interactivity in Next.js App Router

// import Link from 'next/link';
// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function DropdownNav() {
//   const [isOpen, setIsOpen] = useState(false);

//   // Dropdown animation variants
//   const dropdownVariants = {
//     hidden: {
//       opacity: 0,
//       y: -10,
//       transition: {
//         duration: 0.4,
//         ease: 'easeInOut',
//       },
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.4,
//         ease: 'easeInOut',
//       },
//     },
//   };

//   // Link item animation variants
//   const linkVariants = {
//     hidden: { opacity: 0, y: -10 },
//     visible: (i) => ({
//       opacity: 1,
//       y: 0,
//       transition: {
//         delay: i * 0.1, // Staggered delay for each link
//         duration: 0.3,
//         ease: 'easeOut',
//       },
//     }),
//   };

//   const dropdownLinks = [
//     { href: '/about', label: 'About' },
//     { href: '/services', label: 'Services' },
//     { href: '/contact', label: 'Contact' },
//   ];

//   return (
//     <nav className="relative">
//       <div
//         className="cursor-pointer px-4 py-2 text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors"
//         onMouseEnter={() => setIsOpen(true)}
//         onMouseLeave={() => setIsOpen(false)}
//       >
//         Menu
//       </div>
//       <AnimatePresence>
//         {isOpen && (
//           <motion.ul
//             className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 z-10"
//             variants={dropdownVariants}
//             initial="hidden"
//             animate="visible"
//             exit="hidden"
//           >
//             {dropdownLinks.map((link, index) => (
//               <motion.li
//                 key={link.href}
//                 custom={index}
//                 variants={linkVariants}
//                 initial="hidden"
//                 animate="visible"
//               >
//                 <Link
//                   href={link.href}
//                   className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
//                 >
//                   {link.label}
//                 </Link>
//               </motion.li>
//             ))}
//           </motion.ul>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }