import { useState, useEffect } from 'react';
import { UserOutlined, LockOutlined, MailOutlined, GoogleOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { authContext } from '../component/UserContext';
import { useContext } from 'react';

export default function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();
    const {user,setUser} = useContext(authContext);

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
    });

    useEffect(()=>{
        setFormData({
            name: '',
            email: '',
            password: '',
        })
    },[isLogin]);

    const onChange=(e)=>{
         setFormData({
            ...formData,
            [e.target.name]: e.target.value,
         })
    }


    // Placeholder for form handling
    const handleSignupSubmit = async(e) => {
        e.preventDefault();
        console.log("Form submitted for signup");
        console.log(formData);
        try{
            const res = await axios.post('http://localhost:3000/auth/register', formData);
            alert(res.data.message);
            setIsLogin(true);
            setFormData({
                name: '',
                email: '',
                password: '',
            })
            console.log(res.data);
        }catch(error){
            console.log(error.response.data);
            alert(error.response.data.message);
        }
    };

    const handleLoginSubmit = async(e) => {
        e.preventDefault();
        console.log("Form submitted for login");
        console.log(formData);

       try{
            const res = await axios.post('http://localhost:3000/auth/login', formData);
            console.log(res.data);
            localStorage.setItem('token', res.data.token);
           localStorage.setItem('user', JSON.stringify(res.data.user));
            console.log(res.data.user);
            console.log('user :',localStorage.getItem('user'));
            setFormData({
                email: '',
                password: '',
            })
            setUser(res.data.user);

            if(res.data.user){
                navigate('/');
            }
        }catch(error){
            console.log(error.response.data);
            alert(error.response.data.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none ">
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-orange-200/50 rounded-full blur-3xl opacity-60"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-rose-200/50 rounded-full blur-3xl opacity-60"></div>
            </div>

            {/* Main Container */}
            <div className="bg-white z-10 w-full max-w-[1000px] h-screen sm:h-[85vh] sm:rounded-2xl shadow-2xl flex overflow-hidden relative">

                {/* Back to Home Button */}
                <div className="absolute top-5 left-5 z-20">
                    <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                        <ArrowLeftOutlined /> <span className="font-semibold text-sm">Back to Home</span>
                    </Link>
                </div>

                {/* Left Side - Image/Branding Section (Hidden on Mobile) */}
                <div
                    className={`hidden md:flex w-1/2 bg-linear-to-br from-orange-400 to-rose-500 relative items-center justify-center p-12 text-white overflow-hidden transition-all duration-700 ease-in-out transform`}
                >
                    <div className="relative z-10 text-center">
                        <h1 className="text-5xl font-extrabold mb-6 tracking-tight">
                            {isLogin ? "Welcome Back!" : "Join Us Today!"}
                        </h1>
                        <p className="text-lg opacity-90 mb-8 font-light">
                            {isLogin
                                ? "To keep connected with us please login with your personal info."
                                : "Enter your personal details and start your journey with us."}
                        </p>
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="border-2 border-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-orange-500 transition-all duration-300 transform hover:scale-105"
                        >
                            {isLogin ? "Sign Up" : "Sign In"}
                        </button>
                    </div>
                    {/* Abstract Circles Overlay */}
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
                </div>

                {/* Right Side - Form Section */}
                <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center relative bg-white">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">
                            {isLogin ? "Sign in to Account" : "Create Account"}
                        </h2>
                        {/* Mobile Toggle Alternative */}
                        <p className="md:hidden text-gray-500 mt-2 text-sm">
                            {isLogin ? "New here? " : "Already have an account? "}
                            <span
                                onClick={() => setIsLogin(!isLogin)}
                                className="text-orange-500 font-bold cursor-pointer hover:underline"
                            >
                                {isLogin ? "Sign Up" : "Sign In"}
                            </span>
                        </p>
                        <div className="flex justify-center gap-4 mt-6">
                            {/* Social Placeholder Buttons */}
                            {['G', 'f', 'in'].map((social, idx) => (
                                <button key={idx} className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:border-orange-500 hover:text-orange-500 transition-all shadow-sm">
                                    {social === 'G' ? <GoogleOutlined /> : <span className="font-serif font-bold">{social}</span>}
                                </button>
                            ))}
                        </div>
                        <p className="text-gray-400 text-sm mt-4">or use your email account</p>
                    </div>

                    <form className="space-y-4" onSubmit={isLogin ? handleLoginSubmit : handleSignupSubmit}>
                        {!isLogin && (
                            <div className="group relative">
                                <UserOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                                <input
                                    type="text"
                                    onChange={onChange}
                                    name="name"
                                    value={formData.name}
                                    placeholder="Name"
                                    className="w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-orange-200 transition-all"
                                    required
                                />
                            </div>
                        )}
                        <div className="group relative">
                            <MailOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                            <input
                                type="email"
                                onChange={onChange}
                                name="email"
                                value={formData.email}
                                placeholder="Email"
                                className="w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-orange-200 transition-all"
                                required
                            />
                        </div>
                        <div className="group relative">
                            <LockOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                            <input
                                type="password"
                                onChange={onChange}
                                name="password"
                                value={formData.password}
                                placeholder="Password"
                                className="w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-orange-200 transition-all"
                                required
                            />
                        </div>

                        {isLogin && (
                            <div className="text-right">
                                <a href="#" className="text-sm text-gray-400 hover:text-gray-600 hover:underline">Forgot your password?</a>
                            </div>
                        )}

                        <button
                            type="submit"

                            className="w-full bg-orange-500 text-white font-bold py-3 rounded-lg shadow-md hover:bg-orange-600 hover:shadow-lg transition-all transform hover:-translate-y-0.5 mt-4"
                        >
                            {isLogin ? "SIGN IN" : "SIGN UP"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
