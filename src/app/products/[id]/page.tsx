
import { getSingleProduct } from '@/api/getSingleProduct'
import AddBtn from '@/app/_componets/addBtn/AddBtn'
import relatedCategory from '@/productCategory/relatedCategory.Action';
import Image from 'next/image'
import { productType } from "@/types/product.type";
import SingleProduct from "@/app/_componets/singleProduct/SingleProduct";


export default  async function singleProduct({params} : {params: Promise<{id: string}>}) {
  const {id} = await params ;

const  response = await getSingleProduct(id)

  const res = await  relatedCategory(response.category._id)
  const data = res.data



    return (
   
<>

<div className='container  my-8  h-[80%]   mx-auto'>

<div className='flex justify-center items-center '>
<div className='w-2/5 bg-green-400'>
{<Image src={response.imageCover} alt="" width={500} height={500} className='w-full' /> }


</div>

<div className='w-2/3 text-center ' >

<h2 className=' text-2xl font-bold mb-5'> {response.title} </h2>
<p> {response.description } </p>

<p className='my-2'> {response.name}  </p>

<div className='flex justify-between px-5'>

<span>
{response.price+" Egp"}
</span>

<span>
<i className='fas fa-star text-yellow-300'></i>
{response.ratingsAverage}

</span>


</div>


<AddBtn id = {response.id} />



</div>

</div>



<div className="w-[90%] flex flex-wrap mx-auto my-12">
 
{data.map((currentProduct: productType)=> {

return <div className=' w-full md:w-1/2 lg:w-1/4   text-center xl:w-1/5' key={currentProduct._id}>
<div className='p-3'>

<SingleProduct product={currentProduct}/>

</div>


</div>




})}





</div>


</div>




</>





  )

}
