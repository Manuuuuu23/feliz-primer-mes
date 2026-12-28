// ===== EDITA SOLO ESTE BLOQUE =====
const DATOS = {
  subtitulo: "Un museo pequeñito de lo que somos",
  momentos: [ // fecha, foto, título, texto
    ["Fecha", "assets/foto1.jpg", "Cuando nos conocimos", "Nunca espere que te convertirias en alguien tan especial para mi, al inicio me gustaba molestarte porque se notaba que no te caia bien, porque se notaba tu desagrado, quien diria que mi primera pareja de baile se convertiria en mi TODO, poco a poco nos fuimos acercando, paso lo de tu enfermedad y ese fue el punto de inflexion de todo, senti verdaderamente que eras alguien especial pues no suel9 preocuparme por nada ni nadie, el dia en que te dije que me gustabas lo hice con duda, te veias tan seria y esperando lo que al final si paso, en definitiva ha sido la mejor decision que pude tomar, nunca me cansare de repetirte que te amo con el alma."],
    ["Fecha", "assets/foto2.jpg", "Nuestro primer recuerdo especial", "Como olvidar ese hermoso dia donde me hiciste saber que contigo seria diferente, donde me hiciste ver que ya no tendria porque ser ocultado, donde me hiciste sentir recibido y amado en tu familia, donde simplemente me hiciste sentir amado"],
    ["28 de diciembre", "assets/foto3.jpg", "Nuestro cumple mes", "FELIZZZZZ PRIMER CUMPLE MESSSSSSSS AMOR, en un dia tan especial como este las palabras quedan simplemente cortas, eres un ser humano y una novia tan marravillosa que simplemente no son suficientes las palabras cuando se trata de hablar de ti, espero con todo de mi y hare que no sea simplemente otro dia mas, no lo sera pues es el dia donde vuelvo a decirte desde el fondo de mi que te ao y que eres solo tu a quien quiero en mi vida como mi amor ,"]
  ],
  fotos: [["assets/foto4.jpg","Esta una de esas primeras veces donde llegue a pedir permiso por ti, aun recuerdo que en la primera me sentia nerviioso pero al mismo tiempo seguro, quien se imaginaria que despues de poco tiempo tu abue y toda tu familia en general me tomara un enorme aprecio y amor. Tambien fue un momento importante para mi en nustra relacion pues nunca imagine que alguien no quisiera ocultarme era mi primera vez con algo asi, en una situacion asi, desde los primeros momentos me has hecho sentir amado y no sabes cuanto te agredecere eso, por favor sigueme amando cada dia mas, un poquito mas o mucho si no es mucho pedir"]
  ,["assets/foto5.jpg","El dia de mi graduacion de bachillerato siempre sera un dia diferente y inolvidable para mi, inicialmente no pensaba celebrar nada, lo dejaria pasar como un dia mas sin relevacia alguna, pero tu con tu mami definitivamente lo hicieron especial, tu sonrisa, el que fueras twins con mi corbata, el simple hecho de que estuvieras ahi y de que formaras parte de esa primera publcacion en ig sinceramente me hace el hombre mas feliz cada dia que lo recuerdo, no sabes cuan infinitamente afortunado me senti, de que mi hermosa niña estuviera presente en un dia asi y que lo volviera en definitiva especial, amare siempre quien eres y quien seras mi nena"]
  ,["assets/foto6.jpg","Ay dios un dia tan especial como tu graduacion y no solo eso sino un dia donde yo porfin di el paso y te pedi oficialmente ser mi novia porque ya eras mi todo, todo aquello que vivimos ese dia siempre se quedara en mi mente durante toda mi vida, en definitiva un hermoso recuerdo mas, cuando te dio alergia, cuando conviviste con mi familia, cuando me hiciste sentir parte de tu familia, cuando me preocupe por ti, cuando todo mejoro, cuando te acompañe a que plancharan tu pelo, cuando todo eso paso yo fui el hombre mas feliz sinceramente el hombre mas feliz, siempre que hablo de felicidad tengo que hablar de ti mi amor y no sabes lo hermoso que es"]
  ,["assets/foto7.jpg","Y como olvidar nuestra primera navidad juntos. Sabes? siempre me ha animado la festividad pero nunca jamas en mi vida la habia disfrutado tanto como ese dia, sinceramente sera la mejor de todas mis navidades porque la vivi contigo y para ti, claro hubieron problemas de mi parte, hubieron enojos, hubieron emociones fuertes pero gracias porque ni en ese momento me has dejado solo al contrario fuiste mi pilar de apoyo, Dios actuo y te uso como herramienta y forma de decirme que ya nunca mas yo estaria solo, sos mi hermosa novia pero siempre has sido y seras mas que eso, te amo mas que con el alma, alma que poco a poco tu estas sanando, me diste la felicitacion un 23 y es un detalle que no olvidare nunca, te amo con todo de mi"]],
  cancion: "Esperame en el cielo- Instrumental",
  audio: "assets/cancion.mp3",
  amo: ["TODO DE TI","TODAS tus inseguridades","Lo que has sido, lo que eres y lo que seras ","Tus ojos","Tu nariz","Tu estatura"
    ,"Tu forma de hablar","Tu pelo color cafe y negro","Tu forma de ser","Tus piecitos","Tus arranques de animos"
    ,"Tu sonrisa","Tu cinturita","Tu panzita","Tu insanidad en free","Tus enojos","Tus berrinches"
    ,"Tus celos","Tu encanto","Tu forma de expresarte","Tu ideologia de vida","Tu sensibilidad","algunos de tus sueños"
    ,"Tus pasiones","Tus metas","Que quieras tener dos hijos o mas","Tu ternura","Tus cachetitos","Tu color de piel"
    ,"Tus alergias","Tus labios","Tu lenguita","Tu fidelidad","Como me haces sentir" 
    ,"Que no tengas amigos","Que seas fresita","Tus abrazos","Tus lagrimas","Tu sentir","Tu voz","Tu madurez","Tu confianza en mi"
    ,"Tu posesividad","Tu calidez","Poder llamarte mami","Tu boca","Cada uno de los 206 huesos que tienes","Tu forma de ver las cosas"
    ,"Tus ataques de amor maamor","Tu dualidad","Tus manitos","Cada musculo que te conforma","cada nervio que tiene","cada proteina que te forma"
    ,"Cada molecula que te compone","Cada atomo que te forma","Cada pensamiento que tienes","Cada mirada que me haces","Tus cambios de humor","Los detalles que tienes conmigo"
    ,"Cada ceja que tienes","El hecho de que me avises todo","Que seas boca suelta","La exlusividad que tienes conmigo","Como siempre me das mi lugar","Tus recordatorios de amarme o extrañarme"
    ,"Tu maquillaje","Tus colores favoritos","Tus gustos musicales","Tu forma de hacer y aguantar bullying","Escucharte reirte","escuchar como intentas cantar","Que seamos tan parecidos pero a la vez tan duales"
    ,"El como siempre encuentras la forma de hacerme sonreir","Que me mimes","Que me regañes","Tus mimos","Tu maltrato","Tus chismes sobre los demas","Tu forma de criticar","Escuchar a tu coranzocito latir rapido por mi"
    ,"Tus gustos en comida","Tu olor","Todas esas veces donde me has dicho te amo","Como me haces pensarte","Tu respeto hacia mi","Tu forma de no dejarte de nadie"
    ,"Tu confianza de decirme lo que piensas" ,"Tu forma de hacerme drama","Tu existir","Tu vivir"
  ],
  futuro: ["Casarnosssssss","Tener mas de 2 hijos SISISISISISISI","Morir de viejitos juntos"],
  mensaje: "En fin, si se me permitiera hablar mas lo haria pero esta solo sera una de las sorpresitas que te tengo preparas, no pude verte en persona pero eso no es excusa, FELIZ PRIMER CUMPLEMES DE MUCHOOSSSSS MASSSS AMORRRR, TE AMO CON TODA EL ALMA MUAK MUAK"
};
// ===== FIN =====
const $ = s => document.querySelector(s);
const crear = (etiqueta, padre, texto = "") => { const e = document.createElement(etiqueta); e.textContent = texto; padre.append(e); return e; };
const foto = (padre, src, alt) => { const i = crear("img", padre); i.alt = alt; i.loading = "lazy"; i.onerror = () => i.replaceWith("Falta la foto: " + src); i.src = src; return i; };
$("#sub").textContent = DATOS.subtitulo; $("#cancion").textContent = DATOS.cancion; $("#mensaje").textContent = DATOS.mensaje;

