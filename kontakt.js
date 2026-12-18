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

  // Anfrage-Zettel: setzt aus den Angaben eine E-Mail zusammen und öffnet sie.
  var zettel = document.getElementById('anfrage');
  if (zettel) {
    zettel.addEventListener('submit', function (e) {
      e.preventDefault();
      var hilfe = Array.prototype.map.call(zettel.querySelectorAll('input[name="hilfe"]:checked'), function (k) { return k.value; });
      var text =
        'Hallo Valentin,\n\n' +
        'ich brauche Hilfe bei: ' + (hilfe.length ? hilfe.join(', ') : '(bitte ergänzen)') + '\n\n' +
        (zettel.nachricht.value.trim() ? zettel.nachricht.value.trim() + '\n\n' : '') +
        'Name: ' + zettel.name.value.trim() + '\n' +
        'So erreichen Sie mich: ' + zettel.erreichbar.value.trim() + '\n';
      window.location.href = 'mai' + 'lto:' + EMAIL[0] + '@' + EMAIL[1] +
        '?subject=' + encodeURIComponent('Anfrage über die Homepage') +
        '&body=' + encodeURIComponent(text);
    });
  }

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
