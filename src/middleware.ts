import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware( request :NextRequest  ){


const token = await  getToken({ req : request})



    if(token){

if(request.nextUrl.pathname === "/auth/login" || request.nextUrl.pathname === "/auth/register"   ){


    return  NextResponse.redirect( new URL( '/' ,  request.url  ) )


}

else{

   return NextResponse.next()



}

 

    }




else{

if(request.nextUrl.pathname === '/cart'){

 return  NextResponse.redirect( new URL( '/auth/login' ,  request.url  ) )

}


else{

return NextResponse.next()


}



    

}





}


export const config = {
  matcher: ['/cart', '/auth/login' , '/auth/register' ] , /// protect routes 

}




/*



import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
// This function can be marked `async` if using `await` inside

export function middleware(request: NextRequest) {
  return NextResponse.redirect(new URL('/home', request.url))
}
 
// See "Matching Paths" below to learn more






*/