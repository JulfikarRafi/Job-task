// 'use client'; // ← Client-side component for hooks

// import React, { useEffect, useState } from 'react';

// const Products = () => {
//   const [products, setProducts] = useState([]);

//   // Fetch products from public/product.json
//   useEffect(() => {
//     fetch('/product.json')
//       .then((res) => res.json())
//       .then((data) => setProducts(data))
//       .catch((err) => console.error('Error loading products:', err));
//   }, []);

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold mb-6 text-center">Available Products</h1>
//       <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//         {products.map((product, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between hover:shadow-xl transition-shadow"
//           >
//             <div>
//               <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
//               <p className="text-gray-600 mb-4">{product.description}</p>
//               <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
//             </div>

//             <button
//               className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
//               onClick={() => alert(`Viewing details for ${product.name}`)}
//             >
//               View Details
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;





// 'use client';

// import React, { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const router = useRouter();

//   useEffect(() => {
//     fetch('/product.json')
//       .then((res) => res.json())
//       .then((data) => setProducts(data))
//       .catch((err) => console.error('Error loading products:', err));
//   }, []);

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold mb-6 text-center">Available Products</h1>
//       <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//         {products.map((product, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between hover:shadow-xl transition-shadow"
//           >
//             <div>
//               <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
//               <p className="text-gray-600 mb-4">{product.description}</p>
//               <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
//             </div>

//             <button
//               className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
//               onClick={() => router.push(`/products/${index}`)} // Pass index as id
//             >
//               View Details
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;



// 'use client';

// import React, { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const router = useRouter();

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         // Fetch static products
//         const resJson = await fetch('/product.json');
//         const staticProducts = await resJson.json();

//         // Fetch MongoDB products from API
//         const resDb = await fetch('/api/products');
//         const dbProducts = await resDb.json();

//         // Combine both arrays
//         setProducts([...staticProducts, ...dbProducts]);
//       } catch (err) {
//         console.error('Error loading products:', err);
//       }
//     };

//     fetchProducts();
//   }, []);

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold mb-6 text-center">Available Products</h1>
//       <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//         {products.map((product, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between hover:shadow-xl transition-shadow"
//           >
//             <div>
//               <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
//               <p className="text-gray-600 mb-4">{product.description}</p>
//               <span className="text-lg font-bold">${parseFloat(product.price).toFixed(2)}</span>
//             </div>

//             <button
//               className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
//               onClick={() => router.push(`/products/${index}`)}
//             >
//               View Details
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;


'use client'; // ← MUST be first line

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const Products = () => {
  const [products, setProducts] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const resJson = await fetch('/product.json');
        const staticProducts = await resJson.json();

        const resDb = await fetch('/api/products');
        const dbProducts = await resDb.json();

        setProducts([...staticProducts, ...dbProducts]);
      } catch (err) {
        console.error('Error loading products:', err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Available Products</h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between hover:shadow-xl transition-shadow"
          >
            <div>
              <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <span className="text-lg font-bold">${parseFloat(product.price).toFixed(2)}</span>
            </div>

            <button
              className="mt-4 bg-purple-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
              onClick={() => router.push(`/products/${index}`)}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;




