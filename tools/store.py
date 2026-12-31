#!/usr/bin/env python3
"""Baut aus der Webversion (dist/) die Store-Ausgabe «Schluckauf Party»: Strafpunkte («Hicks») statt Alkohol, ohne Spicy."""
import re,sys,shutil,os
SRC,OUT=sys.argv[1],sys.argv[2]
shutil.rmtree(OUT,ignore_errors=True);shutil.copytree(SRC,OUT)
for f in('sw.js','manifest.webmanifest'):
    p=os.path.join(OUT,f)
    if os.path.exists(p):os.remove(p)
s=open(SRC+'/index.html').read()
k=s.rindex('<script>');kopf,js=s[:k],s[k:]
def r(a,b,n=1):
    global js
    assert a in js,'fehlt: '+a[:90]
    js=js.replace(a,b) if n==0 else js.replace(a,b,n)
def weg(a,e):
    """Block von a bis e (e bleibt stehen) entfernen"""
    global js
    i=js.index(a);j=js.index(e,i+len(a));js=js[:i]+js[j:]
# --- Regeln: nach 8 Hicks gibt es eine Strafaufgabe ---
r("`${esc(p.n)}: ein Glas Wasser statt Schluck`","`${esc(p.n)}: Strafaufgabe! ${one(ST9)}`")
r("const drink=(ps,n)=>","const ST9=['10 Hampelmänner','Refrain eines Lieds singen','30 Sekunden Roboter tanzen','Ein Tier nachmachen, bis es jemand errät','Allen ein Kompliment machen','Eine Runde nur flüstern','5 Kniebeugen mit Ansage','Einen Witz erzählen','Rückwärts bis 20 zählen in 8 Sekunden'];\nconst drink=(ps,n)=>")
r("${p.alc?'':' alkoholfrei'}","")
r("/Glas Wasser/.test(t)","/Strafaufgabe/.test(t)");r("'Ein Glas Wasser':schl","'Strafaufgabe!':schl");r("t==='w'?'Wasser':","t==='w'?'Aufgabe':")
r("<h2>Wasserrunde</h2><p>Alle holen ein Glas Wasser und trinken es in Ruhe. Danach geht es weiter.</p>","<h2>Kurze Pause</h2><p>Aufstehen, strecken, lüften. Danach geht es weiter.</p>");r("Alle haben Wasser","Weiter")
r("Wasser statt Schluck</div>","Strafaufgaben</div>")
r(". Jetzt ein Glas Wasser.</p>",".</p>")
r("'{a} trinkt ein Glas Wasser und bekommt dafür einen Punkt.'","'{a} bekommt eine Pause und einen Punkt.'")
r("trinkt ein paar Schlücke Wasser und bekommt","kühlt sich ab und bekommt");r("'Wasser trinken, 3 Deckel'","'Abkühlen, 3 Deckel'")
# --- Spicy ganz weg: Inhalte werden entfernt, nicht nur versteckt ---
def ende(i):
    """Index der schliessenden Klammer zu js[i]"""
    t=0;q=''
    while True:
        c=js[i]
        if q:
            if c=='\\':i+=1
            elif c==q:q=''
        elif c in'\'"`':q=c
        elif c in'[{(':t+=1
        elif c in']})':
            t-=1
            if not t:return i
        i+=1
def leer(a,neu='[]'):
    """a endet vor einer Liste oder einem Text; deren Inhalt ersetzen"""
    global js
    p=0;n=0
    while True:
        i=js.find(a,p)
        if i<0:break
        j=i+len(a)
        if js[j]=='[':e=ende(j)
        elif js[j]=="'":e=js.index("'",j+1);
        else:p=j;continue
        x=js[j:e+1];w=neu if js[j]=='[' else "''"
        if 'si(' in x or "'Team " in x or 'BO,' in x:p=j;continue
        if "'--pin'" in x:w="['','','--pin','']"
        js=js[:j]+w+js[e+1:];p=j;n+=1
    assert n,'nichts gefunden: '+a
leer('spicy:');leer('hotregel:');leer('hotact:');leer('const FACT=')
i=js.index("['einen Knutschfleck mit einem Schal");js=js[:i]+'[]'+js[ende(i)+1:]
r(",['Spicy','Sex, Dates und Unterwäsche'],['Alles','Bunt gemischt']]","]")
r(".filter(c=>c!=='spicy'||S.players.filter(p=>p.spicy).length>1)",".filter(c=>c!=='spicy')")
r("${['fremde','freunde','beste','spicy'].map(x=>`<button data-fl","${['fremde','freunde','beste'].map(x=>`<button data-fl")
r("spicy:pr.spicy!==false","spicy:false")
r("harmlos, peinlich, spicy oder alles","harmlos oder peinlich",0)
r(" oder auf «Alkohol» und «Spicy» zum Ausschalten","")
js=re.sub(r'<button data-k="alc"[^>]*>Alkohol</button><button data-k="spicy"[^>]*>Spicy</button>','',js)
assert 'data-k="spicy" data-i' not in js
# --- Einzelne Spiele, die nur als Trinkspiel Sinn ergeben ---
r("[klPong,'Becher treffen, umstellen, Nachwurf'],[klFlunky,'Werfen, rennen, Fass füllen'],[klFlip,'Becherstaffel mit Stoppuhr'],","")
r("[klGlas,'Finger weg oder dranbleiben'],","")
def block(a,e):
    global js
    i=js.index(a);j=js.index(e,i);js=js[:i]+js[j:]
