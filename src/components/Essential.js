import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { FormArticle, FormEditProfile, FormSignaler, FormTypeIncident, FormUser } from "./Forms";
export function SideBar() {
    const [activeMenu, setActiveMenu] = useState("dashboard");
    const navigate = useNavigate();
    return (
        
    <nav class="sidebar">
        <div class="brand">
            <img src={logo} alt="logo" className="logo" />
            <span>HAKI SYSTEM</span>
        </div>
        <ul class="menu">
            <li class="menu-item">
                <a className={activeMenu === "dashboard" ? "active" : ""} data-page="dashboard" onClick={() => {setActiveMenu("dashboard"); navigate("/home/dashboard") }}>
                    <i class="fa-solid fa-chart-pie"></i>
                    <span>Dashboard</span>
                </a>
            </li>
            <li class="menu-item">
                <a className={activeMenu === "dossiers" ? "active" : ""} onClick={() => {setActiveMenu("dossiers"); navigate("/home/dossiers") }}>
                    <i class="fa-solid fa-folder-open"></i>
                    <span>Dossiers</span>
                </a>
            </li>
            <li class="menu-item">
                <a className={activeMenu === "utilisateurs" ? "active" : ""} onClick={() => {setActiveMenu("utilisateurs"); navigate("/home/utilisateurs") }}>
                    <i class="fa-solid fa-users"></i>
                    <span>Utilisateurs</span>
                </a>
            </li>
            <li class="menu-item">
                <a className={activeMenu === "articles" ? "active" : ""} onClick={() => {setActiveMenu("articles"); navigate("/home/articles") }}>
                    <i class="fa-solid fa-newspaper"></i>
                    <span>Articles (Éduc)</span>
                </a>
            </li>
            <li class="menu-item">
                <a className={activeMenu === "parametres" ? "active" : ""} onClick={() => {setActiveMenu("parametres"); navigate("/home/parametres") }}>
                    <i class="fa-solid fa-gear"></i>
                    <span>Paramètres</span>
                </a>
            </li>
        </ul>
    </nav>

    )
}
export function Header({title, searchFunction}) {
    const [userMenu, setUserMenu] = useState("hidden");
    const navigate = useNavigate();
    const handleLogout = async () => {
        await localStorage.removeItem("userinfo");
        navigate("/");
    }
    // quand on clique n'importe où sauf sur le bouton declancheur (user-profile), le menu se ferme
    useEffect(() => {
        document.addEventListener("click", (e) => {
            if(e.target.closest(".user-profile") === null) {
                setUserMenu("hidden");
            }
        });
    }, []);
    const user = JSON.parse(localStorage.getItem("userinfo"));
    return (
        <header class="header">
            <h2 id="page-title">{title}</h2>
            <div class="search-box">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="text" placeholder="Rechercher un dossier..." onChange={(e) => searchFunction(e.target.value)} />
            </div>
            <div class="user-profile" onClick={() => setUserMenu(userMenu === "hidden" ? "visible" : "hidden")}>
                <i class="fa-regular fa-bell fa-lg"></i>
                <div class="user-img">{user.noms.charAt(0)}</div>
            </div>
            {/* menu cacher avec identité de l'utilisateur */}
            <div class={`user-menu ${userMenu}`}>
                <div class="user-info">
                    <div class="user-img">{user.noms.charAt(0)}</div>
                    <div class="user-name"><b>{user.noms}</b><br/>@{user.username}</div>
                </div>
                <ul class="user-menu-list">
                    <li class="user-menu-item">
                        <a onClick={() => navigate(`/home/profile/${user.username}`)}>
                            <i class="fa-solid fa-user"></i>
                            <span>Profile</span>
                        </a>
                    </li>
                    <li class="user-menu-item">
                        <a>
                            <i class="fa-solid fa-gear"></i>
                            <span>Paramètres</span>
                        </a>
                    </li>
                    <li class="user-menu-item">
                        <a onClick={handleLogout}>
                            <i class="fa-solid fa-right-from-bracket"></i>
                            <span>Déconnexion</span>
                        </a>
                    </li>
                </ul>
            </div>
        </header>
    )
}

export function Modal({visible, setVisible, data, title, hideModal}){
    const [form, setForm] = useState();
    const [dataSend, setDataSend] = useState();
    const closeModal = () =>setVisible(false);

    useEffect(() => {
        if(data?.form == "formuser"){
            setForm(<FormUser data={dataSend} hideModal={closeModal} />);
        }else if(data?.form == "formSignaler"){
            setForm(<FormSignaler data={dataSend} hideModal={closeModal} />);
        }else if(data?.form == "formTypeIncident"){
            setForm(<FormTypeIncident data={dataSend} hideModal={closeModal} />);
        }else if(data?.form == "formArticle"){
            setForm(<FormArticle data={dataSend} hideModal={closeModal} />);
        }else if(data?.form == "formEditProfile"){
            setForm(<FormEditProfile data={dataSend} hideModal={closeModal} />);
        }else{

        }
    },[visible, data, dataSend]);
    useEffect(() => {
        
        setDataSend(data);
    }, [data]);
    return (
        <div class={`modal ${visible ?'': 'hidden'}`} onClick={() => setVisible(false)}>
            <div class="modal-content" onClick={(e) => e.stopPropagation()}>
                <div class="modal-header">
                    <h3>{title}</h3>
                    <button class="modal-close" onClick={() => setVisible(false)}><i className="fas fa-close"></i></button>
                </div>
                <div class="modal-body">
                    {form}
                </div>
            </div>
        </div>
    )
}
export function NavBar({action}) {
    const navigate = useNavigate();
    const [visibleMenu, setVisibleMenu] = useState(false);
    const [activeMenu, setActiveMenu] = useState("accueil");
    return (
    <nav class="navbar">
        <div class="nav-container">
            <div class="logo-navbar">
                <img src={logo} alt="" />
                <span>Haki System</span>
            </div>
            <div class="nav-links-container">
                <div class={`nav-links ${visibleMenu ? 'show': ''}`} id="navLinks">
                    <a class={activeMenu === "accueil" ? "active" : ""} onClick={() => {setActiveMenu("accueil"); navigate("/")}}>Accueil</a>
                    <a class={activeMenu === "articles" ? "active" : ""} onClick={() => {setActiveMenu("articles"); navigate("/articles")}}>Articles</a>
                    <a class={activeMenu === "contact" ? "active" : ""} onClick={() => {setActiveMenu("contact"); navigate("/contact")}}>Contact</a>
                </div>
                <div class="nav-buttons">
                    <a onClick={() => navigate("/login")} class="btn"><i class="fas fa-user-circle"></i> <span class="screened">Connexion</span></a>
                    <button onClick={action} class="btn-report" id="openReportBtn">
                        <i class="fas fa-shield-alt"></i> <span class="screened">Signaler</span>
                    </button>
                </div>
                <button class="mobile-menu" id="mobileMenuBtn" onClick={() => setVisibleMenu(!visibleMenu)}>
                    <i class={`fas ${visibleMenu ? 'fa-times' : 'fa-bars'}`}></i>
                </button>
            </div>
        </div>
    </nav>
    )
} 