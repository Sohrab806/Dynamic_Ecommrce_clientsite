import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MenuOutlined, CloseOutlined, HomeOutlined, AppstoreOutlined, ShoppingCartOutlined, UserOutlined, AppstoreAddOutlined, SettingOutlined, LogoutOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { authContext } from '../component/UserContext';
import { useContext } from 'react';
import CartIcon from '../pages/Cart/CartIcon';

export default function Layout({ children }) {
    // Placeholder for user auth state
    const [isOpen, setIsOpen] = useState(false);
    const {user,setUser} = useContext(authContext);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const navigate = useNavigate();
            
    
    

    return (
        <div>
            <nav className="p-4 bg-gradient-to-r from-orange-400 to-rose-400 text-white shadow-md">

                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div>
                        {/* Placeholder Logo */}
                        <span className="text-xl font-bold">BrandLogo</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <ul className="flex gap-6">
                            <li className="hover:text-amber-100 cursor-pointer"><Link to="/">Home</Link></li>
                            <li className="hover:text-amber-100 cursor-pointer"><Link to="/products">Products</Link></li>
                            <li className="hover:text-amber-100 cursor-pointer"><Link to="/services">Services</Link></li>
                            <li className="hover:text-amber-100 cursor-pointer"><Link to="/about">About</Link></li>
                            <li className="hover:text-amber-100 cursor-pointer"><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Desktop Auth Button */}
                      <div className="hidden md:flex gap-2 ">
                        <div className='flex items-center'>
                          <CartIcon/>
                        </div>
                        
                        {user ? (
                            // <button className="bg-white text-rose-500 px-4 py-1 rounded hover:bg-orange-50 transition">Sign Out</button>
                            <>

                                <div className="relative inline-block">
                                    <div className=' flex flex-col justify-center items-center'>
                                         <button
                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                        className="p-2 bg-gray-700 text-white rounded-full hover:bg-gray-600 transition"
                                    >
                                        <UserOutlined className='text-2xl ' />
                                    </button>
                                    <p className='text-white 
                                    text-xs hover:text-amber-100 cursor-pointer'>{user.name}</p>
                                 
                                    </div>

                                   


                                    {isDropdownOpen && (
                                <div className="border border-gray-700 absolute right-0 bg-gray-600 min-w-[180px] shadow-[0px_8px_16px_rgba(0,0,0,0.2)] rounded-md mt-2 py-2 z-50">
                                            <Link to="/dashboard/overview" className="block text-gray-100 hover:bg-gray-400 py-2 px-2 rounded"> <AppstoreAddOutlined className='p-2' />Dashboard</Link>
                                            <Link to="/dashboard/profile" className="block text-gray-100 hover:bg-gray-400 py-2 px-2 rounded">  <UserOutlined className='p-2' />Profile</Link>
                                            <Link to="/dashboard/settings" className="block text-gray-100 hover:bg-gray-400 py-2 px-2 rounded"> <SettingOutlined className='p-2' />Settings</Link>
                                            <a onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); }}

                                                href="#" className="block text-gray-100 hover:bg-gray-400 py-2 px-2 rounded"> <LogoutOutlined
                                                    className='p-2' />Sign Out</a> 
                                        </div>
                                    )}
                                </div>


                            </>
                        ) : (
                            <Link to="/login">
                                <button className="bg-white text-rose-500 px-4 py-1 rounded hover:bg-orange-50 transition">Sign In</button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
                            {isOpen ? (
                                <CloseOutlined />
                            ) : (
                                <MenuOutlined />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                {isOpen && (
                    <div className="md:hidden mt-4 pb-4 border-t border-white/20 pt-4 animate-in fade-in slide-in-from-top-5 duration-300">
                        <ul className="flex flex-col gap-4 items-center font-medium">
                            <li className="hover:text-amber-100 cursor-pointer"><Link to="/">Home</Link></li>
                            <li className="hover:text-amber-100 cursor-pointer"><Link to="/products">Products</Link></li>
                            <li className="hover:text-amber-100 cursor-pointer"><Link to="/services">Services</Link></li>
                            <li className="hover:text-amber-100 cursor-pointer"><Link to="/about">About</Link></li>
                            <li className="hover:text-amber-100 cursor-pointer"><Link to="/contact">Contact</Link></li>
                            <li className="mt-2">
                                {user ? (
                                    <button onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); }} className="bg-white text-rose-500 px-6 py-2 rounded-full hover:bg-orange-50 transition w-full shadow-sm">Sign Out</button>
                                ) : (
                                    <button onClick={navigate('/login')} className="bg-white text-rose-500 px-6 py-2 rounded-full hover:bg-orange-50 transition w-full shadow-sm">Sign In</button>
                                )}
                            </li>
                        </ul>
                    </div>
                )}
            </nav>

            <main className='p-2 pb-20 md:pb-2'>{children}</main>

            {/* Mobile Bottom Navigation */}
            <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-lg md:hidden z-50">

                <div className="flex justify-around items-center h-16">
                    <button onClick={() => navigate('/')} className="flex flex-col items-center justify-center w-full h-full hover:text-rose-500">
                        <HomeOutlined className="text-xl mb-1" />
                        <span className="text-xs font-medium">Home</span>
                    </button>
                    <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-rose-500 transition-colors">
                        <AppstoreOutlined className="text-xl mb-1" />
                        <span className="text-xs font-medium">Catgeories</span>
                    </button>
                    <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-rose-500 transition-colors relative">
                        <ShoppingCartOutlined className="text-xl mb-1" />
                        <span className="text-xs font-medium">Cart</span>
                        <span className="absolute top-2 right-6 bg-orange-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">3</span>
                    </button>
                    <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-rose-500 transition-colors">
                        <UserOutlined className="text-xl mb-1" />
                        <span className="text-xs font-medium">Account</span>
                    </button>
                </div>
            </div>
        </div>
    )
}