block("const klPong=","const klWP=");block("const klGlas=","const klRegel=")
# --- Feste Sätze, dann Wörter ---
T=[("kassiert einen Strich und trinkt","kassiert einen Strich und einen Hicks"),("im betrunkenen Zustand online","um drei Uhr nachts online"),("Nach zwei Bier philosophisch werden","nach Mitternacht philosophisch werden"),("nach zwei Bier philosophisch werden","nach Mitternacht philosophisch werden"),
("die eigene Beiz leer trinken","den eigenen Kiosk leer essen"),("Biersorten und Brauereien","Automarken"),("Dinge, die man im Rausch","Dinge, die man im Halbschlaf"),("Getränke mit Alkohol|Getränke ohne Alkohol","Getränke|Znacht-Ideen"),("Wörter mit Bier","Wörter mit Haus"),
("Bierhumpen|Korkenzieher|","Krug|Büchsenöffner|"),("Kater am Morgen|Zapfhahn|","Montagmorgen|Gartenschlauch|"),("Schnapsglas|","Eierbecher|"),("Kater am Morgen","Montagmorgen"),
("Kater:Kopfweh,Alkohol,Morgen,Tier|",""),("Rausch:betrunken,Alkohol,trinken,Fest|",""),("Korkenzieher:Wein,Flasche,öffnen,drehen|",""),("Oktoberfest:Bier,München,Zelt,Dirndl|",""),("Schluckauf:hicks,Zwerchfell,trinken,Luft","Schluckauf:hicks,Zwerchfell,Glas,Luft"),
("Niemand sagt mehr «trinken».|Vor jedem Schluck wird das Glas gegrüsst.|Getrunken wird nur mit der schwachen Hand.|","Niemand sagt mehr «Hicks».|Vor jedem Zug wird das Handy gegrüsst.|Geklatscht wird nur mit einer Hand.|"),
("Nach jedem Schluck kommt ein zufriedenes «Aah».","Nach jedem Hicks kommt ein lautes «Autsch»."),("Das Wort «Bier» heisst ab jetzt «Medizin».","Das Wort «Handy» heisst ab jetzt «Medizin»."),("Gläser stehen immer auf einem Deckel.","Handys liegen immer auf dem Bauch."),
("'Getrunken wird nur mit der schwachen Hand.'","'Alles wird nur mit der schwachen Hand angefasst.'"),("Vor jedem Schluck sagt man «Hicks». Vergessen heisst nochmals.","Nach jeder Strafe sagt man «Hicks». Vergessen heisst nochmals."),("Vor jedem Schluck kommt eine Kniebeuge.","Zu jeder Strafe kommt eine Kniebeuge."),
("'Nur mit links trinken','Niemand sagt «Bier»','Vor dem Trinken zuprosten'","'Nur mit links tippen','Niemand sagt «Karte»','Vor jedem Zug salutieren'"),("Sätze enden mit «Prost»","Sätze enden mit «Amen»"),
("Halte eine Lobrede auf das Glas vor dir.","Halte eine Lobrede auf den Stuhl unter dir."),("«Prost» sagen","«Muh» rufen"),("Allein gewürfelt, allein getrunken.","Allein gewürfelt, allein kassiert."),("Du trinkst mit der falschen Hand.","Du kassierst wegen der falschen Hand."),
("Such dir einen Trinkpartner für diesen Schluck.","Such dir jemanden, der das mit dir teilt."),("Alle trinken auf den ältesten Witz.","Alle kassieren für den ältesten Witz."),("Trinkpartner","Leidensgenossen"),
("['Bier','Wein']",""),("'Denkt dasselbe!','Bier','Wein'","'Denkt dasselbe!','Pizza','Pasta'"),("'Prost auf euch'","'Hoch auf euch'"),("Alle trinken mit.","Alle klatschen mit."),("Alle trinken zusammen. Prost!","Alle kassieren zusammen. Autsch!"),
("Biersorten","Automarken"),("bekommt Applaus und einen Schluck","bekommt Applaus und einen Hicks"),("Wer schuldet allen noch ein Bier?","Wer schuldet allen noch ein Znacht?"),("Die Farbe von Bier","Die Farbe von Senf"),("Wie Pisse im Schnee","Wie eine alte Banane"),
("Team Suff','Team Kater","Team Blitz','Team Donner"),("Team Leber","Team Niere"),("Team Zapfhahn','Team Korken","Team Hammer','Team Amboss"),("Team Absturz","Team Fernweh"),("Schnick Schnack Suff","Schnick Schnack Schnuck XL"),("Active Drinking","Active Party"),
("16','Suff','","16','Ruf','"),("'Bier,Kater,Wurst,Nacht,Suff,","'Tier,Kater,Wurst,Nacht,Ruf,"),("Der Becher wird voller. Der vierte König trinkt 3.","Der Topf wird voller. Der vierte König kassiert 3."),("statt des Bechers","statt des Topfs"),
("Prost Mahlzeit. ","Volltreffer. "),("'Prost, abschicken'","'Abschicken'"),("'Prost!'","'Verteilt!'"),("Prost! ","Bravo! "),("'PROST'","'ZACK'"),("Ex oder","Ex oder"),("Runde aufs Haus, alle trinken.","Stromausfall, alle kassieren."),
("Tippt auf den","Tippt auf den"),("Nie in ein volles Glas.","Nie auf Leute."),("Geheim abstimmen, offen trinken","Geheim abstimmen, offen kassieren"),("drei Kisten Bier","drei Kisten Brause"),("Bierflut","Schaumflut"),("Das Bier steigt","Der Schaum steigt"),
("Verschüttet heisst trinken","Verschüttet heisst kassieren"),("KATER</text>","SAUNA</text>"),(">KOPFWEH<",">HEISS<"),(">ALKOHOL<",">SCHWITZEN<"),(">MORGEN<",">HOLZ<"),
("Arschloch","Schlusslicht"),("Vize-Arsch","Vize-Schluss"),("Ich trinke","Ich kassiere"),("Schimpfwörter ohne Sex","Schimpfwörter für Kinder"),("beim Kiffen","beim Dösen")]
for a,b in T:js=js.replace(a,b)
W=[('Mittrinken','Mitmachen'),('Bierdeckel','Deckel'),('Bierdusche','Schaumdusche'),('Bierlachen','Schaumlachen'),('Bierlache','Schaumlache'),('Bier','Brause'),
('Wer trinkt','Wer kassiert'),('trinkst','kassierst'),('trinkt','kassiert'),('trinken','kassieren'),('trinke','kassiere'),('Trinkt','Kassiert'),('Trinken','Kassieren'),('Getrunken','Kassiert'),('getrunken','kassiert'),
('Schlücken','Hicks'),('Schlücke','Hicks'),('Schluck','Hicks'),('Prost','Bravo')]
AUF='\x01';js=js.replace('Schluckauf',AUF)
for a,b in W:js=js.replace(a,b)
js=js.replace(AUF,'Schluckauf')
kopf=kopf.replace('Trinkspiel ab 18 für Partys: Karten, Minigames, Profile, mehrere Handys verbinden.','Partyspiele für 2 bis 24 Leute').replace('Schluckauf Trinkspiel','Schluckauf Party')
open('/tmp/store.js','w').write(js[8:js.rindex('</script>')])
rest=[(m.group(0),js[max(0,m.start()-50):m.end()+40].replace('\n',' ')) for m in re.finditer(r'(?i)trink|trunk|schl[uü]ck(?!auf)|alkohol|\bbier|\bsuff|\bwein\b|schnaps|rausch\b|vodka|penis|\bsex\b(?!\()|kondom|nippel|orgas|dildo|scheiss|domina|strip(?!:)|prost\b|nüchtern|kiff|\bspicy',js) ]

