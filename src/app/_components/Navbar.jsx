// "use client";
// import Link from "next/link";
// import { useState } from "react";
// import { useSession, signOut } from "next-auth/react";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const { data: session } = useSession();

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
//           <div className="text-xl font-bold">Beast Product</div>

//           <div className="hidden md:flex space-x-6 items-center">
//             <Link href="/" className="hover:text-blue-600">Home</Link>
//             <Link href="/products" className="hover:text-blue-600">Products</Link>

//             {session ? (
//               <>
//                 <span className="text-gray-700">{session.user?.name}</span>
//                 <button
//                   onClick={() => signOut({ callbackUrl: "/" })}
//                   className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <Link
//                 href="/login"
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//               >
//                 Login
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }



// "use client";
// import Link from "next/link";
// import { useState } from "react";
// import { useSession, signOut } from "next-auth/react";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const { data: session } = useSession();

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
//           <div className="text-xl font-bold">Beast Product</div>

//           <div className="hidden md:flex space-x-6 items-center">
//             <Link href="/" className="hover:text-blue-600">
//               Home
//             </Link>
//             <Link href="/products" className="hover:text-blue-600">
//               Products
//             </Link>

//             {session ? (
//               <>
//                 {/* Add Product link for logged-in users */}
//                 <Link
//                   href="/dashboard/add-product"
//                   className="hover:text-blue-600"
//                 >
//                   Add Product
//                 </Link>

//                 <span className="text-gray-700">{session.user?.name}</span>
//                 <button
//                   onClick={() => signOut({ callbackUrl: "/" })}
//                   className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <Link
//                 href="/login"
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//               >
//                 Login
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }






'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { HiMenu, HiX } from 'react-icons/hi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="text-xl font-bold">Beast Product</div>

          <div className="hidden md:flex space-x-6 items-center">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/products" className="hover:text-blue-600">Products</Link>
            {session ? (
              <>
                <Link href="/dashboard/add-product" className="hover:text-blue-600">Add Product</Link>
                {/* <span className="text-gray-700">{session.user?.name}</span> */}
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Login
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu}>
              {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-2 flex flex-col space-y-2 pb-4 border-t border-gray-200">
            <Link href="/" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/products" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Products</Link>
            {session ? (
              <>
                <Link href="/dashboard/add-product" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Add Product</Link>
                <span className="text-gray-700">{session.user?.name}</span>
                <button
                  onClick={() => { signOut({ callbackUrl: '/' }); setIsOpen(false); }}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700" onClick={() => setIsOpen(false)}>
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