const ojo = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("ver")));
DATOS.momentos.forEach(([fecha, src, titulo, texto]) => {
  const li = crear("li", $("#linea")); crear("small", li, fecha);
  const d = crear("details", li); crear("summary", d, titulo); foto(d, src, titulo); crear("p", d, texto); ojo.observe(li);
});
DATOS.fotos.forEach(([src, desc]) => {
  const f = crear("figure", $("#galeria")); f.tabIndex = 0; foto(f, src, desc); crear("figcaption", f, desc);
  const abrir = () => { $("#visor img").src = src; $("#visor img").alt = desc; $("#visor p").textContent = desc; $("#visor").showModal(); };
  f.onclick = abrir; f.onkeydown = e => e.key === "Enter" && abrir();
});
function tarjetas(lista, id, frente) {
  lista.forEach(t => { const b = crear("button", $(id), frente); b.className = "carta"; b.onclick = () => { b.textContent = b.classList.toggle("abierta") ? t : frente; }; });
}
tarjetas(DATOS.amo, "#amo", "Tócame ♡"); tarjetas(DATOS.futuro, "#futuro", "Un deseo ✦");

const a = $("#audio"), play = $("#play"), barra = $("#barra"); a.src = DATOS.audio;
play.onclick = () => a.paused ? a.play().catch(() => $("#aviso").textContent = "Agrega tu canción en assets/cancion.mp3") : a.pause();
a.onplay = () => play.textContent = "Pausar"; a.onpause = () => play.textContent = "Reproducir";
a.ontimeupdate = () => barra.value = a.currentTime / a.duration * 100 || 0;
barra.oninput = () => { if (a.duration) a.currentTime = barra.value / 100 * a.duration; };

$("#cerrar").onclick = () => {
  $("#gracias").classList.add("ver");
  for (let i = 0; i < 30; i++) { const s = crear("span", document.body, "✦"); s.className = "estrella"; s.style.left = Math.random() * 95 + "%"; s.style.animationDelay = Math.random() * 2 + "s"; setTimeout(() => s.remove(), 7000); }
};
// Cielo de portada (estático, no gasta batería)
const c = $("#cielo"), x = c.getContext("2d"); c.width = c.offsetWidth; c.height = c.offsetHeight; x.fillStyle = "#b8964f";
for (let i = 0; i < 90; i++) { x.beginPath(); x.arc(Math.random() * c.width, Math.random() * c.height, Math.random() * 1.5, 0, 7); x.fill(); }

// Música de fondo
const fondo = new Audio("assets/fondo.mp3");
fondo.loop = true;
fondo.volume = 0.3;
let fondoActivo = false;

$("header .btn").addEventListener("click", () => {
  fondoActivo = true;
  if (a.paused) fondo.play().catch(() => fondoActivo = false);
});

a.addEventListener("play", () => fondo.pause());
a.addEventListener("pause", () => { if (fondoActivo) fondo.play(); });