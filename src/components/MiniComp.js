export function MiniLoader() {
    return <i className="fas fa-spinner fa-pulse fa-fw"></i>
}

export function Loader(){
    return (
        <div className="loader">
            <div className="loader-content">
                <i className="fas fa-spinner fa-pulse fa-fw loader-text"></i>
                <div className="loader-text">Chargement...</div>
            </div>
        </div>
    )
}

export function HeaderButton({onclick}){
    return <div align="right" className="m-10">
        <button className="btn btn-primary" onClick={onclick}><i className="fas fa-plus"></i> Ajouter</button>
    </div>;
}

export function Button({onclick, icon, category, text}){
    return <button className={`btn btn-${category}`} onClick={onclick}><i className={`fas fa-${icon}`}></i>{text}</button>
}

export function InputForm({value, onchange, placeholder, type, label, id, require=true}){
    return <div class="modal-form-group required">
        <label htmlFor={id}>{label}</label>
        <input type={type} id={id} placeholder={placeholder} value={value} onChange={(event) => onchange(event.target.value)} required={require} />
    </div>
}