const prompt = require("prompt-sync")();

let tab = [];

function ajouter() {
  let continuer = true;
  while (continuer) {
    const id = parseInt(prompt("Entrez l'ID de la tâche :"));
    const titre = prompt("Entrez le titre de la tâche : ");
    const description = prompt("Entrez la description de la tâche : ");
    const tache = {
      id: id,
      titre: titre,
      description: description,
      isDone: false
    };
    tab.push(tache);
    console.log("Tâche ajoutée avec succès !");

    let choix;
    do {
      choix = prompt("Ajouter une autre tâche ? Tapez 'oui' ou 'non' : ").toLowerCase();
      if (choix === 'oui') {
        continuer = true;
      } else if (choix === 'non') {
        continuer = false;
      } else {
        console.log("Veuillez entrer 'oui' ou 'non'.");
      }
    } while (choix !== 'oui' && choix !== 'non');
  }
}

function afficher() {
  if (tab.length === 0) {
    console.log("Aucune tâche à afficher.");
    return;
  }
  for (let i = 0; i < tab.length; i++) {
    console.log("\nTo-Do List", i + 1, ":");
    console.log("id:", tab[i].id);
    console.log("titre:", tab[i].titre);
    console.log("description:", tab[i].description);
  }
}

function rechercher() {
  let titre_rechercher = prompt("Rechercher une tâche par titre : ");
  let trouve = false;
  for (let i = 0; i < tab.length; i++) {
    if (tab[i].titre === titre_rechercher) {
      console.log("Tâche(s) trouvée(s) :");
      console.log("id:", tab[i].id);
      console.log("titre:", tab[i].titre);
      console.log("description:", tab[i].description);
      trouve = true;
    }
  }
  if (!trouve) {
    console.log("Aucune tâche avec ce titre trouvée.");
  }
}

function modifier() {
  let id_tache = parseInt(prompt("Entrez l'identifiant de la tâche à modifier : "));
  let tacheTrouvee = false;
  for (let i = 0; i < tab.length; i++) {
    if (tab[i].id === id_tache) {
      tab[i].titre = prompt("Entrez le nouveau titre de la tâche : ");
      tab[i].description = prompt("Entrez la nouvelle description de la tâche : ");
      tacheTrouvee = true;
      console.log("Tâche modifiée avec succès.");
      break;
    }
  }
  if (!tacheTrouvee) {
    console.log("Aucune tâche trouvée avec cet identifiant.");
  }
}

function supprimer() {
  let id_tache = parseInt(prompt("Entrez l'identifiant de la tâche à supprimer : "));
  let indexASupprimer = -1;
  for (let i = 0; i < tab.length; i++) {
    if (tab[i].id === id_tache) {
      indexASupprimer = i;
      break;
    }
  }
  if (indexASupprimer !== -1) {
    tab.splice(indexASupprimer, 1);
    console.log("Tâche supprimée avec succès.");
  } else {
    console.log("Aucune tâche trouvée avec cet identifiant.");
  }
}


function marquerStatut() {
  const id_tache = parseInt(prompt("Entrez l'identifiant de la tâche dont vous voulez changer le statut : "));
  let t = null;

  for (let i = 0; i < tab.length; i++) {
    if (tab[i].id === id_tache) {
      t = tab[i];
      break;
    }
  }

  if (!t) {
    console.log("Aucune tâche trouvée avec cet ID.");
    return;
  }

  const choix = prompt("Tapez 'terminee' pour marquer comme terminée, ou 'attente' pour la remettre en attente : ").toLowerCase();
  if (choix === "terminee") {
    t.isDone = true;
    console.log("Tâche marquée comme terminée.");
  } else if (choix === "attente") {
    t.isDone = false;
    console.log("Tâche remise en attente.");
  } else {
    console.log("Choix invalide. Veuillez réessayer.");
  }
}

function afficherParStatut() {
  if (tab.length === 0) {
    console.log("Aucune tâche à afficher.");
    return;
  }

  const statut = prompt("Afficher les tâches : 'terminees' ou 'en attente' : ").toLowerCase();
  let trouve = false;

  for (let i = 0; i < tab.length; i++) {
    if (statut === "terminees" && tab[i].isDone) {
      console.log("\nTâche terminée", i + 1, ":");
      console.log("id:", tab[i].id);
      console.log("titre:", tab[i].titre);
      console.log("description:", tab[i].description);
      trouve = true;
    } else if (statut === "attente" && !tab[i].isDone) {
      console.log("\nTâche en attente", i + 1, ":");
      console.log("id:", tab[i].id);
      console.log("titre:", tab[i].titre);
      console.log("description:", tab[i].description);
      trouve = true;
    }
  }

  if (!trouve) {
    console.log("Aucune tâche trouvée avec ce statut.");
  }
}


function menu() {
  console.log("\n=== To‑Do List ===");
  console.log("1. Afficher les tâches");
  console.log("2. Ajouter une tâche");
  console.log("3. Rechercher une tâche");
  console.log("4. Modifier une tâche");
  console.log("5. Supprimer une tâche");
  console.log("6. Marquer une tâche comme terminée / en attente");
  console.log("7. Afficher tâches terminées / en attente");
  console.log("0. Quitter");
}

function main() {
  let continuer = true;
  while (continuer) {
    menu();
    const choix = prompt("Choisissez une option : ");
    switch (choix) {
      case "1":
        afficher();
        break;
      case "2":
        ajouter();
        break;
      case "3":
        rechercher();
        break;
      case "4":
        modifier();
        break;
      case "5":
        supprimer();
        break;
      case "6":
        marquerStatut();
        break;
      case "7":
        afficherParStatut();
        break;
      case "0":
        continuer = false;
        console.log("Au revoir !");
        break;
      default:
        console.log("Choix invalide. Veuillez réessayer.");
    }
  }
}

main();
