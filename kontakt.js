/* Telefonnummer und E-Mail-Adresse werden erst beim Antippen zusammengesetzt.
   So stehen sie nicht als Text im Code und Spam-Programme finden sie nicht.

   HIER DIE ECHTEN ANGABEN EINTRAGEN (in Teilen, wie unten):
   - Telefon: Vorwahl und Nummer getrennt, z. B. ['040', '1234567']
   - E-Mail:  Name und Anbieter getrennt, z. B. ['valentin', 'beispiel.de'] */
var TELEFON = ['01575', '8903538'];
var EMAIL = ['Valentin.blankenese', 'gmail.com'];

(function () {
  function zeige(knopf, href, text) {
    var link = document.createElement('a');
    link.href = href;
    link.className = knopf.className + ' revealed';
    link.textContent = text;
    knopf.replaceWith(link);
    link.focus();
  }

  // Knöpfe "Jetzt anfragen": öffnen direkt eine E-Mail an mich.
  // Die Adresse wird erst beim Antippen eingesetzt.
  document.querySelectorAll('[data-direkt]').forEach(function (link) {
    link.addEventListener('click', function () {
      link.href = 'mai' + 'lto:' + EMAIL[0] + '@' + EMAIL[1] + '?subject=' + encodeURIComponent('Anfrage über die Homepage');
    });
  });

  document.querySelectorAll('[data-reveal]').forEach(function (knopf) {
    knopf.addEventListener('click', function () {
      if (knopf.dataset.reveal === 'tel') {
        var nummer = TELEFON.join(' ');
        var waehlen = '+49' + TELEFON.join('').replace(/^0/, '');
        zeige(knopf, 'tel:' + waehlen, nummer);
      } else {
        var adresse = EMAIL[0] + '@' + EMAIL[1];
        zeige(knopf, 'mai' + 'lto:' + adresse, adresse);
      }
    });
  });
})();
