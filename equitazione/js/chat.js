/* EquitApp – chat libera con i personaggi (motore offline a regole, in italiano) */
(function(){
const pick=a=>a[Math.floor(Math.random()*a.length)];
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9?! ']/g,' ').replace(/\s+/g,' ').trim();
const LS=EQ.LS;
const pmem=()=>LS.get('chatmem',{})||{};
const psave=m=>LS.set('chatmem',m);
const P=()=>EQ.pname(), A=()=>EQ.A();
const has=(t,re)=>re.test(t);

/* profilo del personaggio a partire dall'agente */
function profile(a){
  const e=a.ent;if(e.chat)return e.chat;
  const o=(e.npc&&e.npc.o)||{};const name=e.name||'Amico';const n=norm(name);
  let role='passante';
  if(/betta/.test(n))role='istruttrice';else if(/carlo/.test(n))role='addestratore';else if(/sukka/.test(n))role='stalliere';
  else if(/prof|rosa/.test(n))role='prof';else if(/pina/.test(n))role='cuoca';else if(/cugin/.test(n))role='cugino';
  else if(e.horse)role='cavaliere';else if(o.kid)role='bambino';
  const fem=o.fem!=null?!!o.fem:/a$/.test(n);
  const age=o.kid?(9+Math.floor(Math.random()*5)):role==='prof'?45:role==='cuoca'?58:role==='stalliere'?50:(22+Math.floor(Math.random()*30));
  const favs={colore:pick(['azzurro','verde','rosso','giallo','viola','rosa','arancione']),cibo:pick(['la pizza','la pasta al pomodoro','il gelato al cioccolato','le lasagne','la torta di mele']),
    animale:pick(['il cavallo','il cane','il gatto','il delfino','il coniglio']),sport:pick(['l\'equitazione','il nuoto','la pallavolo','il calcio','la danza']),
    stagione:pick(['l\'estate','la primavera','l\'autunno','l\'inverno']),cavallo:pick(['Stella','Luna','Ombra','Tempesta','Dance','Candy','Caramello','Isotta'])};
  const city=pick(['qui vicino','in città, vicino alla piazza','in una casetta vicino al bosco','vicino al mare','in campagna, dietro al maneggio']);
  e.chat={name,fem,kid:!!o.kid,role,age,favs,city,mem:{},turns:0,lastQ:null,asked:{}};
  return e.chat;
}
const g=(c,f,m)=>c.fem?f:m; // concordanza del personaggio

/* domande che il personaggio fa a te */
const QUESTIONS=[
  {id:'come',q:c=>'E tu come stai?',on:(c,t)=>has(t,/male|triste|stanc|non tanto|cosi cosi/)?'Mi dispiace! Una bella cavalcata ti farà stare meglio 🐴':has(t,/bene|benissimo|alla grande|felice|ottimo|super|contenta|contento/)?'Che bello, sono content'+g(c,'a','o')+' per te! 😊':'Capisco!'},
  {id:'eta',q:c=>'Quanti anni hai?',on:(c,t)=>{const m=t.match(/\d+/);if(!m)return'Va bene, è un segreto! 🤫';const n=+m[0];const mm=pmem();mm.eta=n;psave(mm);return n<c.age?'Sei più giovane di me! Io ne ho '+c.age+'.':n===c.age?'Uguale a me! Che coincidenza 😄':'Sei più grande di me! Io ne ho '+c.age+'.';}},
  {id:'cavpref',q:c=>'Qual è il tuo cavallo preferito?',on:(c,t,raw)=>{const nm=raw.replace(/^(il mio (cavallo )?preferito e |e |preferisco |mi piace )/i,'').trim().split(/[ ,.!?]/)[0];const mm=pmem();mm.cavallo=nm;psave(mm);return nm?(norm(nm)===norm(c.favs.cavallo)?'Anche il mio è '+c.favs.cavallo+'! Siamo uguali 💛':nm.charAt(0).toUpperCase()+nm.slice(1)+'? Bellissima scelta! Il mio è '+c.favs.cavallo+'.'):'Il mio è '+c.favs.cavallo+'!';}},
  {id:'colore',q:c=>'Qual è il tuo colore preferito?',on:(c,t)=>{const col=(t.match(/rosso|blu|azzurro|verde|giallo|viola|rosa|arancione|nero|bianco|marrone|grigio|celeste|fucsia|oro/)||[])[0];const mm=pmem();if(col){mm.colore=col;psave(mm);}return col?(col===c.favs.colore?'Anche il mio è il '+col+'! 🎨':'Il '+col+' è bellissimo! Io preferisco il '+c.favs.colore+'.'):'Il mio è il '+c.favs.colore+'!';}},
  {id:'salti',q:c=>'Ti piace saltare gli ostacoli?',on:(c,t)=>yes(t)?'Grande! Allora prova la lezione Campionessa con Betta 🏆':no(t)?'Va bene, anche le passeggiate sono bellissime! 🌲':'Prova, è emozionante!'},
  {id:'mare',q:c=>'Sei mai andat'+A()+' a cavallo sulla spiaggia?',on:(c,t)=>yes(t)?'Galoppare sulla riva è il massimo! 🏖️':'Devi provarci! Prendi il sentiero per la spiaggia dal maneggio.'},
  {id:'scuola',q:c=>c.kid?'In che classe sei?':'Come va a scuola?',on:(c,t)=>{const m=t.match(/(prima|seconda|terza|quarta|quinta|\d)/);return m?'Wow, in '+m[0]+'! Io '+(c.kid?'sono in '+pick(['quarta','quinta','prima media','seconda media']):'ho finito la scuola da un po\'')+'.':has(t,/bene|benissimo|bravo|brava|ottimo/)?'Brav'+A()+', continua così! 📚':'Dai, con un po\' di studio andrà meglio! 💪';}},
  {id:'cibo',q:c=>'Qual è il tuo cibo preferito?',on:(c,t,raw)=>{const mm=pmem();mm.cibo=raw;psave(mm);return 'Mmm, buono! Io adoro '+c.favs.cibo+' 😋';}},
  {id:'animale',q:c=>'Oltre ai cavalli, che animale ti piace?',on:(c,t,raw)=>'Che bello! A me piace tantissimo '+c.favs.animale+'.'},
  {id:'nome',q:c=>'Come si chiama il tuo cavallo?',on:(c,t,raw)=>{const nm=raw.trim().split(/[ ,.!?]/).pop();return nm?nm.charAt(0).toUpperCase()+nm.slice(1)+'? Che nome stupendo! 🐴':'Che bel nome!';}},
];
const yes=t=>/^(si|sì|certo|ovvio|tantissimo|molto|assolutamente|ok|yes|sii+)\b|si mi piace|mi piace/.test(t)&&!/non mi piace/.test(t);
const no=t=>/^(no|mai|non|per niente|nah)\b|non mi piace/.test(t);

const JOKES=['Cosa fa un cavallo al computer? Clicca con lo zoccolo! 🐴💻','Perché il cavallo non gioca a carte? Perché ha sempre i ferri in mano! 😂','Qual è il colmo per un cavallo? Avere la sella sempre libera!','Sai perché i pony non cantano? Perché hanno sempre il raffreddore… sono un po\' rauchi, sono pony-rauchi! 🤣','Cosa dice un cavallo quando incontra un altro cavallo? Nitri-ciao! 😄'];
const PLACES=[[/spiaggia|mare/,'La spiaggia è in fondo al sentiero che parte dal maneggio. Usa la bussola 🧭 "Dove vuoi andare?"'],[/bosco|foresta/,'Il bosco è oltre il portale verde: dalla bussola 🧭 scegli Bosco.'],
  [/citta|piazza|negozi/,'La città la raggiungi dalla bussola 🧭: lì ci sono negozi, piazza e anche l\'auto della polizia!'],[/scuola/,'La scuola media è vicino a casa tua, dall\'altra parte della strada.'],
  [/casa/,'Casa tua si raggiunge dal maneggio: c\'è la strada con il cartello, oppure usa la bussola 🧭.'],[/maneggio|scuderia|box/,'Il maneggio ha i box, la selleria, lo spogliatoio e i campi di Betta e Carlo.'],
  [/campo|allenamento|ostacoli/,'Il tuo campo allenamento è in fondo al maneggio, dopo la Scuderia del campo con Dance, Isotta, Caramello e Candy.'],[/concorso|gara/,'Per le gare si va al concorso ippico con il camion dei cavalli 🚚.'],
  [/spogliatoio|casco|corpetto/,'Lo spogliatoio è accanto alla scuderia: lì metti casco e corpetto.'],[/veterinari/,'Se il cavallo si fa male, avvicinati a lui e tocca "📞 Chiama il veterinario".']];
const ROLE_INTRO={istruttrice:'Sono l\'istruttrice del maneggio: insegno passo, trotto, galoppo e salti!',addestratore:'Addestro i cavalli giovani nel campo addestramento.',stalliere:'Mi occupo della scuderia: fieno, paglia e carriola tutto il giorno! Namasté 🙏',
  prof:'Sono la professoressa della scuola media.',cuoca:'Sono la cuoca della mensa: oggi pasta al pomodoro!',cugino:'Siamo cugini, dai! Giochiamo a nascondino?',cavaliere:'Sto facendo una passeggiata a cavallo.',bambino:'Vado a scuola e amo i cavalli!',passante:'Abito '};

function answer(c,raw){
  const t=norm(raw);const mm=pmem();const me=P();c.turns++;
  // risposta a una domanda che avevo fatto io (solo se non mi stai chiedendo altro)
  if(c.lastQ){const Q=QUESTIONS.find(q=>q.id===c.lastQ);c.lastQ=null;c.justAsked=false;
    const ask=/\?\s*$/.test(raw.trim())||has(t,/^(perche|come|quando|dove|chi|cosa|quale|qual|quanti|quanto|ti piac|sei |hai |puoi|mi dici|dimmi|raccont)/);
    const strong=has(t,/barzell|fammi ridere|grazie|ciao ciao|arriveder|a dopo|a presto|devo andare|buonanotte|simpatic|gentil|stupid|scem|antipatic|^(ciao|salve|hey|ehi|buongiorno)\b/);
    if(Q&&!ask&&!strong)return Q.on(c,t,raw);}
  if(!t)return pick(['…?','Dimmi pure!','Ti ascolto 🙂']);
  if(has(t,/(ciao ciao|arrivederci|a dopo|a presto|devo andare|vado via|addio|buonanotte)/))return pick(['Ciao '+me+', a presto! 👋','Alla prossima! Saluta il tuo cavallo da parte mia 🐴','Buona cavalcata!']);
  if(has(t,/^(ciao|salve|buongiorno|buonasera|hey|ehi|hola|we)\b/)&&t.split(' ').length<=3)return pick(['Ciao '+me+'! 😊','Ehi, ciao '+me+'!','Buongiorno '+me+'! Che bello vederti.']);
  if(has(t,/come stai|come va|tutto bene|stai bene/)){c.lastQ='come';c.asked.come=1;return pick(['Benissimo, grazie! ','Bene, oggi c\'è un sole perfetto! ','Un po\' stanc'+g(c,'a','o')+' ma felice! '])+'E tu?';}
  if(has(t,/come ti chiami|chi sei|tuo nome|il nome/))return 'Mi chiamo '+c.name+'! '+(c.role==='passante'?ROLE_INTRO.passante+c.city+'.':ROLE_INTRO[c.role]||'');
  {const m=raw.match(/mi chiamo\s+([A-Za-zÀ-ÿ']+)/i);if(m){mm.nome=m[1];psave(mm);return 'Piacere '+m[1]+'! Io sono '+c.name+' 🤝';}}
  if(has(t,/quanti anni|che eta|tua eta/)){if(!mm.eta){c.lastQ='eta';c.asked.eta=1;}return 'Ho '+c.age+' anni! '+(mm.eta?'E tu ne hai '+mm.eta+', giusto?':'E tu?');}
  if(has(t,/dove abiti|dove vivi|di dove sei/))return 'Abito '+c.city+'. E tu abiti nella casa vicino alla scuola, vero?';
  if(has(t,/barzellett|fammi ridere|qualcosa di divertente|battuta/))return pick(JOKES);
  if(has(t,/grazie/))return pick(['Prego! 😊','Di niente!','Figurati, '+me+'!']);
  if(has(t,/(sei|che) (simpatic|bell|brav|gentil|forte|carin|mitic)/))return pick(['Grazie! Anche tu sei '+pick(['simpaticissim'+A(),'bravissim'+A(),'gentilissim'+A()])+' 😊','Che carin'+A()+', grazie! 💛']);
  if(has(t,/(stupid|scem|brutt|antipatic|odio te|cretin)/))return pick(['Ehi, non è gentile 😕 Facciamo pace?','Uffa… dai, parliamo di cavalli che è meglio!']);
  if(has(t,/(preferit|piace di piu)/)){
    const k=(t.match(/colore|cibo|mangiare|animale|sport|stagione|cavallo|pony/)||[])[0];
    if(k){const key=k==='mangiare'?'cibo':k==='pony'?'cavallo':k;const v=c.favs[key];const qid={colore:'colore',cibo:'cibo',cavallo:'cavpref'}[key];if(qid){c.lastQ=qid;c.asked[qid]=1;}return 'Il mio '+(key==='cibo'?'cibo':key)+' preferito? '+v.charAt(0).toUpperCase()+v.slice(1)+'! E il tuo?';}}
  if(has(t,/ti piace|ti piacciono|ami /)){
    if(has(t,/cavall|pony|equitazion|cavalcare|galopp|salt/))return pick(['Tantissimo! I cavalli sono la mia passione 🐴','Sì! Il mio preferito è '+c.favs.cavallo+'.']);
    if(has(t,/scuola|studiare|compiti/))return c.kid?pick(['Un po\'… preferisco la ricreazione! 😄','Mi piace l\'arte, la matematica meno!']):'La scuola è importante! A me piaceva la storia.';
    return pick(['Sì, mi piace!','Mmm, abbastanza!','Non tanto, a dire il vero.','Tantissimo!'])+' E a te?';}
  if(has(t,/cavall|pony|maneggio|galopp|trott|salt|ostacol|sella|briglia|scuderia/)){
    const H=(G&&G.cur)?G.cur.def.name:null;
    if(c.role==='istruttrice')return pick(['Ricorda: talloni giù e schiena dritta!','Prima del salto guarda oltre l\'ostacolo, non l\'ostacolo!','Vieni a lezione: Pony, Junior o Campionessa, scegli tu!']);
    return pick([(H?H+' è davvero bellissimo! ':'')+'Lo spazzoli tutti i giorni?','Io adoro galoppare nel bosco 🌲','Il mio sogno è vincere una gara al concorso ippico 🏆','Hai già provato Dance? È enorme ma buonissimo!','Candy è il pony più tenero del maneggio 🦄']);}
  if(has(t,/scuola|compiti|prof|verifica|materia|classe/))return c.kid?pick(['Domani ho la verifica di matematica 😬','La Prof.ssa Rosa è severa ma brava!','Hai fatto i compiti? Io no… 🙈']):pick(['Studia bene, '+me+'!','La scuola media è vicino a casa tua.']);
  if(has(t,/fame|mangi|pizza|gelato|merenda|pranzo|cena|torta/))return pick(['Io ho una fame da cavallo! 🐴😂','Adoro '+c.favs.cibo+'!','A casa tua puoi preparare la torta alle fragole 🎂']);
  if(has(t,/tempo|sole|piove|pioggia|caldo|freddo|neve/))return pick(['Oggi c\'è il sole, perfetto per una passeggiata! ☀️','Fa un po\' caldo, ricordati di far bere il cavallo 💧']);
  if(has(t,/dove|come arrivo|come si va|strada per/)){for(const [re,ans] of PLACES)if(re.test(t))return ans;return 'Usa la bussola 🧭 "Dove vuoi andare?": ti porta dappertutto!';}
  if(has(t,/polizia|multa/))return 'Se combini guai arriva la polizia! Ma se scappi per 30 secondi non ti fanno la multa 😉';
  if(has(t,/cosa (fai|stai facendo)|che fai/))return c.role==='cavaliere'?'Faccio una passeggiata a cavallo!':c.role==='cuoca'?'Cucino per tutta la scuola!':pick(['Faccio un giro qui intorno.','Mi godo la giornata!','Stavo pensando di andare al maneggio.']);
  if(has(t,/cosa (faccio|posso fare)|mi annoio|consigli|idea/))return pick(['Prova a saltare i 6 ostacoli del tuo campo allenamento!','Vai in spiaggia a galoppare sulla riva 🏖️','Entra a scuola e tira a canestro in palestra 🏀','Prepara una torta a casa tua 🎂','Porta Candy a fare un giro, è piccolissima!']);
  if(has(t,/amic/))return 'Certo che siamo amic'+(c.fem?'he':'i')+', '+me+'! 💛';
  if(/\?$/.test(raw.trim())||has(t,/^(perche|come|quando|dove|chi|cosa|quale|quanto)/))return pick(['Bella domanda! Non lo so proprio 🤔','Mmm… forse sì!','Secondo me no.','Chiedilo a Betta, lei sa tutto!','Non saprei… tu cosa ne pensi?']);
  return pick(['Davvero? Raccontami di più!','Che bello! 😊','Interessante!','Ah sì? Non lo sapevo!','Ahah, sei forte '+me+'!','Capito!']);
}
/* dopo la risposta, ogni tanto il personaggio fa una domanda */
function maybeAsk(c){if(c.lastQ||c.turns<2||c.turns-(c.lastAskTurn||-9)<3||Math.random()>.55)return null;c.lastAskTurn=c.turns;const free=QUESTIONS.filter(q=>!c.asked[q.id]);if(!free.length)return null;const Q=pick(free);c.asked[Q.id]=1;c.lastQ=Q.id;return Q.q(c);}

/* frase con cui un personaggio ti ferma spontaneamente */
function opener(c,riding){const me=P(),H=(G&&G.cur)?G.cur.def.name:'il tuo cavallo';
  if(Math.random()<.45){const free=QUESTIONS.filter(q=>!c.asked[q.id]);if(free.length){const Q=pick(free);c.asked[Q.id]=1;c.lastQ=Q.id;return 'Ciao '+me+'! '+Q.q(c);}}
  return pick(riding?['Ehi '+me+', che bello '+H+'!','Ciao! Vai a fare una passeggiata con '+H+'?','Wow, che galoppo!']:['Ciao '+me+'! Come stai?','Ehi '+me+', hai visto che bella giornata?','Ciao! Sei andat'+A()+' al maneggio oggi?','Ciao '+me+'! Ti va di chiacchierare?']);}

EQ.Chat={profile,answer,maybeAsk,opener};
})();
