import { useState, useEffect } from 'react';
import { RocketOutlined, SafetyCertificateOutlined, CustomerServiceOutlined } from '@ant-design/icons';
import Layout from "../Layout/Layout";
import { useContext } from 'react';
import { authContext } from '../component/UserContext';
import { useNavigate } from 'react-router-dom';
import CategoryCard from '../component/CategoryCard';
import ShopCarousel from '../component/ShopCard';
import Section01 from './Home/Section01';
import { CustomerFeedback } from './Review _Footer/Feedbackandfooter';
import { Footer } from './Review _Footer/Feedbackandfooter';


export default function Home() {
    const {user} = useContext(authContext);
    const navigate = useNavigate();
    const images = [
        {
            id: 1,
            image: "https://i.ibb.co/7NbfDJQH/top-view-chips-popcorn-bowls-black-horizontal.jpg",
        },
        {
            id: 2,
            image: "https://i.ibb.co/nMQ2sYBj/cleaners.png",
        },
        {
            id: 3,
            image: "https://i.ibb.co/L3jKFbn/world-health-day-celebration-with-healthy-food.jpg",
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
        }, 30000); // Change image every 3 seconds

        return () => clearInterval(interval);
    }, [images.length]);

     useEffect(()=>{
        if(user){
            navigate('/');
        }
        
    },[user])

    return (
        <Layout>
            <section>
                <div className="w-full flex justify-center items-center">
                    {/* Carousel Container - Responsive Height */}
                    <div className="relative overflow-hidden rounded-lg shadow-lg w-full h-[300px] sm:h-[400px] md:h-[500px] lg:w-400  lg:h-[750px] flex justify-center items-center">
                        <img
                            src={images[currentIndex].image}
                            alt={`Slide ${currentIndex + 1}`}
                            className="w-full h-full lg:object-cover  object-cover transition-all duration-700 ease-in-out"
                        />
                        {/* Overlay */}
                        {/* Overlay with Text */}
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white p-4">
                            <h2 className="text-3xl md:text-5xl font-bold mb-2 shadow-sm">Welcome to Our Store</h2>
                            <p className="text-lg md:text-xl mb-6 max-w-lg shadow-sm">Discover the best products at unbeatable prices.</p>
                            <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-full transition duration-300 shadow-md transform hover:scale-105">
                                Shop Now
                            </button>
                        </div>
                    </div>


                </div>

                <div className='relative z-20 w-[90%] md:w-[80%] bg-white -mt-16 mx-auto rounded-xl shadow-lg p-6 flex flex-col md:flex-row justify-around items-center gap-6'>
                    {/* Feature 1 */}
                    <div className="flex items-center gap-4">
                        <RocketOutlined className="text-4xl text-orange-500" />
                        <div>
                            <h3 className="text-gray-800 font-bold text-lg">Free Shipping</h3>
                            <p className="text-gray-500 text-sm">On all orders over $50</p>
                        </div>
                    </div>

                    {/* Divider for Desktop */}
                    <div className="hidden md:block w-px h-12 bg-gray-200"></div>

                    {/* Feature 2 */}
                    <div className="flex items-center gap-4">
                        <SafetyCertificateOutlined className="text-4xl text-orange-500" />
                        <div>
                            <h3 className="text-gray-800 font-bold text-lg">Secure Payment</h3>
                            <p className="text-gray-500 text-sm">100% protected payments</p>
                        </div>
                    </div>

                    {/* Divider for Desktop */}
                    <div className="hidden md:block w-px h-12 bg-gray-200"></div>

                    {/* Feature 3 */}
                    <div className="flex items-center gap-4">
                        <CustomerServiceOutlined className="text-4xl text-orange-500" />
                        <div>
                            <h3 className="text-gray-800 font-bold text-lg">24/7 Support</h3>
                            <p className="text-gray-500 text-sm">Dedicated support team</p>
                        </div>
                    </div>
                </div>
            </section>

          
          {/* <CategoryCard/> */}
          <ShopCarousel/>
          <Section01/>
          <CustomerFeedback/>
          <Footer/>



          
        </Layout>
    )
}
