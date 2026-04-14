import { SideBar } from "../components/Essential";
import { Outlet } from "react-router-dom";
import '../styles/essential.css';

export function Home() {
    return (
        <div>
            <SideBar />
            <main class="main-content">
                <Outlet />
            </main>
        </div>
    )
}