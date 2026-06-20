
import Article from "../components/Article";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function Home() {
    return (
        <>
            <Navbar />

            <section className="py-10 px-20">
                <h1 className="text-2xl xl:text-4xl mb-10 ">لیست مقالات</h1>
                <Article></Article>
            </section>


            <Footer></Footer>
        </>
    );
}
export default Home;
