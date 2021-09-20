import React from 'react';
import logo from './diabetes_dossier_logo_quer_rgb.svg';

export const DiabDossierHeader = () => {

    return <div className="dd-header__container">
        <div className="dd-header_logoarea">
            <a href="http://www.diabetes-dossier.ch/" rel="noreferrer" target="_blank" className="dd-header__logo">
                <img src={logo} alt="Diabetes Dossier Logo"/>
            </a>
        </div>
        <div className="dd-header__menubar">
            <div className="dd-header__menubar-item">
                <a href="http://www.diabetes-dossier.ch/" target="_blank" rel="noreferrer" className="dd-header__menubar-item-content" style={{width: "110px"}}>
                    Zur Startseite
                </a>
                <div className="dd-header__menubar-item-highlighter" style={{width: "110px"}}>

                </div>
            </div>
        </div>
        <div className="dd-header__spacer">
        </div>
    </div>
};
