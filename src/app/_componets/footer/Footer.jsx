import Link from 'next/link'
import React from 'react'


export default function Footer() {
  return (
    
    <>
    

<footer className=" w-full bg-gray-300 rounded-lg shadow-sm m-4">
  <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
    <div className="sm:flex sm:items-center sm:justify-between">
   <span className="text-green-500 text-3xl "> Fresh Cart  </span>
      <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 dark:text-gray-400">
        <li>
          <Link href="/" className="hover:underline  me-4 md:me-6"> Home  </Link>
        </li>
        <li>
          <Link href="/products" className="hover:underline me-4 md:me-6"> Products </Link>
        </li>
        <li>
          <Link href="/brands" className="hover:underline me-4 md:me-6"> Brands </Link>
        </li>
        <li>
          <Link href="/wishList" className="hover:underline ">Wish List </Link>
        </li>
      </ul>
    </div>
    <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
    <span className="block text-sm sm:text-center dark:text-gray-400">© 2023  All Rights Reserved.</span>
  </div>
</footer>

    
    
    
    </>


  )
}