# --- Reste, die Freigabe-Prüfer als Trinkspiel oder anzüglich lesen würden ---
r(",[2,'Scharf']]","]");r(",'spicy','never','active']",",'never','active']")
for a in("['ZUM RAUSCH','ZUR LEBER',",):r(a,"['ZUM KRUG','ZUR LAMPE',")
r("Strip-Poker:Karten,ausziehen,Kleider,spielen|","");r("Drei Behauptungen über Penis, Brüste und alles dazwischen. Stimmt es oder ist es Quatsch?","Stimmt es oder ist es Quatsch?")
r("Strip-Karte","Karte");r("Gibt es Wasser statt Alkohol" if "Gibt es Wasser statt Alkohol" in js else "gibt es Wasser statt Alkohol","gibt es eine Strafaufgabe")
for v in("const klW=","const klP="):
    i=js.index(v)+len(v);e=ende(i);t=[m.start() for m in re.finditer(r'klSp\(`',js[i:e])]
    assert len(t)==3,v
    js=js[:i+t[2]].rstrip().rstrip(',')+'];'+js[e+1:].lstrip(';')
r("Figur zu wechseln,.","Figur zu wechseln.")
r("'Flasche dreht, 132 Karten, drei Stufen'","'Flasche dreht, zwei Stufen'")
# --- Pro und Beitritt im Browser ---
hier=os.path.dirname(os.path.abspath(__file__))+'/../src/'
i=js.rindex("function start(m,go){");k2=i+len("function start(m,go){")
js=js[:i]+open(hier+'pro.js').read()+"function start(m,go){if(!go&&halt9(m))return;"+js[k2:]
r("function openLB(){","function openLB(){if(halt9())return;")
r("q('.so9').onclick=()=>{","q('.so9').onclick=()=>{if(halt9())return;")
r("<button data-m=\"${p}:${e[0]}\">","<button data-m=\"${p}:${e[0]}\" class=\"${zu9(p+':'+e[0])?'zu9':''}\">")
r("class=\"tile${m[0]==='tour'?' xl':''}\"","class=\"tile${m[0]==='tour'?' xl':''}${zu9(m[0])?' zu9':''}\"")
r("$('mg').innerHTML=`","$('mg').innerHTML=`${NAT()&&!pro9?'<button class=\"lk\" data-pro9>Pro: alles freischalten, einmal zahlen</button>':''}")
r("$('mg').onclick=e=>{","$('mg').onclick=e=>{if(e.target.closest('[data-pro9]'))return shop9();")
# --- Kopf: Schrift eingebaut, keine Anfragen an Google ---
def h(a,b):
    global kopf
    assert a in kopf,'Kopf fehlt: '+a
    kopf=kopf.replace(a,b)
