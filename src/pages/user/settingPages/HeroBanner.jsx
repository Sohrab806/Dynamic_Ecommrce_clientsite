import { useState, useEffect } from "react";
import { DragOutlined } from "@ant-design/icons";
import axios from "axios";
export default function HeroBanner() {
    const [bannerData, setBannerData] = useState({
        title: "",
        subtitle: "",
        buttonText: "",
        buttonLink: "/"
    })
    const [bannerImage, setBannerImage] = useState(null);
    const [bannerImagePreview, setBannerImagePreview] = useState(null);
    const [data,setData]=useState([])
  

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) { 
            setBannerImage(file);
            setBannerImagePreview(URL.createObjectURL(file));
        }
    }

    const onChange = (e) => {
        setBannerData({ ...bannerData, [e.target.name]: e.target.value })

    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        console.log(bannerData);
        console.log(bannerImage);
        let imge = null;
        if (bannerImage) {
            const formData = new FormData();
            formData.append("image", bannerImage);
            try {
                const imgbbData = await fetch("https://api.imgbb.com/1/upload?key=f9356869104abe017b408d47869a8755", {
                    method: "POST",
                    body: formData
                })
                const data = await imgbbData.json();
                if (data.success) {
                    imge = data.data.url;
                    console.log(imge);
                } else {
                    alert('image upload failed')
                }
            } catch (error) {
                console.log(error);
            }
        }

        const res=await axios.post("http://localhost:3000/setting/heroBanner", imge, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        console.log(res.data);
    }

    const handleSave = async (e) => {
        e.preventDefault();
        const herosectionData = {
            title: bannerData.title,
            subtittle: bannerData.subtitle,
            buttonText: bannerData.buttonText,
            buttonLink: bannerData.buttonLink,
        }
        console.log(herosectionData);

        try {
            const response = await axios.post("http://localhost:3000/api/heroBanner", herosectionData, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });
           
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(()=>{
        if(data.title){
            console.log('there is no banner data')
            console.log('data :',data.title)
        }
    },[data])


    useEffect(()=>{
        const fetchHeroBannerData=async()=>{
            try{
                const response=await axios.get("http://localhost:3000/setting/heroBanner"
            //         ,
            //         {
            //         headers: {
            //             "Content-Type": "application/json",
            //             "Authorization": `Bearer ${localStorage.getItem("token")}`
            //         }
            //    }
            );
                console.log('herroBannerData',  response.data);
                setData(response.data.data);
                setBannerData({
                    title: response.data.data.title || "",
                    subtitle: response.data.data.subtitle || "",
                    buttonText: response.data.data.buttonText || "",
                    buttonLink: response.data.data.buttonLink || "/"
                });
            }catch(error){
                console.log(error);
            }
        }
        fetchHeroBannerData();
    },[])



    return (
        <>
            <div className="space-y-8">
                <section>
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                        <div>
                            <h1 className="text-xl font-bold">Set your Hero Banner </h1>
                            <p className="text-sm text-gray-500 font-medium italic">Upload your hero banner image</p>
                        </div>
                        <section>

                            <div className="mt-6 text-xl font-bold ">
                                <h1>Banner Image</h1>

                            </div>

                            <div className=" flex mt-4 ">
                                <div>
                                    <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden bg-gray-50">
                                        {bannerImagePreview
                                            ? <img src={bannerImagePreview} alt="bannerImage" className="w-full h-full object-contain p-1" />
                                            : <span className="text-2xl text-gray-300">🖼</span>
                                        }
                                    </div>

                                </div>

                                <div className=" flex flex-col
                                justify-center items-center ml-7">
                                    <div className="">
                                        <label htmlFor="heroBanner" className="cursor-pointer px-4 py-2 bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-sm rounded-xl transition-colors">Upload Image</label>
                                        <p className="text-xs text-gray-400 mt-1">PNG, SVG or JPG recommended</p>
                                        <input type="file" id="heroBanner" className="hidden"
                                            onChange={handleImageChange}
                                        />

                                    </div>

                                    <div className="">
                                        <button className="mt-8 px-4 py-2 bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-sm rounded-xl transition-colors" onClick={handleUpdate}>upload</button>
                                    </div>
                                </div>


                            </div>

                            <div className="mt-6  flex flex-col">
                                <label htmlFor="bannerText" className="text font-bold text-gray-600 mb-3">Heading Text:</label>
                                <input type="text" id="title" name="title"
                                    onChange={onChange}
                                    value={bannerData.title}
                                    placeholder="Welcome to Our Store" className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-400 outline-none text-sm text-gray-600 transition-all" />
                                <label htmlFor="bannerText" className="text font-bold text-gray-600 mb-3">Secondary Text:</label>
                                <input type="text" id="subtitle" name="subtitle"
                                    onChange={onChange}
                                    value={bannerData.subtitle}
                                    placeholder="Discover the best products at unbeatable prices." className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-400 outline-none text-sm text-gray-600 transition-all" />
                                {/* button text and link */}
                                <label htmlFor="buttonText" className="text font-bold text-gray-600 mb-3">Button Text:</label>
                                <div className="bg-gray-100 p-3 rounded-xl mb-6">
                                    <div className="flex ">
                                        <div className="text-gray-300 cursor-grab p-2">
                                            <DragOutlined />
                                        </div>
                                        <input type="text" id="buttonText" name="buttonText" placeholder="shop now"
                                            onChange={onChange}
                                            value={bannerData.buttonText}
                                            className="mr-3 w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-400 outline-none text-sm text-gray-600 transition-all" />

                                        <input type="text" id="buttonLink" name="buttonLink" placeholder="Button Link"
                                            onChange={onChange}
                                            value={bannerData.buttonLink}
                                            className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-orange-400 outline-none text-sm text-gray-600 transition-all" />
                                    </div>
                                </div>

                                    
                                    {data?.title ? <button onClick={handleSave} className="px-4 py-2 bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-sm rounded-xl transition-colors">Update</button> :  <button onClick={handleSave} className="px-4 py-2 bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-sm rounded-xl transition-colors">Save</button>}
                            </div>
                        </section>


                    </div>

                </section>
            </div>
        </>
    )
}