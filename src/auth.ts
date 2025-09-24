import { jwtDecode } from "jwt-decode";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  
  pages:{
signIn:'/auth/login'

  },
  
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },

      authorize: async (Credentials) => {
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, {
          method: "POST",
          body: JSON.stringify({
            email: Credentials?.email,
            password: Credentials?.password,
          }),

          headers: { "content-Type": "application/json" },
        });

        const payload = await res.json();


        if(payload.message === 'success'){

          const decodedToken:{id:string} = jwtDecode(payload.token); 
          // console.log("access token ",decoded)
      
        return {
     id: decodedToken.id ,
    user: payload.user ,
    token: payload.token

          }
             
        }

        else{

throw new Error( payload.message)

        }

     
      },
    }),
  ],

  callbacks:{


    async jwt({ token, user , trigger , session }) {
    

      if (user){

          token.user= user.user ;
    token.token= user.token;
      }
  
 if (trigger === "update" && session?.user) {
        token.user = {
          ...token.user,
          ...session.user 
        }
      }


      return token 
    } ,


 async session({ session, token }) {
    session.user = token.user ;
  
  return session;
    }





  }


   








};
