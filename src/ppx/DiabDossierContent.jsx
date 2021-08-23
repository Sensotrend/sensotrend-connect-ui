import {DiabDossierHeader} from "./DiabDossierHeader";
import React from 'react';
import {DiabDossierFooter} from "./DiabDossierFooter";


export const DiabDossierContent = (props) => {
    return <div className="dd-body-container">
        <DiabDossierHeader/>
        <div className="dd-main-container">
            <div style={{marginBottom: "auto", marginTop: "auto"}}>
                {props.children}
            </div>
        </div>
        <DiabDossierFooter/>
    </div>
};
