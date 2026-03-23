import { useEffect, useState } from "react";
import { EditOutlined, PlusOutlined, CloseOutlined, DragOutlined, CheckOutlined, SettingOutlined } from "@ant-design/icons";
import axios from "axios";
import ColorPicker from "./ColorPicker";
import NavLinkRow from "./NavLinkRow";
import HeroBanner from "./HeroBanner";




export default function SiteSettingsTab() {
    const [saved, setSaved] = useState(false);
    const [brand, setBrand] = useState({
        name: 'FreshMart',
        tagline: 'Fresh at your door',
        logo: '',
        primaryColor: '#f97316',
        secondaryColor: '#16a34a',
    });
     const [navLinks, setNavLinks] = useState([
        { label: 'Home',   href: 'home',   isActive: true,  order: 0 },
        { label: 'Shop',   href: 'shop',   isActive: true,  order: 1 },
        { label: 'Offers', href: 'offers', isActive: true,  order: 2 },
        { label: 'About',  href: 'about',  isActive : false, order: 3 },
    ]);

    const [logoPreview, setLogoPreview] = useState('');

    const BrandonSave=async()=>{
        try{
            const response=await axios.post("http://localhost:3000/setting/brand",
                {
                
                    brand
                },
                {
                    headers:{
                        "Content-Type":"application/json",
                        "Authorization":`Bearer ${localStorage.getItem("token")}`
                    }
                }
            )
            console.log(response.data);
        }
        catch(error){
            console.log(error);
        }
    }

    const onSave=async(e)=>{
        e.preventDefault();
        const nav = [...navLinks]
        .sort((a, b) => a.order - b.order)
        .map((link, idx) => ({ ...link, order: idx })); 
        console.log(brand);
        console.log(nav);
        try{
            const response=await axios.post("http://localhost:3000/setting/navlinks",
                {
                
                    nav
                },
                {
                    headers:{
                        "Content-Type":"application/json",
                        "Authorization":`Bearer ${localStorage.getItem("token")}`
                    }
                }
            )
            console.log(response.data);
        }
        catch(error){
            console.log(error);
        }
        
       
    }

    useEffect(()=>{
        const fetchNavLinks=async()=>{
            try{
                const response=await axios.get("http://localhost:3000/setting/navlinks"
                    // ,
                    // {
                    //     headers:{
                    //         "Content-Type":"application/json",
                    //         "Authorization":`Bearer ${localStorage.getItem("token")}`
                    //     }
                    // }
                )
                console.log(response.data);
                   if (!Array.isArray(response.data.data) || response.data.data.length === 0) return;

            const sorted = [...response.data.data].sort((a, b) => a.order - b.order);
            setNavLinks(sorted);
            }
            catch(error){
                console.log(error);
            }
        }
        fetchNavLinks();
    },[])

   

    const handleLogoUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setLogoPreview(reader.result);
        reader.readAsDataURL(file);
    };

    const updateLink = (i, key, val) => {
        setNavLinks(prev => prev.map((l, idx) => idx === i ? { ...l, [key]: val } : l));
    };

   const addLink = () => {
    setNavLinks(prev => [
        ...prev,
        { label: '', href: '', isActive: true, order: prev.length }
        
    ]);
};

    const removeLink = (i) => {
        setNavLinks(prev => prev.filter((_, idx) => idx !== i).map((l, idx) => ({ ...l, order: idx })));
    };

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
        // call your API here:
        // await api.put('/settings/brand', brand)
        // await api.put('/settings/navbar', { links: navLinks })
    };

    return (
        <div className="space-y-8">

            {/* ── Brand Identity ── */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                        <EditOutlined className="text-xl" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Brand Identity</h2>
                        <p className="text-sm text-gray-500 font-medium italic">Your store's name, logo, and colors</p>
                    </div>
                </div>

                {/* Logo upload */}
                <div className="mb-6">
                    <label className="text-sm font-bold text-gray-600 block mb-2">Brand Logo</label>
                    <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden bg-gray-50">
                            {logoPreview
                                ? <img src={logoPreview} alt="logo" className="w-full h-full object-contain p-1" />
                                : <span className="text-2xl text-gray-300">🖼</span>
                            }
                        </div>
                        <div>
                            <label className="cursor-pointer px-4 py-2 bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-sm rounded-xl transition-colors">
                                Upload Logo
                                <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                            </label>
                            <p className="text-xs text-gray-400 mt-1">PNG, SVG or JPG recommended</p>
                        </div>
                        {/* Or paste URL */}
                        <div className="flex-1">
                            <input
                                placeholder="Or paste image URL..."
                                value={brand.logo}
                                onChange={e => setBrand({ ...brand, logo: e.target.value })}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-400 outline-none text-sm text-gray-600 transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Name & Tagline */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-600">Brand Name</label>
                        <input
                            value={brand.name}
                            onChange={e => setBrand({ ...brand, name: e.target.value })}
                            placeholder="Your store name"
                            className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-400 outline-none font-bold text-gray-800 transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-600">Tagline</label>
                        <input
                            value={brand.tagline}
                            onChange={e => setBrand({ ...brand, tagline: e.target.value })}
                            placeholder="Short catchy tagline"
                            className="w-full px-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-400 outline-none text-gray-700 transition-all"
                        />
                    </div>
                </div>

                {/* Colors */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <ColorPicker
                        label="Primary Color"
                        value={brand.primaryColor}
                        onChange={v => setBrand({ ...brand, primaryColor: v })}
                    />
                    <ColorPicker
                        label="Secondary Color"
                        value={brand.secondaryColor}
                        onChange={v => setBrand({ ...brand, secondaryColor: v })}
                    />
                </div>

                {/* Live preview pill */}
                <div className="p-4 bg-gray-50 rounded-2xl">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Live Preview</p>
                    <div className="flex items-center gap-3">
                        {(logoPreview || brand.logo) && (
                            <img src={logoPreview || brand.logo} alt="preview" className="h-8 w-8 object-contain rounded-lg" />
                        )}
                        <span className="font-bold text-lg" style={{ color: brand.primaryColor }}>
                            {brand.name || 'Your Brand'}
                        </span>
                        <span className="text-sm text-gray-400">{brand.tagline}</span>
                        <div className="ml-auto flex gap-2">
                            <div className="w-6 h-6 rounded-full border-2 border-white shadow" style={{ backgroundColor: brand.primaryColor }} />
                            <div className="w-6 h-6 rounded-full border-2 border-white shadow" style={{ backgroundColor: brand.secondaryColor }} />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Navbar Links ── */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center text-violet-500">
                        <SettingOutlined className="text-xl" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Navbar Links</h2>
                        <p className="text-sm text-gray-500 font-medium italic">Add, remove or toggle navigation items</p>
                    </div>
                </div>

                {/* Column headers */}
                <div className="grid grid-cols-2 gap-2 px-10 mb-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Label</span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">URL Path</span>
                </div>

                <div className="space-y-2 mb-4">
                    {navLinks.map((link, i) => (
                        <NavLinkRow
                            key={i}
                            link={link}
                            index={i}
                            onChange={updateLink}
                            onRemove={removeLink}
                        />
                    ))}
                </div>

                <button
                    onClick={addLink}
                    className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-200 hover:border-orange-400 text-gray-400 hover:text-orange-500 rounded-2xl font-bold text-sm transition-all"
                >
                    <PlusOutlined /> Add Nav Link
                </button>

                <button
                    onClick={onSave}
                    className="mt-4 w-full flex items-center justify-center gap-2 py-3 border-2 border-solid bg-orange-500 text-white rounded-2xl font-bold text-sm transition-all hover:bg-orange-600 hover:scale-105 "
                >
                    <PlusOutlined /> Save
                </button>

                {/* Navbar preview */}
                <div className="mt-6 p-4 rounded-2xl bg-gray-800 flex items-center gap-6 overflow-x-auto">
                    <span className="font-bold text-white text-sm whitespace-nowrap" style={{ color: brand.primaryColor }}>
                        {brand.name}
                    </span>
                    <div className="flex gap-4 ml-4">
                        {navLinks.filter(l => l.isActive && l.label).map((l, i) => (
                            <span key={i} className="text-gray-300 text-sm font-medium whitespace-nowrap hover:text-white transition-colors">
                                {l.label}
                            </span>
                        ))}
                    </div>
                </div>

            </div>

            <HeroBanner />

            {/* ── Save Button ── */}
            <div className="flex justify-end">
                <button
                    onClick={handleSave}
                    className={`flex items-center gap-2 px-8 py-3 rounded-2xl font-bold text-white transition-all shadow-lg
                        ${saved ? 'bg-green-500 scale-95' : 'bg-orange-500 hover:bg-orange-600 hover:scale-105'}`}
                >
                    {saved ? <><CheckOutlined /> Saved!</> : 'Save Site Settings'}
                </button>
            </div>
        </div>
    );
};
