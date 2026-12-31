// ---- Hier anpassen, bevor die App gebaut wird ----
window.SLK_CFG={
 // Adresse der Mitspiel-Seite für Freunde ohne App
 web:'https://timonmarti63-dot.github.io/Game-1/party/',
 // Trennt die Store-Ausgabe von der bisherigen Webversion. Nicht mehr ändern, sobald die App im Store ist.
 raum:'schluckauf-party-1',
 // VOR DEM VERKAUF durch den eigenen Server ersetzen (Ordner server/), z. B. ['wss://spiel.deine-domain.ch/mqtt']
 brokers:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt'],
 produkt:'schluckauf_pro',
 appstore:'',  // Link zum App Store, sobald die App online ist
 playstore:'', // Link zu Google Play, sobald die App online ist
 datenschutz:'https://timonmarti63-dot.github.io/Game-1/party/datenschutz.html'
};
