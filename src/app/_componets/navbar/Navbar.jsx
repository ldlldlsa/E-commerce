
"use client"


import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useContext, useState } from 'react'
import { signOut, useSession } from "next-auth/react"
import { CartContext } from '@/context/CartContext'
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const { data: session } = useSession()
  const { numberOfCartItem } = useContext(CartContext)
  const pathName = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  function logOut() {
    signOut({ callbackUrl: '/auth/login' })
  }

  return (
    <nav className='bg-black text-white p-5'>
      <div className='container mx-auto flex justify-between items-center'>
        
     <div className='flex items-center gap-6'>
          <i className="fa-solid fa-cart-shopping"></i>
          <span className=" font-bold text-2xl text-[#0aad0a]  "> FreshCart  </span>
          <ul className='hidden md:flex gap-8'>
            <li className={pathName === "/" ? "active" : ""}><Link className='hover:text-green-300' href="/">Home</Link></li>
            <li className={pathName === "/products" ? "active" : ""}><Link className='hover:text-green-300' href="/products">Products</Link></li>
           
            {session && (
              <li className={pathName === "/cart" ? "active relative" : "relative"}>
                <Link className='hover:text-green-300' href="/cart">
                  Cart
                  {numberOfCartItem > 0 && (
                    <span className='absolute -top-2 -right-3 bg-slate-50 size-5 rounded-full flex justify-center items-center text-red-600 text-xs'>
                      {numberOfCartItem}
                    </span>
                  )}
                </Link>
              </li>
            )}
            <li className={pathName === "/brands" ? "active" : ""}><Link className='hover:text-green-300' href="/brands">Brands</Link></li>
            <li className={pathName === "/wishList" ? "active" : ""}><Link className='hover:text-green-300' href="/wishList"> Wish list</Link></li>
          </ul>
        </div>



        {/* Left - Auth (Desktop) */}
        <ul className='hidden md:flex gap-4'>
          {session ? (
            <div className='flex gap-4 items-center'>
       <div className='bg-green-600 size[30px] p-3 rounded-full'>
<DropdownMenu >
  <DropdownMenuTrigger>Setting</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel> <li>Hi <span className='text-purple-800'> {session?.user.name}   </span>  </li> </DropdownMenuLabel>
    <DropdownMenuLabel> <li> <span className='text-purple-800'> {session?.user.email}   </span>  </li> </DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem> <Link className=" cursor-pointer hover:text-red-600 " href='/forgotPassword'> <span> Change Password </span>   </Link>  </DropdownMenuItem>
    <DropdownMenuItem> <Link className=" cursor-pointer hover:text-red-600" href='/updateLoggedUser'> <span> Update Your info </span>   </Link>  </DropdownMenuItem>
    <DropdownMenuItem> <Link className=" cursor-pointer hover:text-red-600" href='/updateYourPassword'> <span> Update Your Password </span>   </Link>  </DropdownMenuItem>
   
  </DropdownMenuContent>
</DropdownMenu>

                </div>

              <li onClick={logOut}><span className='cursor-pointer'>Sign out</span></li>
              
            </div>
          ) : (
            <>
              <li><Link href="auth/register">Register</Link></li>
              <li><Link href="auth/login">Login</Link></li>
            </>
          )}
        </ul>

        {/* Toggle Button - Mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-4 bg-gray-900 p-4 rounded-lg">
          <ul className='flex flex-col items-center gap-4 '>
            <li className="hover:text-green-300 "><Link href="/">Home</Link></li>
            <li className="hover:text-green-300 "><Link href="/products">Products</Link></li>
            <li className="hover:text-green-300 "><Link href="/wishList">Wish List </Link></li>

            {session && (
              <li  className="relative hover:text-green-300">
                <Link href="/cart">
                  Cart
                  {numberOfCartItem > 0 && (
                    <span className='absolute -top-2 -right-3 bg-slate-50 size-5 rounded-full flex justify-center items-center text-red-600 text-xs'>
                      {numberOfCartItem}
                    </span>
                  )}
                </Link>
              </li>
            )}
            <li className="hover:text-green-300 "><Link href="/brands">Brands</Link></li>
          </ul>

          <ul className='flex flex-col gap-4 mt-4 border-t border-gray-700 pt-4 items-center'>
            {session ? (
              <>
                    <div className='bg-green-600 size[30px] p-3 rounded-full cursor-pointer'>
<DropdownMenu >
  <DropdownMenuTrigger>Settings</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel> <li>Hi <span className='text-purple-800'> {session?.user.name}   </span>  </li> </DropdownMenuLabel>
    <DropdownMenuLabel> <li> <span className='text-purple-800'> {session?.user.email}   </span>  </li> </DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem> <Link className=" cursor-pointer hover:text-red-600 " href='/forgotPassword'> <span> Change Password </span>   </Link>  </DropdownMenuItem>
    <DropdownMenuItem> <Link className=" cursor-pointer hover:text-red-600" href='/updateLoggedUser'> <span> Update Your info </span>   </Link>  </DropdownMenuItem>
    <DropdownMenuItem> <Link className=" cursor-pointer hover:text-red-600" href='/updateYourPassword'> <span> Update Your Password </span>   </Link>  </DropdownMenuItem>
   
  </DropdownMenuContent>
</DropdownMenu>

                </div>
              
                <li onClick={logOut}><span className='cursor-pointer hover:text-green-300'>Sign out</span></li>
                <li>Hi {session?.user.name} </li>
              </>
            ) : (
              <>
             
                <li><Link href="auth/register">Register</Link></li>
                <li><Link href="auth/login">Login</Link></li>
              </>
            )}
          </ul>
        </div>
      )}
    </nav>
  )
}

