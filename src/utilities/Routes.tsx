import About from "../pages/About";
import AddArtice from "../pages/AddArticle";
import ArticlePage from "../pages/ArticlePage";
import EditArticle from "../pages/EditArticle";
import Home from "../pages/Home";

const routes = [
    { path: "/", element: <Home /> },
    { path: "/AddArticle", element: <AddArtice /> },
    { path: "/about", element: <About /> },
    { path: "/article/:id", element: <ArticlePage /> },
    { path: "/editArticle/:id", element: <EditArticle /> },
];
export default routes;
