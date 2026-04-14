import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { MiniLoader } from "../components/MiniComp";
import { useState } from "react";

export function Register () {
    const link = process.env.REACT_APP_LINK;
    const navigate = useNavigate();
    const [loaderVisible, setLoaderVisible] = useState(false);
    const [visiblemdp, setVisiblemdp] = useState(false);
    const [visiblemdp2, setVisiblemdp2] = useState(false);
    const [userRegister, setUserRegister] = useState({
        nom: "",
        prenom: "",
        telephone: "",
        email: "",
        mdp: "",
        confirm_mdp: "",
        nom_utilisateur: "",
        categorie: "",
        adresse: ""
    });
    const [error, setError] = useState("");
    const inscrire = async (event) => {
        event.preventDefault();
        setLoaderVisible(true);
        try {
            // verifier que le username n'as pas d'espace et les mdp ont plus de 8 charactere 
            if(userRegister.nom_utilisateur.includes(" ")) {
                setError("Le nom d'utilisateur ne peut pas contenir d'espace");
                return;
            }
            if(userRegister.mdp.length < 8) {
                setError("Le mot de passe doit contenir au moins 8 caractères");
                return;
            }
            if(userRegister.confirm_mdp.length < 8) {
                setError("Le mot de passe doit contenir au moins 8 caractères");
                return;
            }
            if(userRegister.mdp !== userRegister.confirm_mdp) {
                setError("Les mots de passe ne correspondent pas");
                return;
            }
            await fetch(`${link}/user`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    nom: userRegister.nom,
                    prenom: userRegister.prenom,
                    phone: userRegister.telephone,
                    email: userRegister.email,
                    mdp: userRegister.mdp,
                    mdp2: userRegister.confirm_mdp,
                    username: userRegister.nom_utilisateur,
                    categorie: userRegister.categorie,
                    adresse: userRegister.adresse,
                }),
            }).then((reponse) => reponse.json()).then(async(data) => {
                
                if(data.status === "success") {
                    navigate("/login");
                }else{
                    setError(data.message);
                    if(data.code == 'username_used'){
                        setError("Le nom d'utilisateur est deja utilisé");
                        setUserRegister({...userRegister, nom_utilisateur: ""});
                    }else if(data.code == 'email_used'){
                        setError("L'email est deja utilisé");
                        setUserRegister({...userRegister, email: ""});
                    }else if(data.code == 'phone_used'){
                        setError("Le numero de telephone est deja utilisé");
                        setUserRegister({...userRegister, telephone: ""});
                    }else if(data.code == 'password_mismatch'){
                        setError("Les mots de passe ne correspondent pas");
                        setUserRegister({...userRegister, mdp: "", confirm_mdp: ""});
                    }
                }

                setLoaderVisible(false);
                setVisiblemdp(false);
                setVisiblemdp2(false);
                setTimeout(() => {
                    setError("");
                }, 8000);
            }).catch((error) => {
                console.log(error);
                setError("Une erreur s'est produite");
                setLoaderVisible(false);
                setVisiblemdp(false);
                setVisiblemdp2(false);
                setTimeout(() => {
                    setError("");
                }, 8000);
            })
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div className="container">
            <div className="register-section">
                <div className="login-header">
                    <img src={logo} alt="logo" className="logo" />
                    <h4>HAKI SYSTEM</h4>
                    <p>S'inscrire</p>
                </div>

                <form id="userForm" onSubmit={(event) => inscrire(event)}>
                    <div class="modal-form-grid">
                        <div class="modal-form-group required">
                            <label>Nom</label>
                            <input type="text" placeholder="Ex: Curie" required value={userRegister.nom} onChange={(e) => setUserRegister({...userRegister, nom: e.target.value})}/>
                        </div>
                        
                        <div class="modal-form-group required">
                            <label>Prenom</label>
                            <input type="text" placeholder="Ex: Marie" required value={userRegister.prenom} onChange={(e) => setUserRegister({...userRegister, prenom: e.target.value})}/>
                        </div>
                        
                        <div class="modal-form-group required">
                            <label>Téléphone</label>
                            <input type="tel" placeholder="Ex: 243 812 345 678" required value={userRegister.telephone} onChange={(e) => setUserRegister({...userRegister, telephone: e.target.value})}/>
                        </div>
                        
                        <div class="modal-form-group required">
                            <label>Email</label>
                            <input type="email" placeholder="Ex: marie.curie@example.com" required value={userRegister.email} onChange={(e) => setUserRegister({...userRegister, email: e.target.value})}/>
                        </div>
                        
                        <div class="modal-form-group required">
                            <label>Mot de passe</label>
                             <div class="password-input">
                                <input type={visiblemdp ? "text" : "password"} placeholder="Minimum 8 caractères" required value={userRegister.mdp} onChange={(e) => setUserRegister({...userRegister, mdp: e.target.value})}/>
                                <button type="button" class="password-toggle" onClick={() => setVisiblemdp(!visiblemdp)}>
                                    <i className={visiblemdp ? "fas fa-eye" : "fas fa-eye-slash"}></i>
                                </button>
                            </div>
                        </div>
                        <div class="modal-form-group required">
                            <label>Confirmer mot de passe</label>
                            <div class="password-input">
                                <input type={visiblemdp2 ? "text" : "password"} placeholder="Minimum 8 caractères" required value={userRegister.confirm_mdp} onChange={(e) => setUserRegister({...userRegister, confirm_mdp: e.target.value})}/>
                                <button type="button" class="password-toggle" onClick={() => setVisiblemdp2(!visiblemdp2)}>
                                    <i className={visiblemdp2 ? "fas fa-eye" : "fas fa-eye-slash"}></i>
                                </button>
                            </div>
                        </div>
                        
                        <div class="modal-form-group required">
                            <label>Nom d'utilisateur</label>
                            <input type="text" placeholder="Ex: mariecurie" required value={userRegister.nom_utilisateur} onChange={(e) => setUserRegister({...userRegister, nom_utilisateur: e.target.value})}/>
                        </div>
                        
                        <div class="modal-form-group required">
                            <label>Catégorie</label>
                            <select id="userCategorie" required value={userRegister.categorie} onChange={(e) => setUserRegister({...userRegister, categorie: e.target.value})}>
                                <option value="">Sélectionner...</option>
                                <option value="juriste">Juriste</option>
                                <option value="population">Autres</option>
                            </select>
                        </div>
                        
                        <div class="modal-form-group full-width" id="adresseField">
                            <label>Adresse</label>
                            <textarea rows="3" placeholder="Adresse complète..." value={userRegister.adresse} onChange={(e) => setUserRegister({...userRegister, adresse: e.target.value})}></textarea>
                        </div>
                    </div>
                    {error && <div class="error-message" align="center">
                        <i class="fas fa-exclamation-circle"></i>
                        <span> {error}</span>
                    </div>}
                    <div align="center">
                        <button type="submit" class="btn btn-primary" disabled={loaderVisible}>
                            {loaderVisible && <MiniLoader />} S'inscrire
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}