kopf=re.sub(r'<link[^>]*fonts\.g[^>]*>','',kopf)
h('content="width=device-width,initial-scale=1"','content="width=device-width,initial-scale=1,viewport-fit=cover"')
h('<b>Schlücke pro Strafe</b>','<b>Hicks pro Strafe</b>');h('muss … oder trinkt','muss … oder kassiert')
i=kopf.index('<small>Ab 18.');j=kopf.index('</small>',i);kopf=kopf[:i]+'<small>Ab 18. Hicks sind Strafpunkte, nach acht Stück gibt es eine Strafaufgabe. Jede Aufgabe lässt sich gratis überspringen. Macht nur mit, was für alle passt.</small><small><a href="datenschutz.html" style="color:inherit">Datenschutz</a>'+kopf[j:]
f=os.path.join(OUT,'assets')
face=''
for w in(500,700,800):
    shutil.copy(f'{hier}../node_modules/@fontsource/figtree/files/figtree-latin-{w}-normal.woff2',f)
    face+=f"@font-face{{font-family:Figtree;font-weight:{w};src:url(assets/figtree-latin-{w}-normal.woff2) format('woff2')}}"
i=kopf.index('</head>') if '</head>' in kopf else kopf.index('<main id="home">')
kopf=kopf[:i]+'<style>'+face+open(hier+'pro.css').read()+'</style>'+kopf[i:]
j=kopf.index('<script>');kopf=kopf[:j]+'<script src="config.js"></script><script src="native.js"></script>'+kopf[j:]
shutil.copy(hier+'config.js',OUT);shutil.copy(hier+'datenschutz.html',OUT)
kopf=re.sub(r'<link rel="manifest"[^>]*>','',kopf)
# Eigener Speicher: die Mitspiel-Seite liegt auf derselben Adresse wie die Webversion
alles=kopf+js
for a in("'schluckauf-leiter'","'slk-in'","'slk-last'","'slk-go'","'slk-msg'","'slk-dev'","'kl_eigene'","'schluckauf-null'"):
    assert a in alles,a
    alles=alles.replace(a,a[:-1]+"-party'")
alles,n=re.subn(r"\b(KEY|PK)='(schluckauf[^']+)'",r"\1='\2-party'",alles);assert n==2,n
open(OUT+'/index.html','w').write(alles)
open('/tmp/store.js','w').write(js[8:js.rindex('</script>')])

# --- Schlusskontrolle: bricht ab, wenn doch etwas durchrutscht ---
schau=re.sub(r"(?i)trinkgeld|schluckauf","",re.sub(r"//[^\n]*\n","\n",js))
schlimm=[schau[max(0,m.start()-50):m.end()+30] for m in re.finditer(r"(?i)trink|trunk|schl[uü]ck|alkohol|\bbier|\bwein\b|schnaps|penis|kondom|nippel|orgas|dildo|domina|swinger|porno|pobacke|beim sex|kamasutra|prost[!?. »]",schau)]
schlimm+=[m.group(0) for m in re.finditer(r"(?i)trink|schl[uü]ck(?!auf)|alkohol",kopf[:kopf.index('<script>')])]
assert not schlimm,schlimm[:12]
print("Store-Ausgabe fertig:",OUT)
