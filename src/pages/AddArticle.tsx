import { useState } from "react";
import Navbar from "../components/Navbar";
import type { ChangeEvent } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddArtice() {
    const [formData, setFormData] = useState({
        title: "",
        desc: "",
        author: "",
        category: "",
        pic: "",
        time: "",
        fullText: ""
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const navigate = useNavigate()
    const addArticle = () => {
        axios.post("http://localhost:5000/articles", {
            title: formData.title,
            desc: formData.desc,
            writter: formData.author,
            image: formData.pic,
            category: formData.category,
            readingTime: formData.time,
            text: formData.fullText
        })
        .then(()=>{
            navigate('/')
        })
    };

    return (
        <>
            <Navbar />

            <section className="py-4">
                <div className="flex flex-col justify-center gap-2 w-[60%] mx-auto">
                    <label className="text-lg mt-1 w-fit" htmlFor="title">
                        عنوان مقاله
                    </label>
                    <input
                        className="w-full border border-gray-400 focus:outline-4 focus:outline-[rgba(0,0,255,0.3)] rounded-md py-2 px-3"
                        name="title"
                        type="text"
                        placeholder="عنوان مقاله را وارد کنید"
                        id="title"
                        value={formData.title}
                        onChange={handleChange}
                    />

                    <label className="text-lg mt-1 w-fit" htmlFor="desc">
                        توضیح کوتاه
                    </label>
                    <input
                        className="w-full border border-gray-400 focus:outline-4 focus:outline-[rgba(0,0,255,0.3)] rounded-md py-2 px-3"
                        name="desc"
                        type="text"
                        placeholder="یک توضیح کوتاه در مورد مقاله وارد کنید"
                        id="desc"
                        value={formData.desc}
                        onChange={handleChange}
                    />

                    <label className="text-lg mt-1 w-fit" htmlFor="text">
                        متن مقاله
                    </label>
                    <input
                        className="w-full border border-gray-400 focus:outline-4 focus:outline-[rgba(0,0,255,0.3)] rounded-md py-2 px-3"
                        name="fullText"
                        type="text"
                        placeholder="متن کامل مقاله را وارد کنید"
                        id="fullText"
                        value={formData.fullText}
                        onChange={handleChange}
                    />

                    <label className="text-lg mt-1 w-fit" htmlFor="author">
                        نویسنده مقاله
                    </label>
                    <input
                        className="w-full border border-gray-400 focus:outline-4 focus:outline-[rgba(0,0,255,0.3)] rounded-md py-2 px-3"
                        name="author"
                        type="text"
                        placeholder="نام نویسنده مقاله را وارد کنید"
                        id="author"
                        value={formData.author}
                        onChange={handleChange}
                    />

                    <label className="text-lg mt-1 w-fit" htmlFor="category">
                        موضوع مقاله
                    </label>
                    <input
                        className="w-full border border-gray-400 focus:outline-4 focus:outline-[rgba(0,0,255,0.3)] rounded-md py-2 px-3"
                        name="category"
                        type="text"
                        placeholder="موضوع مقاله را وارد کنید"
                        id="category"
                        value={formData.category}
                        onChange={handleChange}
                    />

                    <label className="text-lg mt-1 w-fit" htmlFor="pic">
                        عکس مقاله
                    </label>
                    <input
                        className="w-full border border-gray-400 focus:outline-4 focus:outline-[rgba(0,0,255,0.3)] rounded-md py-2 px-3"
                        name="pic"
                        type="text"
                        placeholder="آدرس عکس مقاله را وارد کنید"
                        id="pic"
                        value={formData.pic}
                        onChange={handleChange}
                    />

                    <label className="text-lg mt-1 w-fit" htmlFor="time">
                        مدت زمان خواندن
                    </label>
                    <input
                        className="w-full border border-gray-400 focus:outline-4 focus:outline-[rgba(0,0,255,0.3)] rounded-md py-2 px-3"
                        name="time"
                        type="number"
                        id="time"
                        value={formData.time}
                        onChange={handleChange}
                    />

                    <button
                        onClick={addArticle}
                        className="bg-blue-600 text-white py-2 px-4 rounded-md w-fit cursor-pointer hover:bg-blue-700 transition-all duration-200"
                    >
                        ساخت مقاله
                    </button>
                </div>
            </section>
        </>
    );
}
export default AddArtice;
