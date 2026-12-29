const lecteurs = document.querySelectorAll('audio, video');

lecteurs.forEach((lecteurActif) => {
  lecteurActif.addEventListener('play', () => {
    lecteurs.forEach((autreLecteur) => {
      // Si ce n'est pas le lecteur qui vient de démarrer, on le met en pause
      if (autreLecteur !== lecteurActif) {
        autreLecteur.pause();
      }
    });
  });
});
