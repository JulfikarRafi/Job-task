// 'use client';

// import React, { useEffect, useState } from 'react';
// import { useParams, useRouter } from 'next/navigation';

// const ProductDetails = () => {
//   const params = useParams();
//   const router = useRouter();
//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     fetch('/product.json')
//       .then((res) => res.json())
//       .then((data) => {
//         const foundProduct = data[params.id]; // Use id from URL
//         if (foundProduct) setProduct(foundProduct);
//         else router.push('/products'); // Redirect if product not found
//       })
//       .catch((err) => console.error('Error loading product:', err));
//   }, [params.id, router]);

//   if (!product) {
//     return <div className="text-center py-20">Loading product details...</div>;
//   }

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-8">
//       <h1 className="text-4xl font-bold mb-6 text-center">{product.name}</h1>
//       <div className="bg-white rounded-lg shadow-md p-6">
//         <p className="text-gray-700 mb-4">{product.description}</p>
//         <p className="text-lg font-semibold mb-2">Price: ${product.price.toFixed(2)}</p>
//         {/* Add more product details here if available */}
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;











'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

const ProductDetails = () => {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // 1️⃣ Fetch static products
        const resJson = await fetch('/product.json');
        const staticProducts = await resJson.json();

        // 2️⃣ Fetch MongoDB products
        const resDb = await fetch('/api/products');
        const dbProducts = await resDb.json();

        // Combine both
        const allProducts = [...staticProducts, ...dbProducts];

        // 3️⃣ Find product by id
        // If id is numeric, it's static JSON index
        const id = params.id;
        let foundProduct = allProducts[id]; // static products

        // If not found and id looks like MongoDB _id
        if (!foundProduct) {
          foundProduct = allProducts.find(p => p._id === id);
        }

        if (foundProduct) setProduct(foundProduct);
        else router.push('/products'); // Redirect if not found
      } catch (err) {
        console.error('Error loading product:', err);
      }
    };

    fetchProduct();
  }, [params.id, router]);

  if (!product) {
    return <div className="text-center py-20">Loading product details...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-6 text-center">{product.name}</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-700 mb-4">{product.description}</p>
        <p className="text-lg font-semibold mb-2">Price: ${parseFloat(product.price).toFixed(2)}</p>
        {/* Add more product details if available */}
      </div>
    </div>
  );
};

export default ProductDetails;

