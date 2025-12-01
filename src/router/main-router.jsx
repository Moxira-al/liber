import { AboutUs } from "../Pages/AboutUs";
import { AudioBook } from "../Pages/AudioBook";
import { Contact } from "../Pages/Contact";
import { ElecttronBook } from "../Pages/ElectronBook";
import { Home } from "../Pages/Home";
import { NotFound } from "../Pages/NotFound";
import { PrintedBooks } from "../Pages/PrintedBooks";



export const main_pages = [
    {
        component: <Home />
    },
    {
        component: <AudioBook />,
        path: "/audiobook"
    },
    {
        component: <ElecttronBook />,
        path: "/electronbook"
    },
    {
        component: <PrintedBooks />,
        path: "/printedbooks"
    },
    {
        component: <Contact />,
        path: "/contact"
    },
    {
        component: <AboutUs />,
        path: "/aboutus"
    },
    {
        component: <NotFound />,
        path: "*"
    },
];
