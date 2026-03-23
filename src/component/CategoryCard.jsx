 export default function CategoryCard({ image, title }) {
    return (
     <>
       <section>

                <div className=' mt-13 p-5 grid  gap-10 lg:gap-15  grid-cols-1 md:grid-cols-2 lg:flex lg:justify-center lg:items-center place-items-center '>


                    <div className='  w-72 h-60 bg-white overflow-hidden rounded shadow-lg'>

                        <div className=' h-2/3'>
                            <img className='w-full h-full object-cover' src="https://i.ibb.co/1JYCB7GG/bowl-full-peppers-black-table.jpg" alt="bowl full peppers black table" border="0"></img>
                        </div>

                        <div className=' bg-gray-50 h-1/3 flex items-center justify-center'>
                            <h1 className='text-2xl font-bold text-gray-800 hover:text-orange-500 transition-colors duration-300 cursor-pointer '>
                                Vagetable
                            </h1>
                        </div>


                    </div>
                    <div className='   w-72 h-60 bg-white overflow-hidden rounded shadow-lg'>

                        <div className=' h-2/3'>
                            <img className='w-full h-full object-cover' src="https://i.ibb.co/2QjBQ1v/vertical-view-delicious-homemade-chips-pepper-bowl-mayonnaise-ketchup-sauce-with-spoon-newspaper-gra.jpg" alt="bowl full peppers black table" border="0"></img>
                        </div>

                        <div className=' bg-gray-50 h-1/3 flex items-center justify-center'>
                            <h1 className='text-2xl font-bold text-gray-800 hover:text-orange-500 transition-colors duration-300 cursor-pointer '>
                              Snacks
                            </h1>
                        </div>


                    </div>

                    <div className='  w-72 h-60 bg-white overflow-hidden rounded shadow-lg'>
                        <div className=' h-2/3'>
                            <img className='w-full h-full object-cover' src="https://i.ibb.co/3yZwDqCh/plastic-bottle-water-ice-cup.jpg" alt="Bottle and some ice" border="0"></img>
                        </div>

                        <div className=' bg-gray-50 h-1/3 flex items-center justify-center'>
                            <h1 className='text-2xl font-bold text-gray-800 hover:text-orange-500 transition-colors duration-300 cursor-pointer '>
                                Bevarage
                            </h1>
                        </div>


                    </div>
                    <div className='  w-72 h-60 bg-white overflow-hidden rounded shadow-lg'>
                        <div className=' h-2/3'>
                            <img className='w-full h-full object-cover' src="https://i.ibb.co/8TRYQQj/flat-lay-composition-cleaning-products-with-copyspace.jpg" alt="Cleaning products" border="0"></img>
                        </div>

                        <div className=' bg-gray-50 h-1/3 flex items-center justify-center'>
                            <h1 className='text-2xl font-bold text-gray-800 hover:text-orange-500 transition-colors duration-300 cursor-pointer '>
                                Cleaning Products
                            </h1>
                        </div>


                    </div>
                </div>
            </section>
     </>  
    )
}