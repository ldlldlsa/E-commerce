import getProduct from "@/api/getProducts";
import MainSlider from "./_componets/slider/MainSlider";
import SliderCategories from "./_componets/SliderCategories/SliderCategories";
import SingleProduct from "./_componets/singleProduct/SingleProduct";
import { productType } from "@/types/product.type";
import Footer from './_componets/footer/Footer';


 
export default async function Home() {

 const res = await getProduct()
 
//  console.log(res)

  return (
   <>
   <div>

    <MainSlider/>

   <SliderCategories/>

<div className="container flex flex-wrap mx-auto my-12">
 
{res.map((currentProduct: productType)=> {

return <div className=' w-full md:w-1/2 lg:w-1/4   text-center xl:w-1/5' key={currentProduct._id}>
<div className='p-3'>

<SingleProduct product={currentProduct}/>

</div>


</div>




})}




</div>

   </div>

   <Footer/>
   </>
  
);
}
