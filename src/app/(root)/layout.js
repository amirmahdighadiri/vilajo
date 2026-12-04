import Header from "../../components/lsyout/Header/Header";
import Footer from "@/components/lsyout/Footer/Footer";

export default function SiteLayout({ children }) {
    return (
        <>
            <Header />
            <main>{children}</main>
            <Footer />
        </>
    );
}