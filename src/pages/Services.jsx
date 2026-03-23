import { useState } from "react";
import { UserOutlined, MailOutlined, PhoneOutlined, LockOutlined, ShopOutlined, IdcardOutlined, TrophyOutlined, HomeOutlined } from '@ant-design/icons';
import Layout from "../Layout/Layout";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {authContext} from "../component/UserContext";
import { useContext } from "react";




export default function Services() {
    const {user,setUser} = useContext(authContext);
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState('agent'); // 'agent' or 'vendor'
    const [formData, setFormData] = useState({
        // Common fields
        email: '',
        phone: '',
        password: '',

        // Agent fields
        fullName: '',
        agencyName: '',
        licenseNumber: '',
        experience: '',

        // Vendor fields
        owner:user?.name,
        shopName: '',
        businessType: 'Retailer',
        businessRegistrationNumber: '',
        businessAddress: '',
        description:''
    });



    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleVendorSubmit = async(e) => {
        e.preventDefault();

        const vendorData = {
            ownerName:formData.owner,
            shopName: formData.shopName,
            businessType: formData.businessType,
            businessRegistrationNumber: formData.businessRegistrationNumber,
            businessAddress: formData.businessAddress,
            description:formData.description,
            email:formData.email,
            phone:formData.phone,
            password:formData.password,
        }
        console.log('Registration Data:', { role: selectedRole, ...vendorData });

        try{
          const response = await axios.post('http://localhost:3000/shop/register', vendorData ,{
            headers:{
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          });
          console.log('Registration successful:', response.data);
           setFormData({
            owner:user?.name,
            shopName: '',
            businessType: 'Retailer',
            businessRegistrationNumber: '',
            businessAddress: '',
            description:'',
            phone:'',
            email:'',
            password:''
          })
        }catch(error){
            console.error('Registration failed:', error.response.data);
            alert('the issu is ',error.message)
        }
        alert(`${selectedRole === 'agent' ? 'Agent' : 'Vendor'} registration submitted! Check console for details.`);
    };

    const handleAgentSubmit = async(e) => {
        e.preventDefault();
        const agentData = {
            fullName: formData.fullName,
            agencyName: formData.agencyName,
            licenseNumber: formData.licenseNumber,
            experience: formData.experience,
            email:formData.email,
            phone:formData.phone,
            password:formData.password,
        }
        console.log('Registration Data:', { role: selectedRole, ...agentData });

        // try{
        //   const response = await axios.post('http://localhost:3000/shop/register', { role: selectedRole, ...formData });
        //   console.log('Registration successful:', response.data);
        // }catch(error){
        //     console.error('Registration failed:', error);
        // }
        alert(`${selectedRole === 'agent' ? 'Agent' : 'Vendor'} registration submitted! Check console for details.`);
    };

    return (
        <Layout>
            <section className="space-y-8 md:space-y-12">
                {/* Hero Banner */}
                <div className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] overflow-hidden rounded-2xl">
                    <img
                        className="w-full h-full object-cover"
                        src="https://i.ibb.co/rRny6h26/pexels-kampus-8422691.jpg"
                        alt="pexels kampus 8422691"
                    />
                    <div className="absolute inset-0 bg-black/50 rounded-2xl"></div>
                    <div className="absolute inset-0 flex items-center justify-center px-4">
                        <div className="text-center">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 md:mb-4">
                                Our Services
                            </h1>
                            <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto">
                                Delivering excellence with every order
                            </p>
                        </div>
                    </div>
                </div>

                <div className="py-6 md:py-8 max-w-6xl mx-auto">
                    <h1 className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
                        Make Your Business Thriving
                    </h1>
                    <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                        Transform your entrepreneurial vision into reality by joining our thriving marketplace ecosystem. Whether you're an experienced agent looking to expand your client portfolio or a passionate vendor ready to showcase your products, we provide the perfect platform to accelerate your growth. Unlock exclusive access to a vast network of motivated buyers, cutting-edge business tools, and dedicated support that empowers you to scale effortlessly. Together, we'll help you build lasting relationships, maximize your revenue potential, and achieve the success you've always dreamed of. Your journey to business excellence starts here—take the first step today.
                    </p>
                </div>

                {/* Registration Form Section */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 md:p-10 lg:p-12">
                    <div className="max-w-4xl mx-auto">
                        {/* Section Header */}
                        <div className="text-center mb-8">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3">
                                Join Our Network
                            </h2>
                            <p className="text-gray-600 text-sm md:text-base">
                                Register as an Agent or Vendor and start growing your business with us
                            </p>
                        </div>

                        {/* Role Selection Toggle */}
                        <div className="flex justify-center mb-8">
                            <div className="bg-white rounded-full p-1 shadow-md inline-flex">
                                <button
                                    type="button"
                                    onClick={() => setSelectedRole('agent')}
                                    className={`px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${selectedRole === 'agent'
                                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                                        : 'text-gray-600 hover:text-gray-800'
                                        }`}
                                >
                                    🏢 Agent
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSelectedRole('vendor')}
                                    className={`px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${selectedRole === 'vendor'
                                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                                        : 'text-gray-600 hover:text-gray-800'
                                        }`}
                                >
                                    🏪 Vendor
                                </button>
                            </div>
                        </div>

                        {/* Registration Form */}
                        <form onSubmit={selectedRole === 'agent' ? handleAgentSubmit : handleVendorSubmit} className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                {/* Agent-Specific Fields */}
                                {selectedRole === 'agent' && (
                                    <>
                                        {/* Full Name */}
                                        <div className="group relative">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Full Name *
                                            </label>
                                            <UserOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleInputChange}
                                                placeholder="John Doe"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                                required
                                            />
                                        </div>

                                        {/* Agency Name */}
                                        <div className="group relative">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Agency Name *
                                            </label>
                                            <ShopOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                            <input
                                                type="text"
                                                name="agencyName"
                                                value={formData.agencyName}
                                                onChange={handleInputChange}
                                                placeholder="ABC Real Estate"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                                required
                                            />
                                        </div>

                                        {/* License Number */}
                                        <div className="group relative">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                License Number *
                                            </label>
                                            <IdcardOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                            <input
                                                type="text"
                                                name="licenseNumber"
                                                value={formData.licenseNumber}
                                                onChange={handleInputChange}
                                                placeholder="AG-123456"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                                required
                                            />
                                        </div>

                                        {/* Years of Experience */}
                                        <div className="group relative">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Years of Experience *
                                            </label>
                                            <TrophyOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                            <input
                                                type="number"
                                                name="experience"
                                                value={formData.experience}
                                                onChange={handleInputChange}
                                                placeholder="5"
                                                min="0"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                                required
                                            />
                                        </div>
                                    </>
                                )}

                                {/* Vendor-Specific Fields */}
                                {selectedRole === 'vendor' && (
                                    <>
                                        {/* Business Name */}
                                        <div className="group relative">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Business Name *
                                            </label>
                                            <ShopOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                            <input
                                                type="text"
                                                name="shopName"
                                                value={formData.shopName}
                                                onChange={handleInputChange}
                                                placeholder="ABC Supplies Ltd"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                                required
                                            />
                                        </div>

                                        {/* Contact Person */}
                                        <div className="group relative">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Contact Person *
                                            </label>
                                            <UserOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                            <input
                                                type="text"
                                                name="owner"
                                                value={user?.name}
                                                onChange={handleInputChange}
                                                placeholder="John Smith"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                                required
                                            />
                                        </div>

                                        {/* Business Type */}
                                        <div className="group relative">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Business Type *
                                            </label>
                                            <select
                                                name="businessType"
                                                value={formData.businessType}
                                                onChange={handleInputChange}
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                                required
                                            >
                                                {/* <option value="">Select Type</option>
                                                <option value="manufacturer">Manufacturer</option>
                                                <option value="wholesaler">Wholesaler</option>
                                                <option value="distributor">Distributor</option> */}
                                                <option value="retailer">Retailer</option>
                                                {/* <option value="other">Other</option> */}
                                            </select>
                                        </div>

                                        {/* Tax ID */}
                                        <div className="group relative">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Tax ID / Business Registration *
                                            </label>
                                            <IdcardOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                            <input
                                                type="text"
                                                name="businessRegistrationNumber"
                                                value={formData.businessRegistrationNumber}
                                                onChange={handleInputChange}
                                                placeholder="TAX-123456789"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                                required
                                            />
                                        </div>

                                        {/* Business Address */}
                                        <div className="group relative md:col-span-2">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Business Address *
                                            </label>
                                            <HomeOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                            <textarea
                                                name="businessAddress"
                                                value={formData.businessAddress}
                                                onChange={handleInputChange}
                                                placeholder="123 Business Street, City, State, ZIP"
                                                rows="2"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all resize-none"
                                                required
                                            />
                                        </div>

                                         <div className="group relative md:col-span-2">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Description *
                                            </label>
                                            <HomeOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                            <textarea
                                                name="description"
                                                value={formData.description}
                                                onChange={handleInputChange}
                                                placeholder="Description"
                                                rows="2"
                                                className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all resize-none"
                                                required
                                            />
                                        </div>
                                    </>
                                )}

                                {/* Common Fields */}
                                {/* Email */}
                                <div className="group relative">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email Address *
                                    </label>
                                    <MailOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="email@example.com"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                        required
                                    />
                                </div>

                                {/* Phone */}
                                <div className="group relative">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Phone Number *
                                    </label>
                                    <PhoneOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="+1 (555) 123-4567"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                        required
                                    />
                                </div>

                                {/* Password */}
                                <div className="group relative md:col-span-2">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Password *
                                    </label>
                                    <LockOutlined className="absolute left-3 top-[42px] text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        placeholder="Create a strong password"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400 transition-all"
                                        required
                                        minLength="8"
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="mt-8">
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 md:py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] text-sm md:text-base"
                                >
                                    Register as {selectedRole === 'agent' ? 'Agent' : 'Vendor'}
                                </button>
                                <p className="text-center text-gray-500 text-xs md:text-sm mt-4">
                                    By registering, you agree to our Terms of Service and Privacy Policy
                                </p>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="bg-gradient-to-r from-orange-600 to-pink-600 rounded-2xl p-6 md:p-10 lg:p-12 text-center">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">
                        Need Help?
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 md:mb-8 max-w-2xl mx-auto px-4">
                        Our customer support team is ready to assist you with any questions or concerns
                    </p>
                    <button className="bg-white text-purple-600 font-semibold px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 text-sm md:text-base">
                        Contact Support
                    </button>
                </div>
            </section>
        </Layout>
    );
}