/* Données : page « Actualités ». Le tri par date (AAAA-MM-JJ) est automatique : le plus récent s'affiche en haut.
   Champs : titre (obligatoire), image (chemin dans assets/), date, texte, lien (tous facultatifs). */
const DATA_ACCUEIL = {
  actus: [
    { id: "actu-contenus-4-7", titre: "Contenus de la version 4.7", date: "2026-11-07", image: "assets/CMAJ4.7-1.webp" },
    { id: "actu-astra-offert", titre: "Un nouveau personnage 5★ OFFERT", date: "2026-11-20", image: "assets/CMAJ-astrafree.webp" },
    { id: "actu-contenus-version-4-8", titre: "Contenus de la version 4.8", date: "2026-12-14", image: ["assets/recapinfo4.8-1.webp", "assets/recapinfo4.8-2.webp.webp", "assets/recapinfo4.8-3.webp.webp", "assets/recapinfo4.8-4.webp.webp", "assets/recapinfo4.8-5.webp.jpg"], texte: "Récapitulatif vidéo juste ici :", lien: "https://youtu.be/FYFai_VV9hI" },
    { id: "actu-collab-hsr-ff7-2027", titre: "Collab HSR × FF7 (2027)", date: "2026-12-11", image: "assets/CollabFF74.8.webp" },
    { id: "actu-terra-innominata", titre: "Terra Innominata", date: "2026-12-12", image: "assets/terrainamorta.webp", texte: "Intérieur. Terra Innominata. Nuit. Finalité. Voie du Pionnier. Votre attention s'il vous plaît ! L'Astral Express va bientôt arriver en... Venu de la fin des temps, il file vers l'instant où l'univers se brise. Esclaves, prisonniers, à bord ! Oubliez les paysages d'antan et vos noms de mortels: ils n'ont plus aucun sens. Il vous suffit de vous souvenir, et de suivre...Terminus la Finalité, l'usurpateur de l'avenir et le roi des destinées infinies.", lien: "https://youtu.be/HyZCRRHn7YM?si=9zAdYX6vi45nEra4" },
    { id: "actu-personnages-a-venir-5x", titre: "Personnages A Venir en 5.x", date: "2026-12-13", image: ["assets/aveniravecnous5.x-1.jpg", "assets/aveniravecnous5.x-2.jpg", "assets/aveniravecnous5.x-3.jpg", "assets/aveniravecnous5.x-4.jpg", "assets/aveniravecnous5.x-5.jpg", "assets/aveniravecnous5.x-6.jpg", "assets/aveniravecnous5.x-7.jpg", "assets/aveniravecnous5.x-8.jpg"] },
    { id: "actu-personnages-5-0", titre: "Personnages 5.0", date: "2026-12-16", image: ["assets/persodela5.0dstgj-1.webp", "assets/persodela5.0dstgj-2.webp", "assets/persodela5.0dstgj-3.webp"] }
  ]
};
