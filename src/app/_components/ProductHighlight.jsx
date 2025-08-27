// 'use client';

// import React from 'react';

// const demoProducts = [
//   {
//     id: 1,
//     name: 'Wireless Headphones',
//     description: 'High-quality wireless headphones with noise cancellation.',
//     price: 99.99,
//     image: '/images/headphones.jpg', // Place an image in public/images/
//   },
//   {
//     id: 2,
//     name: 'Smart Watch',
//     description: 'Track your fitness and notifications with style.',
//     price: 149.99,
//     image: '/images/smartwatch.jpg',
//   },
//   {
//     id: 3,
//     name: 'Portable Speaker',
//     description: 'Compact speaker with amazing sound and Bluetooth connectivity.',
//     price: 79.99,
//     image: '/images/speaker.jpg',
//   },
// ];

// const ProductHighlight = () => {
//   return (
//     <section className="py-16 px-4 bg-gray-50">
//       <div className="max-w-7xl mx-auto">
//         <h2 className="text-3xl font-bold mb-8 text-center">Product Highlights</h2>

//         <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
//           {demoProducts.map((product) => (
//             <div
//               key={product.id}
//               className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow flex flex-col"
//             >
//               <div className="h-48 w-full">
//                 <img
//                   src={product.image}
//                   alt={product.name}
//                   className="object-cover w-full h-full"
//                 />
//               </div>
//               <div className="p-4 flex flex-col flex-1">
//                 <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
//                 <p className="text-gray-600 mb-4 flex-1">{product.description}</p>
//                 <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ProductHighlight;


'use client';

import React from 'react';

const demoProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation.',
    price: 99.99,
    image: 'https://i.ibb.co.com/gFypCpw8/1714969802192542.jpg',
  },
  {
    id: 2,
    name: 'Smart Watch',
    description: 'Track your fitness and notifications with style.',
    price: 149.99,
    image: 'https://i.ibb.co.com/ym78nHXw/Xiaomi-Black-Shark-S1-Pro-Smart-Watch-1.webp',
  },
  {
    id: 3,
    name: 'Portable Speaker',
    description: 'Compact speaker with amazing sound and Bluetooth connectivity.',
    price: 79.99,
    image: 'https://i.ibb.co.com/9m0QPpS2/Anker-Soundcore-Glow-Portable-Speaker-With-30-W-360-Sound-A3166-1.webp',
  },
];

const ProductHighlight = () => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Product Highlights</h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {demoProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="h-48 w-full">
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4 flex-1">{product.description}</p>
                <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductHighlight;

