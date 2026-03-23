export default function Shopcard({ categories = [] }) {
  return (
    <>
    <div>
        <div className="mb-16 h-40 flex w-full justify-center">
            {categories.map((category)=>{
                return(
                    <div className="rounded-xl mx-3 w-50 h-40 overflow-hidden bg-white shadow-lg" key={category._id}>
                        <div className=" h-2/3 bg-gray-300 overflow-hidden ">
                            <img className='w-full h-full object-cover' src={category.image} alt={category.name} />
                        </div>
                        <div className="h-1/3 flex items-center justify-center">
                            <h3 className="text-xl font-bold">{category.name}</h3> 
                        </div>
                     
                    </div>
                )
            }) }
        </div>
    </div>
    </>
  );
}