
const offers={
    id:'1',
    name:'Offer 1',
    description:'this is a description of a offer',
    image:'https://i.ibb.co.com/KjvR45JZ/SL-040621-42020-22.jpg',
}



export default function Offer() {
    return (
        <div>
            
            <div className="mt-10 rounded-2xl  h-60 w-full overflow-hidden ">
                <div className='w-full h-full'>
                    <img className="w-full h-full object-cover" src={offers.image} alt={offers.name} />
                </div>
            </div>
        </div>
    );
}