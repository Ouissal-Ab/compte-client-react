import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

const compteVide = { solde: '', dateCreation: '', type: 'COURANT' };

function CompteForm({ onCompteAjoute }) {
    const [compte, setCompte] = useState(compteVide);

    // Met à jour le champ modifié
    const handleChange = (e) => {
        setCompte({ ...compte, [e.target.name]: e.target.value });
    };

    // Envoie le compte à l'API
    const handleSubmit = (e) => {
        e.preventDefault(); // Empêche le rechargement de la page
        axios.post(`${API_BASE_URL}/comptes`, compte)
            .then(() => {
                alert('Compte ajouté');
                setCompte(compteVide); // Vide le formulaire
                onCompteAjoute();      // Demande le rechargement de la liste
            })
            .catch(error => {
                console.error(error);
                alert("Erreur lors de l'ajout du compte");
            });
    };

    return (
        <div className="container mt-4">
            <h2>Ajouter un Compte</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Solde</label>
                    <input type="number" name="solde" className="form-control"
                           value={compte.solde} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label>Date de Création</label>
                    <input type="date" name="dateCreation" className="form-control"
                           value={compte.dateCreation} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label>Type</label>
                    <select name="type" className="form-select"
                            value={compte.type} onChange={handleChange}>
                        <option value="COURANT">Courant</option>
                        <option value="EPARGNE">Épargne</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-primary">Ajouter</button>
            </form>
        </div>
    );
}

export default CompteForm;