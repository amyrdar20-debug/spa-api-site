import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import type { ArticleType } from "../utilities/types/articles";
import { Categories, Clock, Edit, PencilSquare, Trash } from "@boxicons/react";

function ArticlePage() {
    const { id } = useParams();
    const [article, setArticle] = useState<ArticleType | null>(null);
    useEffect(() => {
        axios.get(`http://localhost:5000/articles/${id}`).then((response) => {
            setArticle(response.data);
        });
    }, [id]);

    const navigate = useNavigate();
    const delArticle = () => {
        axios.delete(`http://localhost:5000/articles/${id}`).then(() => {
            navigate("/");
        });
    };
    return (
        <>
            <Navbar></Navbar>

            <section className="flex flex-col xl:flex-row justify-between gap-10 xl:gap-0 xl:px-20 py-12">
                <div className="h-fit border border-gray-300 rounded-[10px] shadow-md xl:w-[30%] flex flex-col lg:flex-row xl:flex-col items-center gap-6 xl:gap-0 lg:px-4 py-6 lg:justify-between">
                    <img
                        className="rounded-2xl w-[90%] lg:w-[50%] xl:w-[90%] xl:relative xl:-top-14"
                        src={article?.image}
                        alt="article image"
                    />
                    <div className="flex flex-col items-center xl:w-full gap-6 px-4">
                        <h2 className="text-2xl">{article?.title}</h2>
                        <div className="flex flex-col items-center gap-2 xl:items-start w-full my-4">
                            <p className="flex gap-2 items-center ">
                                <Edit /> نویسنده: {article?.writter}
                            </p>
                            <p className="flex gap-2 items-center">
                                <Clock /> مدت زمان مطالعه:{" "}
                                {article?.readingTime}
                                دقیقه
                            </p>
                            <p className="flex gap-2 items-center">
                                <Categories /> دسته بندی: {article?.category}
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={delArticle}
                                className="flex gap-1 items-center border text-red-600 rounded-md px-3 py-2 cursor-pointer hover:text-red-400"
                            >
                                <Trash /> حذف پست
                            </button>
                            <Link to={`/editArticle/${id}`}>
                                <button className="flex gap-1 items-center border text-blue-700 rounded-md px-3 py-2 cursor-pointer hover:text-blue-500">
                                    <PencilSquare /> ویرایش پست
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="xl:w-[65%] text-justify px-10 xl:px-0">
                    <p>{article?.text}</p>
                </div>
            </section>
        </>
    );
}
export default ArticlePage;
