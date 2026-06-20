import axios from "axios";
import Navbar from "../components/Navbar";
import { useEffect, type ChangeEvent, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { ArticleType } from "../utilities/types/articles";
import Swal from "sweetalert2";

function EditArticle() {
    const { id } = useParams();
    const [oldArticle, setOldArticle] = useState<ArticleType | null>(null);
    const [newArticle, setNewArticle] = useState({
        title: "",
        desc: "",
        author: "",
        category: "",
        pic: "",
        time: 0,
        fullText: "",
    });
    useEffect(() => {
        axios.get(`http://localhost:5000/articles/${id}`).then((response) => {
            setOldArticle(response.data);

            setNewArticle({
                title: response.data?.title ?? "",
                desc: response.data?.desc ?? "",
                author: response.data?.writter ?? "",
                category: response.data?.category ?? "",
                pic: response.data?.image ?? "",
                time: response.data?.readingTime ?? 0,
                fullText: response.data?.text ?? "",
            });
        });
    }, [id]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNewArticle((prev) => ({ ...prev, [name]: value }));
    };

    const navigate = useNavigate();
    const editArticle = async () => {
        const changes: Partial<ArticleType> = {};

        if (newArticle.title !== oldArticle?.title)
            changes.title = newArticle.title;
        if (newArticle.desc !== oldArticle?.desc)
            changes.desc = newArticle.desc;
        if (newArticle.author !== oldArticle?.writter)
            changes.writter = newArticle.author;
        if (newArticle.category !== oldArticle?.category)
            changes.category = newArticle.category;
        if (newArticle.pic !== oldArticle?.image)
            changes.image = newArticle.pic;
        if (newArticle.time !== oldArticle?.readingTime)
            changes.readingTime = newArticle.time;
        if (newArticle.fullText !== oldArticle?.text)
            changes.text = newArticle.fullText;

        
        await Swal.fire({
            position: "center",
            icon: "success",
            title: "مقاله با موفقیت ویرایش شد.",
            showConfirmButton: false,
            timer: 1500,
        });
        
        await axios.patch(`http://localhost:5000/articles/${id}`, changes)
        .then(()=>navigate(`/article/${id}`))
        
    };

    return (
        <>
            <Navbar></Navbar>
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
                        value={newArticle.title}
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
                        value={newArticle.desc}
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
                        value={newArticle.fullText}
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
                        value={newArticle.author}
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
                        value={newArticle.category}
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
                        value={newArticle.pic}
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
                        value={newArticle.time}
                        onChange={handleChange}
                    />

                    <button
                        onClick={editArticle}
                        className="bg-blue-600 text-white py-2 px-4 rounded-md w-fit cursor-pointer hover:bg-blue-700 transition-all duration-200"
                    >
                        ویرایش مقاله
                    </button>
                </div>
            </section>
        </>
    );
}
export default EditArticle;
