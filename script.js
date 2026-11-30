function verifierConnexion(event) {
            event.preventDefault(); 

            let email = document.getElementById("email").value;
            let mdp = document.getElementById("motdepasse").value;

            if (mdp.length < 6) {
                document.getElementById("message").innerText = "Le mot de passe est trop court !";
            } else {
                document.getElementById("message").innerText = "Connexion réussie avec le compte " + email + " !";
            }
        }