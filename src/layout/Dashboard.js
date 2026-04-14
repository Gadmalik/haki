import { useEffect, useState } from "react";
import { Header } from "../components/Essential";

export function Dashboard() {
    const link = process.env.REACT_APP_LINK;
    const [incident, setIncident] = useState([]);
    const [dossier, setDossier] = useState([]);
    const [utilisateur, setUtilisateur] = useState([]);
    const loadIncident = async () => {
        // await fetch(`${link}/getincident`,{
        //     method:"get"
        // }).then((response) => response.json()).then((response) => {
        //     console.log(response);
        // })
        // await fetch(`${link}/getdossier`,{
        //     method:"get"
        // }).then((response) => response.json()).then((response) => {
        //     console.log(response);
        // })
        // await fetch(`${link}/getutilisateur`,{
        //     method:"get"
        // }).then((response) => response.json()).then((response) => {
        //     console.log(response);
        // })
    }
    useEffect(() => {
        loadIncident();
    },[])
    return (
        <>
        <Header title="Tableau de Bord" />
        <div class="dashboard-container" id="dashboard-content">
            <section class="kpi-grid">
                <div class="card">
                    <div class="kpi-header">
                        <div>
                            <div class="kpi-value">1,245</div>
                            <div class="kpi-label">Total Signalements</div>
                        </div>
                        <div class="kpi-icon icon-primary">
                            <i class="fa-solid fa-bullhorn"></i>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="kpi-header">
                        <div>
                            <div class="kpi-value">45</div>
                            <div class="kpi-label">Dossiers en cours</div>
                        </div>
                        <div class="kpi-icon icon-warning">
                            <i class="fa-solid fa-clock"></i>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="kpi-header">
                        <div>
                            <div class="kpi-value">892</div>
                            <div class="kpi-label">Affaires Résolues</div>
                        </div>
                        <div class="kpi-icon icon-success">
                            <i class="fa-solid fa-check-circle"></i>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="kpi-header">
                        <div>
                            <div class="kpi-value">12</div>
                            <div class="kpi-label">Alertes Critiques</div>
                        </div>
                        <div class="kpi-icon icon-danger">
                            <i class="fa-solid fa-triangle-exclamation"></i>
                        </div>
                    </div>
                </div>
            </section>

            <section class="content-grid">
                <div class="chart-container">
                    <h3>Statistiques des Incidents</h3>
                    {/* <canvas id="incidentChart" style={{maxHeight: "180px"}}></canvas> */}
                </div>
                <div class="recent-activity">
                    <h3>Derniers Juristes</h3>
                    <ul class="activity-list">
                        <li class="activity-item">
                            <div class="avatar" style={{ color: "white", display: "flex", alignItems: "center", justifyContent: "center"}}>M</div>
                            <div>
                                <strong>Me. Claudine</strong><br />
                                <small class="text-muted">Droit familial</small>
                            </div>
                        </li>
                        <li class="activity-item">
                            <div class="avatar" style={{color: "white", display: "flex", alignItems: "center", justifyContent: "center"}}>J</div>
                            <div>
                                <strong>Me. Tabarrow</strong><br />                                
                                <small class="text-muted">Droit pénal</small>
                            </div>
                        </li>
                        <li class="activity-item">
                            <div class="avatar" style={{color: "white", display: "flex", alignItems: "center", justifyContent: "center"}}>S</div>
                            <div>
                                <strong>Me. Gad</strong><br />
                                <small class="text-muted">Droit civil</small>
                            </div>
                        </li>
                    </ul>
                </div>
            </section>

            <h3 class="section-title">Composants : Dossiers & Articles</h3>
            <div class="cards-container">
                <div class="signalement-card">
                    <div class="sig-header">
                        <strong>#DOS-2025-001</strong>
                        <span class="badge bg-danger">Inquiétude : Élevée</span>
                    </div>
                    <div class="sig-body">
                        <h4 class="sig-title">Violences Conjugales</h4>
                        <div class="sig-info"><i class="fa-solid fa-location-dot"></i> Quartier Himbi, Goma</div>
                        <div class="sig-info"><i class="fa-regular fa-calendar"></i> 06 Fév 2026</div>
                        <p class="sig-desc">Victime signale des menaces répétées...</p>
                    </div>
                    <div class="sig-footer">
                        <small>Status: <span class="text-warning">En attente</span></small>
                        <button class="btn-action">Voir</button>
                    </div>
                </div>

                <div class="article-card">
                    <div class="article-img">
                        <i class="fa-solid fa-image fa-2x"></i>
                    </div>
                    <div class="article-content">
                        <div class="article-title">Comment porter plainte ?</div>
                        <p class="article-desc">Guide pratique pour les victimes...</p>
                        <div class="article-meta">
                            <span><i class="fa-solid fa-eye"></i> 1,203 vues</span>
                            <span><i class="fa-solid fa-paperclip"></i> PDF</span>
                        </div>
                    </div>
                </div>

                <div class="signalement-card">
                    <div class="sig-header">
                        <strong>#DOS-2025-042</strong>
                        <span class="badge bg-warning">Inquiétude : Moyenne</span>
                    </div>
                    <div class="sig-body">
                        <h4 class="sig-title">Conflit Foncier</h4>
                        <div class="sig-info"><i class="fa-solid fa-location-dot"></i> Masisi, Centre</div>
                        <div class="sig-info"><i class="fa-regular fa-calendar"></i> 05 Fév 2026</div>
                    </div>
                    <div class="sig-footer">
                        <small>Status: <span class="text-success">Attribué</span></small>
                        <button class="btn-action">Suivre</button>
                    </div>
                </div>

                <div class="article-card">
                    <div class="article-img" style={{background:"#e8eaf6"}}>
                        <i class="fa-solid fa-file-pdf fa-2x" ></i>
                    </div>
                    <div class="article-content">
                        <div class="article-title">Droits des femmes</div>
                        <p class="article-desc">Comprendre vos droits juridiques...</p>
                        <div class="article-meta">
                            <span><i class="fa-solid fa-eye"></i> 845 vues</span>
                            <span><i class="fa-solid fa-paperclip"></i> PDF</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        </>
    )
}