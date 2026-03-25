import { createClient } from 'https://esm.sh/@supabase/supabase-js'

// 1. Initialisation de Supabase
// Remplace bien avec tes propres identifiants
const supabaseUrl = "https://mpvdimwcjjrdqjyxrcwa.supabase.co"; 
const supabaseKey = "sb_publishable_-RSn1zjdYnQ1NUzodR2BhQ_koLNUBBf"; 
const supabase = createClient(supabaseUrl, supabaseKey);

// 2. Sélection des éléments du DOM (le HTML)
const studentForm = document.getElementById('studentForm');
const successMessage = document.getElementById('successMessage');
const studentNameSpan = document.getElementById('studentName');

// 3. Écouter l'événement "submit" du formulaire
studentForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Empêche la page de se recharger

    // Récupération des valeurs saisies par l'utilisateur
    const prenom = document.getElementById('firstName').value;
    const nom = document.getElementById('lastName').value;
    const matricule = document.getElementById('matricule').value;
    const filiere = document.getElementById('filiere').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        // 4. Envoi des données vers la table Supabase
        // ATTENTION : Vérifie si ta table s'appelle 'ETUDIANT' ou 'ETUDIANTS'
        const { data, error } = await supabase
            .from('ETUDIANTS') 
            .insert([
                { 
                    prenom: prenom, 
                    nom: nom, 
                    matricule: matricule, 
                    filiere: filiere,
                    email: email,
                    mot_de_passe: password // La colonne que tu as ajoutée pour l'essai
                }
            ]);

        // Si Supabase renvoie une erreur (ex: doublon de matricule)
        if (error) throw error;

        // 5. Succès : On cache le formulaire et on affiche le message
        studentForm.classList.add('hidden');
        studentNameSpan.textContent = prenom;
        successMessage.classList.remove('hidden');

        console.log("Inscription réussie !", data);

    } catch (error) {
        // En cas d'erreur, on affiche une alerte
        alert("Erreur lors de l'inscription : " + error.message);
        console.error("Détails de l'erreur :", error);
    }
});