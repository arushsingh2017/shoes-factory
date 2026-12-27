import React from 'react'
import { Link, useParams } from 'react-router-dom'
import shoesList from '../data/shoeUpperProducts'
import ProductDetails from '../component/ProductDetails';


export default function ProductDetailsPage() {
     const { code } = useParams();

  const product = shoesList.find(
    (item) => item.code === code
  );
 if (!product) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center px-4">
        <h2 className="text-3xl font-bold text-[#071B3B]">
          Product Not Found
        </h2>

        <p className="text-gray-500 mt-3">
          Sorry, this shoe upper design is not available.
        </p>

        <Link
          to="/products"
          className="mt-6 bg-[#071B3B] text-white px-6 py-3 rounded-md"
        >
          Back to Products
        </Link>
      </section>
    );
  }
  return <ProductDetails product={product} />;
}
