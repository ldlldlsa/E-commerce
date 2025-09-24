"use client"

import addToWishList from "@/wishListAction/addToWishList"
import deleteFromWishList from "@/wishListAction/deleteFromWishList"
import { useState } from "react"
import { toast } from "sonner"

export default function HeartIcont({cartId}  : {cartId:string}) {

 const [heart, setHeart] = useState (false)



async function handleWishList(cartId :string) {



if(!heart){

    const res = await addToWishList(cartId)
    console.log(res)

    if(res.status === 'success'){

toast.success(res.message,{
position:"top-center",
duration:2000

})

    }

    // alert('work heart')


}


else{

const res = await deleteFromWishList(cartId)
console.log(res)

    if(res.status === 'success'){

toast.success(res.message,{
position:"top-center",
duration:2000

})

    }

}



}


  return (
    
  <>
  <button onClick={()=>handleWishList(cartId)} >

<i className={` fa-solid ${heart? "fa-heart" : " fa-heart-broken  "     }   text-red-600  `}  onClick={()=>  setHeart(!heart)   }  ></i>
  </button>
  
  
      </> 
     
  )
}
