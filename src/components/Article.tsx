import { useEffect, useState } from "react";
import axios from "axios";
import type { ArticleType } from "../utilities/types/articles";
import { ArrowLeft, Clock } from "@boxicons/react";
import { Link } from "react-router-dom";
function Article() {
    const [articles, setArticles] = useState<ArticleType[]>([]);
    useEffect(() => {
        axios
            .get("http://localhost:5000/articles")
            .then((res) => setArticles(res.data));
    }, []);

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {articles.map((article) => (
                    <div key={article.id} className=" flex flex-col gap-4 shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:scale-[1.1] transition-all duration-200 rounded-lg">
                        <img className="w-full rounded-t-lg" src={article.image} alt="article image" />
                        <div className="px-4 flex flex-col gap-2">
                            <h2 className="text-xl">{article.title}</h2>
                            <p className="text-justify text-gray-700">{article.desc}</p>
                            <Link to={`/article/${article.id}`} className="flex hover:text-pink-600 w-fit">
                                ادامه مقاله <ArrowLeft />
                            </Link>
                        </div>
                        <div className="border-t border-gray-300 w-full flex justify-between items-center p-4 text-gray-700">
                            <p>نویسنده: {article.writter}</p>
                            <p className="flex">
                                <Clock /> {article.readingTime} دقیقه
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
export default Article;
