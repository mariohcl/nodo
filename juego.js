{
const $=i=>document.getElementById(i),I=s=>`<svg viewBox="0 0 40 40" aria-hidden="true">${s}</svg>`,N='#00093c';
/* ---------- Dibujos ---------- */
const ar=r=>I(`<path transform="rotate(${r} 20 20)" d="M5 15h14V6l17 14-17 14v-9H5z" fill="#ef5b41" stroke="${N}" stroke-width="2.5" stroke-linejoin="round"/>`);
const lock=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M5 10V6a5 5 0 0 1 10 0v4" fill="none" stroke="${N}" stroke-width="3"/><rect x="1" y="9" width="18" height="13" rx="3" fill="#f8c751" stroke="${N}" stroke-width="2"/><circle cx="10" cy="15.500" r="2" fill="${N}"/></g>`;
const mail=(f,l)=>I(`<rect x="3" y="8" width="34" height="25" rx="4" fill="${f}" stroke="${N}" stroke-width="2.500"/><path d="M4 11l16 12 16-12" fill="none" stroke="${N}" stroke-width="2.500" stroke-linejoin="round"/>${l?lock(20,16,1):''}`);
const VIR=I(`<g stroke="#b5109f" stroke-width="4" stroke-linecap="round"><path d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32"/></g><circle cx="20" cy="20" r="12.500" fill="#f633ef" stroke="${N}" stroke-width="2.500"/><path d="M12 14l6 3M28 14l-6 3" stroke="${N}" stroke-width="2.500" stroke-linecap="round"/><circle cx="16" cy="20" r="2.300" fill="${N}"/><circle cx="24" cy="20" r="2.300" fill="${N}"/><path d="M15 27q5-4 10 0" fill="none" stroke="${N}" stroke-width="2.500" stroke-linecap="round"/>`);
const FOT=I(`<rect x="4" y="5" width="32" height="30" rx="4" fill="#fff" stroke="${N}" stroke-width="2.500"/><path d="M8 9h24v19H8z" fill="#8fdcff"/><circle cx="26" cy="14" r="3" fill="#f8c751"/><path d="M8 28l9-12 7 8 3-3 5 7z" fill="#8609fb"/>`);
const GAL=I(`<rect x="9" y="3" width="28" height="24" rx="3" fill="#5cc8ff" stroke="${N}" stroke-width="2.500"/><rect x="3" y="11" width="29" height="26" rx="3" fill="#fff" stroke="${N}" stroke-width="2.500"/><path d="M7 32l7-10 5 6 3-3 6 7z" fill="#8609fb"/><circle cx="24" cy="18" r="2.500" fill="#f8c751"/>`);
const TRA=I(`<path d="M4 20h9l3 5h8l3-5h9v13a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#f8c751" stroke="${N}" stroke-width="2.500" stroke-linejoin="round"/><path d="M20 3v13M14 11l6 6 6-6" fill="none" stroke="#ef5b41" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
const BAS=I(`<path d="M8 13h24l-2 21a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#aab6e8" stroke="${N}" stroke-width="2.500" stroke-linejoin="round"/><path d="M5 11h30M15 10V5h10v5M16 19v12M24 19v12" fill="none" stroke="${N}" stroke-width="3" stroke-linecap="round"/>`);
const chip=(f,s)=>I(`<path d="M12 2v36M20 2v36M28 2v36M2 12h36M2 20h36M2 28h36" stroke="${N}" stroke-width="3"/><rect x="6" y="6" width="28" height="28" rx="5" fill="${f}" stroke="${N}" stroke-width="2.500"/>${s}`);
const ST=chip('#4fd18b','<path d="M20 10l3 7 7 .6-5.400 4.600 1.700 7.200-6.300-4-6.300 4 1.700-7.200-5.400-4.600 7-.6z" fill="#fff" stroke="#00093c" stroke-width="1.500"/>'),LU=chip('#5cc8ff','<circle cx="20" cy="20" r="8" fill="#fff" stroke="#00093c" stroke-width="2"/>');
const PIX='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 14V-5" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M50 14V-5" stroke="#a313a0" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="-10" r="10" fill="#5cc8ff" stroke="#fff" stroke-width="5"/><circle cx="47" cy="-13" r="3" fill="#fff"/><rect x="22" y="84" width="16" height="14" rx="4" fill="#a313a0"/><rect x="62" y="84" width="16" height="14" rx="4" fill="#a313a0"/><rect x="8" y="10" width="84" height="80" rx="27" fill="#f633ef" stroke="#fff" stroke-width="6"/><path d="M14 73h72a24 24 0 0 1-21 14H35a24 24 0 0 1-21-14z" fill="#c21bbd"/><rect x="27" y="19" width="20" height="7" rx="3.500" fill="#ffb3fb"/><rect x="25" y="36" width="19" height="25" rx="7" fill="#fff"/><rect x="58" y="36" width="19" height="25" rx="7" fill="#fff"/><rect x="33" y="43" width="11" height="15" rx="4" fill="#00093c"/><rect x="66" y="43" width="11" height="15" rx="4" fill="#00093c"/><path d="M43 69q8 7 16 0" fill="none" stroke="#00093c" stroke-width="5" stroke-linecap="round"/></svg>';
const RED='#ef5b41',CRE='#fff6e3',BC={A:'#f8c751',B:'#ff8df9',C:'#5cc8ff'};
const op=t=>`<span class="op">${t.replace(/[ABC]/g,x=>`<i style="background:${BC[x]}">${x}</i>`)}</span>`;
/* ---------- Órdenes: ic dibujo, n nombre, js código, w en palabras ---------- */
const f=n=>`<i class="fn">${n}</i>();`,nu=n=>`<i class="nu">${n}</i>`,kw=n=>`<i class="kw">${n}</i>`;
const K={
0:{ic:ar(0),n:'Derecha',js:f('derecha'),w:'Avanza a la derecha y pinta'},1:{ic:ar(90),n:'Abajo',js:f('abajo'),w:'Baja y pinta'},
2:{ic:ar(180),n:'Izquierda',js:f('izquierda'),w:'Avanza a la izquierda y pinta'},3:{ic:ar(270),n:'Arriba',js:f('arriba'),w:'Sube y pinta'},
4:{ic:TRA,n:'Bandeja',js:f('bandeja'),w:'Manda el mensaje a la bandeja'},5:{ic:BAS,n:'Basura',js:f('basura'),w:'Tira el mensaje a la basura'},6:{ic:GAL,n:'Galería',js:f('galeria'),w:'Guarda la foto en la galería'},
7:{ic:I(lock(8,6,1.25)),n:'¿Candado?'},8:{ic:mail(RED),n:'¿Es rojo?'},
30:{ic:ST,n:'Pieza',js:f('pieza'),w:'Usa la pieza'},31:{ic:LU,n:'Pieza 2',js:f('pieza2'),w:'Usa la pieza 2'}};
const mem=(k,s,n,js,w,to,fn,from)=>K[k]={ic:op(s),n,js,w,to,fn,from};
mem(10,'A +1','sumar 1',`A = A + ${nu(1)};`,'Suma 1 a la caja A','A',b=>b.A+=1);
mem(11,'A +2','sumar 2',`A = A + ${nu(2)};`,'Suma 2 a la caja A','A',b=>b.A+=2);
mem(12,'A +3','sumar 3',`A = A + ${nu(3)};`,'Suma 3 a la caja A','A',b=>b.A+=3);
mem(13,'A −1','restar 1',`A = A - ${nu(1)};`,'Resta 1 a la caja A','A',b=>b.A-=1);
mem(14,'A ×2','doble',`A = A * ${nu(2)};`,'Deja en A el doble de lo que había','A',b=>b.A*=2);
mem(15,'A → B','copiar',`B = A;`,'Copia en B lo que hay en A','B',b=>b.B=b.A,'A');
mem(16,'B → A','copiar',`A = B;`,'Copia en A lo que hay en B','A',b=>b.A=b.B,'B');
mem(17,'A ⊕ B','sumar A en B',`B = B + A;`,'Suma a B lo que hay en A','B',b=>b.B+=b.A,'A');
mem(18,'A → C','copiar',`C = A;`,'Copia en C lo que hay en A','C',b=>b.C=b.A,'A');
mem(20,'B → C','copiar',`C = B;`,'Copia en C lo que hay en B','C',b=>b.C=b.B,'B');
mem(21,'C → A','copiar',`A = C;`,'Copia en A lo que hay en C','A',b=>b.A=b.C,'C');
mem(19,'C → B','copiar',`B = C;`,'Copia en B lo que hay en C','B',b=>b.B=b.C,'C');
K[17].ic=op('A + B').replace('+','<b>+→</b>');
const Q={v:{t:'¿Es virus?',js:'esVirus',w:'es un virus',ic:VIR,f:p=>p==='v'},f:{t:'¿Es foto?',js:'esFoto',w:'es una foto',ic:FOT,f:p=>p==='f'},
7:{t:'¿Tiene candado?',js:'tieneCandado',w:'tiene candado',ic:K[7].ic,f:p=>/l/i.test(p)},8:{t:'¿Es rojo?',js:'esRojo',w:'es rojo',ic:K[8].ic,f:p=>/[LR]/.test(p)}};
/* mensajes: m correo, v virus, f foto; L/l con candado, R/r sin candado (mayúscula = rojo) */
const PK={m:mail(CRE),v:VIR,f:FOT,L:mail(RED,1),l:mail(CRE,1),R:mail(RED),r:mail(CRE)};
/* ---------- Constructores de programas ---------- */
const s=n=>Array.from({length:n},()=>({t:'s'})),F=(...k)=>k.map(x=>({t:'s',f:x})),R=(k,fix)=>({t:'r',k,n:fix||1,fix:!!fix}),IF=(q,fx=[])=>({t:'c',q,fx}),WH=(js,w,ask,fn,k)=>({t:'w',js,w,ask,fn,k});
/* ---------- Niveles ----------
 id fijo (no cambiarlo: guarda el avance) · q frase · p teclas · m programa · z/z2 piezas · a solución por casillero · c veces de cada Repetir
 h pista · w lo aprendido · in explicación al entrar
 Pantalla/Procesador: g dibujo, st partida (los pixeles que faltan salen de ejecutar la solución)
 Red: n mensajes, to destino · Memoria: b cajas, o objetivo */
const V4={v:5,m:4,f:6},CAN={L:4,l:4,R:5,r:5};
const W=[
{n:'Pantalla',ok:'Pantalla reparada',va:'¡Dibujo reparado!',f:'El computador volvió a mostrar imágenes.',ap:['Pasos en orden','Repetir','Repetir dentro de repetir'],si:'Ahora que se ve algo, aparece otro problema: la red quedó abierta y están entrando virus.',d:'Pasos y repeticiones',bg:'#ef5b41',fg:'#00093c',L:[
{id:'p1',g:['.cc.cc.','ccccccc','ccccccc','.ccccc.','..ccc..','...c...'],st:[1,2],q:'Agrega 3 flechas para completar el corazón',p:[0],m:s(3),a:[0,0,0],w:'¡Reparaste el corazón!',h:'Faltan 3 pixeles hacia la derecha: una flecha por cada uno.',
 in:['Así se juega','Cada flecha es una instrucción. Ponlas en orden, aprieta ¡Vamos! y Nodo las sigue una por una, pintando por donde pasa.',['#px',ar(0),ar(0),ar(0)]]},
{id:'p2',g:['.aaaaa.','aaaaaaa','aakakaa','aaaaaaa','akaaaka','akkkkka','.aaaaa.'],st:[1,4],q:'Agrega 4 flechas para devolverle la sonrisa',p:[0,1],m:s(4),a:[1,0,0,0],w:'El orden de los pasos importa',h:'Primero hay que bajar una vez. Después, todo a la derecha.'},
{id:'p3',g:['...c...','..ccc..','.ccccc.','ccccccc','.bbbbb.','.bbkbb.','.bbkbb.'],st:[1,6],q:'Agrega 4 flechas para arreglar la pared',p:[0,1,3],m:s(4),a:[3,3,0,0],w:'Un programa es una lista de pasos',h:'Sube dos veces y después avanza dos.'},
{id:'p4',g:['bbbbbbbb.','baaaaaabb','baaaaaabb','bbbbbbbb.'],st:[1,1],q:'Carga la batería: pon una flecha en la caja',p:[0,1],m:[R(s(1),5)],a:[0],w:'Eso es un bucle: repetir sin escribir de nuevo',h:'Pon la flecha derecha adentro de la caja. La caja la repite 5 veces.',
 in:['La caja de repetir','Todo lo que pongas dentro de esta caja se hace varias veces. Una sola flecha vale por cinco.',[ar(0),'× 5','=',ar(0),ar(0),ar(0),ar(0),ar(0)]]},
{id:'p5',g:['b......','bb.....','bbb....','bbbb...','bbbbb..','bbbbbb.','bbb....'],st:[0,0],q:'Arregla el cursor: ¿qué se repite y cuántas veces?',p:[0,1],m:[R(s(2))],a:[1,0],c:[5],w:'¡El cursor quedó como nuevo!',h:'Es siempre lo mismo: bajar y avanzar. Con el + cambias cuántas veces.',
 in:['Tú eliges cuántas veces','Ahora caben dos flechas en la caja. Con los botones − y + decides cuántas veces se repiten.',[ar(90),ar(0),'×','?']]},
{id:'p6',g:['aaa.....','aaaaaaaa','aaaaaaaa','aaaaaaaa','aaaaaaaa','aaaaaaaa'],st:[0,1],q:'Completa la carpeta: primero una caja, después la otra',p:[0,1],m:[R(s(1)),R(s(1))],a:[0,1],c:[7,4],w:'Dos bucles seguidos',h:'Cuenta los pixeles: 7 hacia la derecha y 4 hacia abajo.'},
{id:'p7',g:['vvvvvv.','vvbbvvv','vvbbvvv','vvvvvvv','vbbbbbv','vbbbbbv','vvvvvvv'],st:[0,3],q:'Arregla el disquete: repite y termina con dos pasos',p:[0,1],m:[R(s(1)),...s(2)],a:[0,1,1],c:[5],w:'Puedes mezclar bucles y pasos sueltos',h:'Son 5 a la derecha. Lo que queda son dos pasos hacia abajo.'},
{id:'p8',g:['...b...','..bbb..','..bsb..','..bbb..','.cbbbc.','ccbbbcc','...a...'],st:[2,1],q:'Baja, cruza y sube: arregla el cohete',p:[0,1,3],m:[R(s(1)),R(s(1)),R(s(1))],a:[1,0,3],c:[4,2,4],w:'¡Listo para despegar!',h:'Baja 4, avanza 2 y sube 4.'},
{id:'p9',g:['sssssss','sbbbbbs','sbbbbbs','sbbbbbs','sssssss'],st:[0,0],q:'Da la vuelta completa a la ventana',p:[0,1,2,3],m:[R(s(1)),R(s(1)),R(s(1)),R(s(1))],a:[0,1,2,3],c:[6,4,6,3],w:'Cuatro bucles, una vuelta entera',h:'Derecha 6, abajo 4, izquierda 6 y arriba 3.'},
{id:'p10',g:['a..a..a','aa.a.aa','aaaaaaa','aaaaaaa','ccccccc'],st:[0,3],q:'Arregla la corona: encuentra lo que se repite',p:[0,1,3],m:[R(s(4))],a:[0,3,0,1],c:[3],w:'Encontraste un patrón. Eso hacen los programadores',h:'Avanza, sube, avanza, baja. Y otra vez lo mismo.'},
{id:'p11',g:['ggg....','ggggg..','ggggggg','ggggggg'],st:[0,0],q:'Completa la escalera: una caja dentro de otra',p:[0,1],m:[R([R(s(1)),...s(1)])],a:[0,1],c:[3,2],w:'Bucles anidados: uno dentro de otro',h:'La caja chica avanza 2. Después se baja 1. Todo eso, 3 veces.',
 in:['Repetir dentro de repetir','La caja chica se completa entera cada vez que la caja grande da una vuelta.',['(',ar(0),'× 2',')',ar(90),'× 3']]},
{id:'p12',g:['sssss','saaas','saaas','ccccc','vvvvv','vvvvv'],st:[0,0],q:'Pinta toda la pantalla, ida y vuelta',p:[0,1,2],m:[R([R(s(1)),...s(1),R(s(1)),...s(1)])],a:[0,1,2,1],c:[3,4,4],w:'¡Pantalla reparada! Así dibuja una pantalla de verdad',h:'4 a la derecha, bajar, 4 a la izquierda, bajar. Todo eso 3 veces.'}]},
{n:'Red',ok:'Red reparada',va:'¡Cada mensaje en su lugar!',f:'Los correos llegan y los virus quedan afuera.',ap:['Si pasa esto…','Si no…','Elegir la pregunta'],si:'Pero el computador se olvida de todo: la memoria tiene los números revueltos.',d:'Decidir con reglas',bg:'#8609fb',fg:'#ffffff',L:[
{id:'r1',n:'mvm',to:V4,q:'Un destino para cada mensaje',p:[4,5],m:s(3),a:[4,5,4],w:'¡Ningún virus entró!',h:'El primero en salir es el que está debajo de Nodo. Es un correo: va a la bandeja.',
 in:['Llegan mensajes','Nodo los atiende de a uno. Arriba hay un cartel que dice dónde va cada cosa: los correos a la bandeja y los virus a la basura.',[PK.m,'→',TRA,'|',VIR,'→',BAS]]},
{id:'r2',n:'mmmmmm',to:V4,q:'Seis correos iguales: usa la caja de repetir',p:[4,5],m:[R(s(1),6)],a:[4],w:'Una orden, seis correos',h:'Todos son correos. ¿Dónde van los correos?'},
{id:'r3',n:'mvmmv',to:V4,q:'¿Y si es virus? Completa la regla',p:[4,5],m:[R([IF(['v'],[null,4])],5)],a:[5,4],w:'Tu primera regla: si pasa esto, haz esto otro',h:'Los correos ya están listos. Solo falta decir qué hacer con un virus.',
 in:['Nodo aprende a decidir','Con cada mensaje, Nodo se hace una pregunta: ¿es virus? Si la respuesta es sí, hace una cosa. Si no, hace la otra.',['¿',VIR,'?','Sí →',BAS,'No →',TRA]]},
{id:'r4',n:'mmvmvvmv',to:V4,q:'Ahora arma la regla completa',p:[4,5],m:[R([IF(['v'])],8)],a:[5,4],w:'Una regla sirve para mil mensajes',h:'Si es virus, a la basura. Si no es virus, es un correo.'},
{id:'r5',n:'fmfmmf',to:V4,q:'Hoy no hay virus, pero sí fotos',p:[4,5,6],m:[R([IF(['f'])],6)],a:[6,4],w:'La pregunta cambia, la idea es la misma',h:'Si es foto, a la galería. Si no, a la bandeja.'},
{id:'r6',n:'mfvfmvf',to:V4,q:'Correos, fotos y virus, todo mezclado',p:[4,5,6],m:[R([IF(['v','f'])],7)],a:[5,6,4],w:'Dos preguntas, tres caminos',h:'Completa de a uno: virus a la basura, foto a la galería, y lo que sobra es correo.',
 in:['Dos preguntas seguidas','Primero Nodo pregunta si es virus. Si no lo es, pregunta si es foto. Y si tampoco es foto, hace lo último.',['¿',VIR,'?','→','¿',FOT,'?','→','si no…']]},
{id:'r7',n:'LrlRr',to:CAN,q:'Con candado es seguro. Sin candado, no',p:[4,5],m:[R([IF([7])],5)],a:[4,5],w:'El candado manda',h:'Mira el cartel de arriba: los que tienen candado van a la bandeja.',
 in:['Sobres con candado','Un sobre con candado es seguro y va a la bandeja. Uno sin candado puede ser una trampa y va a la basura. El color no importa.',[PK.L,PK.l,'→',TRA,'|',PK.R,PK.r,'→',BAS]]},
{id:'r8',n:'LrRlLRr',to:CAN,q:'Ahora la pregunta la eliges tú',p:[7,8,4,5],m:[R([IF(['?'])],7)],a:[7,4,5],w:'Elegir bien la pregunta es la mitad del programa',h:'En la bandeja hay sobres rojos y blancos, pero todos tienen candado. Entonces hay que preguntar por el candado.',
 in:['¿Qué hay que preguntar?','Es igual que recién, pero ahora falta la pregunta. Tienes dos: ¿tiene candado? o ¿es rojo? Mira el cartel y busca qué tienen en común los que van a la bandeja.',[K[7].ic,'o',K[8].ic,'?']]},
{id:'r9',n:'RlLrRl',to:{L:4,R:4,l:5,r:5},q:'Cambió la regla. Mira bien el cartel',p:[7,8,4,5],m:[R([IF(['?'])],6)],a:[8,4,5],w:'Mismos sobres, otra pregunta',h:'Hoy a la bandeja van todos los rojos, tengan candado o no.'},
{id:'r10',n:'LvrlRvl',to:{...CAN,v:5},q:'Virus y sobres sospechosos, todo junto',p:[7,8,4,5],m:[R([IF(['v','?'])],7)],a:[7,5,4,5],w:'¡Red reparada! Nada malo puede entrar',h:'Virus: basura. Después pregunta por el candado: sí a la bandeja, no a la basura.'}]},
{n:'Memoria',ok:'Memoria reparada',va:'¡Número correcto!',f:'El computador volvió a recordar.',ap:['Variables','Copiar e intercambiar','Acumular','Repetir mientras…'],si:'Falta una sola parte: el procesador, el cerebro que hace funcionar todo.',d:'Guardar y cambiar números',bg:'#ff9bf9',fg:'#00093c',L:[
{id:'m1',b:{A:0},o:{A:3},q:'Deja un 3 en la caja A',p:[10],m:s(3),a:[10,10,10],w:'Eso es una variable: una caja que guarda un valor',h:'La caja tiene 0. Cada tecla le suma 1.',
 in:['Cajas que recuerdan','La memoria guarda números en cajas, y cada caja tiene un nombre. Esta se llama A y tiene un 0. Tienes que dejarla con un 3.',[op('A'),'= 0','→',op('A'),'= 3']]},
{id:'m2',b:{A:2},o:{A:7},q:'De 2 a 7 en solo dos pasos',p:[10,11,12],m:s(2),a:[12,11],w:'La caja recuerda lo que ya tenía',h:'Faltan 5. ¿Qué dos teclas suman 5?'},
{id:'m3',b:{A:5},o:{A:2},q:'Ahora hay que bajar',p:[10,13],m:[R(s(1))],a:[13],c:[3],w:'Así funciona una cuenta regresiva',h:'De 5 a 2 hay que restar 1, tres veces.'},
{id:'m4',b:{A:1},o:{A:4},q:'Sumar y duplicar: ¿cuál va primero?',p:[10,14],m:s(2),a:[10,14],w:'Las mismas órdenes en otro orden dan otro resultado',h:'Prueba: 1 + 1 es 2, y el doble de 2 es…'},
{id:'m5',b:{A:1},o:{A:16},q:'Haz crecer el número muy rápido',p:[10,14],m:[R(s(1))],a:[14],c:[4],w:'Duplicando se llega lejos en pocos pasos',h:'1, 2, 4, 8, 16. ¿Cuántas veces se duplicó?'},
{id:'m6',b:{A:7,B:0},o:{A:8,B:7},q:'Guarda una copia antes de cambiar',p:[10,15,16],m:s(2),a:[15,10],w:'Copiar no borra el original',h:'Primero copia A en B. Después súmale 1 a A.',
 in:['Dos cajas','Puedes copiar el número de una caja a otra. La primera no pierde nada, pero lo que había en la segunda se borra.',[op('A → B'),'copia A en B']]},
{id:'m7',b:{A:3,B:0},o:{B:12},q:'Suma A dentro de B, varias veces',p:[15,17],m:[R(s(1))],a:[17],c:[4],w:'¡Acabas de multiplicar 3 × 4 con puras sumas!',h:'3, 6, 9, 12. Cuenta cuántos pasos son.'},
{id:'m8',b:{A:4,B:9,C:0},o:{A:9,B:4},q:'Intercambia los números de A y B',p:[18,16,19],m:s(3),a:[18,16,19],w:'Este truco lo usan los programadores todos los días',h:'Si copias B en A altiro, pierdes el 4. Primero guárdalo en C.',
 in:['Cambiar de lugar','Imagina dos vasos llenos y uno vacío. Para intercambiarlos, primero pasas uno al vaso vacío. La caja C es tu vaso vacío.',[op('A'),'⇄',op('B'),'usando',op('C')]]},
{id:'m9',b:{A:0,B:0},o:{B:10},q:'Suma 1 + 2 + 3 + 4',p:[10,17],m:[R(s(2))],a:[10,17],c:[4],w:'Una caja cuenta y la otra acumula',h:'En cada vuelta: A crece en 1 y después se suma en B.'},
{id:'m10',b:{A:1},o:{A:10},q:'Repite mientras A sea menor que 10',p:[10,11,12],m:[WH('A &lt; '+nu(10),'A sea menor que 10',b=>`A es ${b.A}. ¿Es menor que 10?`,b=>b.A<10,s(1))],a:[12],w:'¡Memoria reparada! Ese bucle sabe solo cuándo parar',h:'Sumando de a 2 te pasas a 11. ¿Y de a 3?',
 in:['Repetir hasta que…','A veces no sabes cuántas vueltas son. Esta caja pregunta antes de cada vuelta: ¿A es menor que 10? Mientras sea que sí, sigue.',['¿',op('A'),'< 10 ?','Sí → otra vuelta']]}]},
{n:'Procesador',ok:'Procesador reparado',va:'¡Dibujo reparado!',f:'Pantalla, red, memoria y procesador: todo funciona otra vez. Nodo lo hizo con tus instrucciones.',ap:['Pasos','Bucles','Condiciones','Variables','Funciones','Recursión'],d:'Piezas que se reutilizan',bg:'#00093c',fg:'#fff6e3',L:[
{id:'c1',g:['......g','......g','....ggg','..ggggg','ggggggg'],st:[0,4],q:'Usa la pieza tres veces',p:[30],m:s(3),z:F(0,0,3),a:[30,30,30,0,0,3],w:'Eso es una función: muchos pasos con un solo nombre',h:'La pieza ya sabe hacer un escalón. Hay tres escalones.',
 in:['Las piezas','Una pieza guarda varios pasos adentro. Cada vez que la usas, los hace todos. Esta ya viene armada.',[ST,'=',ar(0),ar(0),ar(270)]]},
{id:'c2',g:['...aaa','...aa.','..aaa.','.aaaa.','..aa..','..a...','.aa...','.a....'],st:[4,0],q:'Ahora arma tú la pieza',p:[0,1,2],m:F(30,30,30),z:s(3),a:[30,30,30,1,1,2],w:'Armas una vez, usas muchas',h:'El rayo hace tres veces lo mismo: bajar, bajar, izquierda.'},
{id:'c3',g:['..bb..','.bbbb.','bbbbbb','bbbbbb'],st:[1,2],q:'Arma la pieza y úsala dos veces',p:[0,1,3,30],m:s(3),z:s(3),a:[30,0,30,3,0,1],w:'Una pieza se puede mezclar con pasos sueltos',h:'La pieza sube, avanza y baja. En el programa: pieza, derecha, pieza.'},
{id:'c4',g:['.....ss','...ssss','.ssssss','sssssss'],st:[0,3],q:'Repite la pieza y sube la señal',p:[0,1,3,30],m:[R(s(1))],z:s(3),a:[30,0,3,0],c:[3],w:'Bucle y función trabajando juntos',h:'Pieza: derecha, arriba, derecha. Repítela 3 veces.'},
{id:'c5',g:['bbbbbb','bbbbbb','vvvvvv'],st:[0,0],q:'Los dientes del teclado',p:[0,1,3,30],m:[R(s(2))],z:s(3),a:[30,0,1,0,3],c:[3],w:'Un problema grande, partido en pedazos chicos',h:'Pieza: abajo, derecha, arriba. Después de cada pieza, un paso a la derecha.'},
{id:'c6',g:['vvvvv','vaaav','vaaav','vvvvv'],st:[0,0],q:'Dos piezas: una va y la otra vuelve',p:[0,1,2,30,31],m:s(4),z:[R(s(1)),...s(1)],z2:[R(s(1)),...s(1)],a:[30,31,30,31,0,1,2,1],c:[4,4],w:'Cada pieza tiene un solo trabajo, y lo hace bien',h:'La estrella avanza 4 a la derecha y baja. La otra avanza 4 a la izquierda y baja. Altérnalas.'},
{id:'c7',rec:1,g:['cc...','ccc..','cccc.','ccccc','ccccc','cccc.','ccc..','cc...'],st:[0,0],q:'¿Y si la pieza se usa a sí misma?',p:[0,1,30],m:F(30),z:s(3),a:[30,0,1,30],w:'Recursión: una función que se llama a sí misma',h:'Derecha, abajo, y en el último espacio pon la misma pieza.',
 in:['Una pieza dentro de sí misma','No hay caja de repetir. Pero si el último paso de la pieza es la misma pieza, empieza de nuevo. Y se detiene cuando el dibujo está listo.',[ST,'=',ar(0),ar(90),ST]]},
{id:'c8',rec:1,g:['sssssssss','sssssssss','skkssskks','skkssskks','sssssssss','ssaaaaass','sssssssss'],st:[0,1],q:'La última reparación. ¿Quién será?',p:[0,1,3,30],m:F(30),z:s(5),a:[30,0,3,0,1,30],w:'¡Un robot! Y lo programaste tú',h:'Avanza, sube, avanza, baja… y otra vez la pieza.'}]}
];
/* ---------- Desafíos: uno por nivel, misma idea con otra solución. Solo lo que cambia respecto del nivel ---------- */
const DE={
p1:{g:['aaaaaaa','a.aaa.a','aaaaaaa','..aaa..','...a...','.aaaaa.'],st:[5,0],q:'Completa la copa',p:[0,2],a:[2,2,2]},
p2:{g:['...g...','..ggg..','.ggggg.','ggggggg','...c...','...c...'],st:[3,0],q:'Completa el pino',p:[0,1,2],a:[1,0,1,0]},
p3:{g:['bbbbb..','bbbbbbb','bbbbb.b','bbbbbbb','bbbbb..'],st:[4,3],q:'Ponle el asa a la taza',p:[0,1,2,3],a:[0,0,3,3]},
p4:{g:['.b.','bbb','aaa','aaa','aaa','aaa','aaa','ccc'],st:[1,7],q:'Completa el lápiz',p:[0,1,3],m:[R(s(1),6)],a:[3]},
p5:{g:['.....b.','....bb.','...bbb.','..bbbb.','.bbbbb.','ccccccc','.ccccc.'],st:[5,0],q:'Arregla la vela del velero',p:[0,1,2],a:[1,2],c:[4]},
p6:{g:['.vvv...','.vvv...','.vvv...','.vvv...','.vvvvv.','.vvvvvv','.bbbbbb'],st:[2,0],q:'Completa la bota',p:[0,1,2],a:[1,0],c:[5,4]},
p7:{g:['..ccc..','.ccccc.','ccccccc','...b...','...b...','...bb..','...bb..'],st:[3,2],q:'Ponle el mango al paraguas',p:[0,1,2,3],a:[1,0,3],c:[4]},
p8:{g:['bb...bb','cc...cc','cc...cc','cc...cc','ccccccc','.ccccc.'],st:[6,0],q:'Arregla el imán',p:[0,1,2,3],a:[1,2,3],c:[4,6,4]},
p9:{g:['cccccc','cbbbbc','cbssbc','cbssbc','cbbbbc','cccccc'],st:[5,5],q:'Completa el marco del cuadro',p:[0,1,2,3],a:[2,3,0,1],c:[5,5,5,4]},
p10:{g:['.ss.','ssss','ssss','ssss','ssss','ssss','ssss','vvvv'],st:[1,0],q:'Repara el edificio',p:[0,1,2,3],a:[1,0,1,2],c:[3]},
p11:{g:['...cccc','ccccccc','ccccccc','.bb.bb.'],st:[6,0],q:'Arregla la camioneta',p:[0,1,2],a:[2,1],c:[2,3]},
p12:{g:['ssbbbb','ssbbbb','cccccc','cccccc'],st:[0,0],q:'Pinta la bandera entera',p:[0,1,2,3],a:[1,0,3,0],c:[3,3,3]},
r1:{n:'vmmvm',q:'Un destino para cada mensaje',m:s(5),a:[5,4,4,5,4]},
r2:{n:'vvvvvvv',q:'Siete mensajes iguales',a:[5]},
r3:{n:'vmvvmm',q:'Ahora falta la otra mitad de la regla',m:[R([IF(['v'],[5,null])],6)],a:[5,4]},
r4:{n:'fvffvvf',q:'Fotos y virus. Ojo con la pregunta',m:[R([IF(['f'])],7)],p:[4,5,6],a:[6,5]},
r5:{n:'vfvvff',q:'Los mismos mensajes, otra pregunta',m:[R([IF(['v'])],6)],a:[5,6]},
r6:{n:'fmvvmfmf',q:'Las preguntas vienen en otro orden',m:[R([IF(['f','v'])],8)],a:[6,5,4]},
r7:{n:'RlLrRr',to:{L:5,R:5,l:4,r:4},q:'Hoy importa el color. Mira el cartel',m:[R([IF([8])],6)],a:[5,4]},
r8:{n:'lRrLlRr',to:{L:5,l:5,R:4,r:4},q:'El cartel cambió. Elige bien la pregunta',a:[7,5,4]},
r9:{n:'rLlRrL',to:{L:5,R:5,l:4,r:4},q:'Otro cartel, otra regla',a:[8,5,4]},
r10:{n:'RvlrLvRl',to:{v:5,L:4,R:4,l:5,r:5},q:'Virus y sobres con regla nueva',m:[R([IF(['v','?'])],8)],a:[8,5,4,5]},
m1:{b:{A:4},o:{A:1},q:'Deja un 1 en la caja A',p:[10,13],a:[13,13,13]},
m2:{b:{A:3},o:{A:8},q:'De 3 a 8 en solo dos pasos',p:[10,11,14],a:[14,11]},
m3:{b:{A:1},o:{A:9},q:'De 1 a 9 con una caja de repetir',p:[10,11,13],a:[11],c:[4]},
m4:{b:{A:2},o:{A:9},q:'De 2 a 9 en tres pasos',m:s(3),a:[14,14,10]},
m5:{b:{A:3},o:{A:24},q:'De 3 a 24 en pocas vueltas',a:[14],c:[3]},
m6:{b:{A:5,B:9},o:{A:10,B:9},q:'Llega a 10 sin perder el 9',a:[16,10]},
m7:{b:{A:2,B:1},o:{B:11},q:'Esta vez B no parte en cero',a:[17],c:[5]},
m8:{b:{A:7,B:2,C:0},o:{A:2,B:7},q:'Intercambia A y B por otro camino',p:[15,21,20],a:[20,15,21]},
m9:{b:{A:0,B:0},o:{B:12},q:'Suma 2 + 4 + 6',p:[10,11,17],a:[11,17],c:[3]},
m10:{b:{A:3},o:{A:24},q:'Pasa de 20 y termina justo en 24',p:[10,11,14],m:[WH('A &lt; '+nu(20),'A sea menor que 20',b=>`A es ${b.A}. ¿Es menor que 20?`,b=>b.A<20,s(1))],a:[14]},
c1:{g:['aaa....','aaaaa..','aaaaaaa','c.....c'],st:[0,0],q:'Completa el resbalín',p:[30],z:F(0,0,1),a:[30,30,30,0,0,1]},
c2:{g:['...ggg','...gg.','..cc..','..cc..','.ccc..','.cc...','.cc...','.c....'],st:[1,7],q:'Arma la pieza de la zanahoria',p:[0,1,2,3],a:[30,30,30,3,3,0]},
c3:{g:['.cc.','cccc','aaaa','.aa.'],st:[1,0],q:'Completa el helado',p:[0,1,2,30],a:[30,1,30,0,1,2]},
c4:{g:['c....','aa...','aa...','aaa..','.aa..','.aaaa','..aaa'],st:[0,0],q:'Arregla el plátano',p:[0,1,2,30],a:[30,1,0,1],c:[3]},
c5:{g:['bkbkbkbk','bbbbbbbb','cccccccc'],st:[0,1],q:'Repara el piano',p:[0,1,2,3,30],a:[30,0,3,0,1],c:[4]},
c6:{g:['cccc','cssc','cssc','cssc','cccc','caac'],st:[0,0],q:'Pinta la radio con dos piezas',p:[0,1,3,30,31],a:[30,31,30,31,1,0,3,0],c:[5,5]},
c7:{g:['...vv','..vvv','.vvvv','vvvvv','vvvvv','.vvvv','..vvv','...vv'],st:[4,0],q:'Arregla el botón de retroceder',p:[0,1,2,30],a:[30,2,1,30]},
c8:{g:['ccccccccc','ccccccccc','ckkkkkkkc','ckskkkskc','ckkssskkc','ccccccccc','...ccc...'],st:[0,0],q:'El último desafío: enciende el computador',p:[0,1,2,3,30],a:[30,1,0,3,0,30]}};
const LV=[];W.forEach((w,i)=>w.L.forEach((l,j)=>{l.wi=i;l.j=j;LV.push(l)}));
const copia=x=>x&&x.map(n=>({...n,...(n.k?{k:copia(n.k)}:{})}));
const LD=LV.map(l=>{const d={...l,c:undefined,...DE[l.id],id:l.id+'*',de:l,in:null};for(const k of['m','z','z2'])d[k]=copia(d[k]);if(d.n)d.m.forEach(n=>{if(n.fix)n.n=d.n.length});return d});
const ALL=[...LV,...LD];
let nid=0;
for(const l of ALL){l.k=[];l.fx=[];l.pc=[];l.rn=[];
 const go=(x,pc)=>x.forEach(n=>{n.id=nid++;const add=(k,fx)=>{l.k.push(k);l.fx.push(fx??null);l.pc.push(pc);return l.k.length-1};
  if(n.t==='s')n.i=add('s',n.f);
  else if(n.t==='c'){n.qi=n.q.map(q=>q==='?'?add('q'):-1);n.o=n.q.map((_,j)=>add('s',n.fx[j]));n.o.push(add('s',n.fx[n.q.length]))}
  else{if(n.t==='r'){n.r=l.rn.length;l.rn.push(n.n)}go(n.k,pc)}});
 go(l.m,0);if(l.z)go(l.z,1);if(l.z2)go(l.z2,2);
 // recuento de "veces" de la solución
 l.sc=l.rn.map(x=>x);let e=0;const cc=x=>x.forEach(n=>{if(n.t==='r'&&!n.fix)l.sc[n.r]=l.c[e++];if(n.k)cc(n.k)});cc([...l.m,...(l.z||[]),...(l.z2||[])]);
}
/* ---------- Motor puro ---------- */
class Stop extends Error{}
const init=l=>l.g?{x:l.st[0],y:l.st[1],left:new Set(l.mis||[])}:l.n?{q:0}:{b:{...l.b}};
const at=(l,x,y)=>{const c=l.g[y]?.[x];return!c||c==='.'?'':c};
function*exec(l,v,c,w,list=l.m,d=0){
 for(const n of list){
  if(n.t==='r'){const T=n.fix?n.n:c[n.r];for(let j=1;j<=T;j++){yield{t:'r',r:n.r,j,T,key:'r'+n.id};yield*exec(l,v,c,w,n.k,d)}}
  else if(n.t==='w'){let g=0;for(;;){const y=n.fn(w.b);yield{t:'q',key:'r'+n.id,txt:n.ask(w.b)+(y?' Sí':' No')};if(!y)break;if(++g>30)throw new Stop('¡Esto no termina nunca!');yield*exec(l,v,c,w,n.k,d)}}
  else if(n.t==='c'){let hit=n.q.length;for(let j=0;j<n.q.length;j++){const q=Q[n.q[j]==='?'?v[n.qi[j]]:n.q[j]],y=q.f(l.n[w.q]);yield{t:'q',key:'c'+n.id+'_'+j,txt:q.t+(y?' Sí':' No')};if(y){hit=j;break}}
   const i=n.o[hit];if(v[i]!=null)yield{t:'a',k:v[i],i,key:'s'+i}}
  else{const k=v[n.i];if(k==null)continue;
   if(k>=30){if(d>40)throw new Stop('La pieza no termina nunca');yield{t:'call',i:n.i,key:'s'+n.i};yield*exec(l,v,c,w,k===30?l.z:l.z2,d+1)}
   else yield{t:'a',k,i:n.i,key:'s'+n.i}}}}
function apply(l,w,k){
 if(l.g){w.x+=[1,0,-1,0][k];w.y+=[0,1,0,-1][k];if(!at(l,w.x,w.y))return{err:'¡Ups! Pinté fuera del dibujo'};const n=w.left.delete(w.x+','+w.y);return{n,done:!w.left.size}}
 if(l.n){const p=l.n[w.q],t=l.to[p];if(t!==k)return{err:k===6?'Eso no era una foto':t===6?'Las fotos van a la galería':k===5?'¡Ese mensaje era bueno! Mira el cartel':p==='v'?'¡Se coló un virus!':'Ese no podía pasar. Mira el cartel'};w.q++;return{done:w.q>=l.n.length}}
 K[k].fn(w.b);return{}}
const memOk=(l,w)=>Object.keys(l.o).every(x=>w.b[x]===l.o[x]);
for(const l of ALL)if(l.g){const w=init(l),m=new Set();let bad=0;w.left.add('no');const it=exec(l,l.a,l.sc,w);let n=0;
 // la recursión se corta al salir del dibujo
 for(const e of it){if(e.t!=='a')continue;if(apply(l,w,e.k).err){bad=1;break}m.add(w.x+','+w.y);if(++n>200)break}
 m.delete(l.st.join(','));l.mis=[...m];l.bad=bad}
function solve(l,v,c){const w=init(l),tr=[];try{for(const e of exec(l,v,c,w)){tr.push(e);if(e.t==='a'){const r=apply(l,w,e.k);if(r.err)return{tr};if(r.done)return{ok:1,tr}}}}catch(e){if(!(e instanceof Stop))throw e;return{tr}}return{ok:!!l.b&&memOk(l,w),tr}}
/* ---------- Estado ---------- */
let st={l:'p1',ok:{},v:{},c:{},seen:{},mute:0},view='map',sel=null,run=0,bad=-1,on=-1,lp={},w=null,txt='',tone='',er='',probo=0,tok=0,G={};
const KEY='pixel-v2',L=()=>ALL.find(x=>x.id===st.l)||LV[0],base=()=>L().de||L(),idx=()=>LV.indexOf(base());
const V=()=>st.v[st.l]??=[...L().fx],C=()=>st.c[st.l]??=[...L().rn];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}},wait=ms=>new Promise(r=>setTimeout(r,ms));
const next=()=>sel??V().indexOf(null);
let AC;const beep=(...n)=>{if(st.mute)return;try{AC??=new AudioContext();n.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.09;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.14)})}catch{}};
/* ---------- Escena ---------- */
function scene(){const l=L(),m=$('mp'),X=$('bd').clientWidth,H=$('bd').clientHeight;m.className=l.g?'':'net';
 if(l.g){const a=l.g[0].length,h=l.g.length,z=Math.floor(Math.max(18,Math.min(74,X/a,H/(h+.2))));G={z};m.style.cssText=`--s0:${z}px;width:${a*z}px;height:${h*z}px`;
  m.innerHTML=l.g.map((r,y)=>[...r].map((c,x)=>c==='.'?'':`<div class="x${w.left.has(x+','+y)?' mis':''}" id="c${x}_${y}" style="left:${x*z}px;top:${y*z}px;--cc:var(--${c==='k'?'s':c});background:var(--${c})"></div>`).join('')).join('')+`<div id="pu"><div>${PIX}</div></div>`;put()}
 else if(l.n){const bs=[4,6,5].filter(k=>[...l.n].some(p=>l.to[p]===k)||l.p.includes(k)),y0=46,h=H-y0,z=Math.floor(Math.max(28,Math.min(70,X/9,h/3))),b=Math.min(z*1.25,h/bs.length-8);
  G={z,cy:y0+h/2-z*.25,px:X*.56,bx:X-b-10,by:i=>y0+h*(i+.5)/bs.length-b/2,bs,b};m.style.cssText=`--s0:${z}px`;
  const kinds=[...new Set(l.n)];
  m.innerHTML=`<div class="leg">${bs.filter(k=>kinds.some(p=>l.to[p]===k)).map(k=>`<span>${kinds.filter(p=>l.to[p]===k).map(p=>`<i>${PK[p]}</i>`).join('')}→<i>${K[k].ic}</i></span>`).join('')}</div><div class="wire" style="left:0;top:${G.cy+z}px;width:${G.px+z/2}px"></div>`+bs.map((k,i)=>`<div class="bin" id="b${k}" style="left:${G.bx}px;width:${b}px;height:${b}px;top:${G.by(i)}px">${K[k].ic}</div>`).join('')+[...l.n].map((c,i)=>`<div class="pk" id="p${i}">${PK[c]}</div>`).join('')+`<div id="pu" style="left:${G.px}px;top:${G.cy-z*.95}px"><div>${PIX}</div></div>`;line()}
 else{const ks=Object.keys(l.b),z=Math.floor(Math.min(140,X/(ks.length*1.35+.2),H*.42)),gap=z*.35,x0=(X-ks.length*z-(ks.length-1)*gap)/2,y=H*.5-z*.32;
  G={z,y,x:k=>x0+ks.indexOf(k)*(z+gap)};m.style.cssText=`--s0:${z*.55}px`;
  m.innerHTML=ks.map(k=>`<div class="bo" id="x${k}" style="--t:${BC[k]};left:${G.x(k)}px;top:${y}px;width:${z}px;height:${z}px;font-size:${z*.5}px"><u>${k}</u><span>${w.b[k]}</span>${k in l.o?`<em>Meta: <b>${l.o[k]}</b></em>`:''}</div>`).join('')+`<div id="pu"><div>${PIX}</div></div>`;boxes();stand(ks[0])}}
const stand=k=>{const p=$('pu');p.style.left=G.x(k)+G.z*.225+'px';p.style.top=G.y-G.z*.55-14+'px'};
function boxes(){const l=L();for(const k in w.b){const e=$('x'+k);e.querySelector('span').textContent=w.b[k];e.classList.toggle('good',k in l.o&&l.o[k]===w.b[k])}}
function line(){const n=L().n.length,gap=Math.min(G.z*1.12,(G.px-G.z*.3)/Math.max(1,n-1));for(let i=w.q;i<n;i++){const e=$('p'+i);e.style.left=(i===w.q?G.px:G.px-G.z*.25-(i-w.q)*gap)+'px';e.style.top=G.cy+'px';e.style.zIndex=30-i}}
function put(c){const p=$('pu');if(L().g){p.style.left=w.x*G.z+'px';p.style.top=w.y*G.z+'px'}p.className='';if(c){void p.offsetWidth;p.className=c}}
function party(){const m=$('sc'),c=['#f8c751','#ef5b41','#f633ef','#5cc8ff','#fff'];for(let i=0;i<34;i++){const e=document.createElement('div'),a=i/34*6.28,r=120+i*37%170;e.className='cf';e.style.cssText=`left:50%;top:52%;background:${c[i%5]};--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px`;m.append(e);setTimeout(()=>e.remove(),1200)}}
/* ---------- El computador: cada mundo terminado repara una parte ---------- */
const listo=i=>W[i].L.every(l=>st.ok[l.id]);
function pc(on,nw=-1){const [P,R,M,C]=on,c=(o,x)=>o?x:'#8d94b8',g=(i,x)=>`<g class="pt${nw===i?' nu':''}">${x}</g>`,all=on.every(Boolean);
 return`<svg viewBox="0 0 330 236" aria-hidden="true"><ellipse cx="165" cy="224" rx="150" ry="9" fill="#0002"/><path d="M92 170h50l8 44H84z" fill="#c43f28"/><rect x="66" y="208" width="102" height="12" rx="6" fill="#c43f28"/>
 <rect x="12" y="34" width="210" height="146" rx="20" fill="#ef5b41"/><path d="M12 150v10a20 20 0 0 0 20 20h170a20 20 0 0 0 20-20v-10a20 20 0 0 1-20 16H32a20 20 0 0 1-20-16z" fill="#c43f28"/>
 ${g(0,`<rect x="26" y="48" width="182" height="104" rx="11" fill="${P?'#17267c':'#3a3f55'}"/>${P?`<g transform="translate(${all?85:87} ${all?74:75}) scale(${all?.66:.6})">${PIX.replace(/<svg[^>]*>|<\/svg>/g,'')}</g>${all?'<g fill="#f8c751"><rect x="46" y="66" width="10" height="10" rx="2"/><rect x="60" y="116" width="8" height="8" rx="2"/><rect x="178" y="70" width="8" height="8" rx="2"/><rect x="170" y="118" width="11" height="11" rx="2"/></g><g fill="#5cc8ff"><rect x="66" y="84" width="7" height="7" rx="2"/><rect x="184" y="96" width="7" height="7" rx="2"/></g>':''}`:'<path d="M112 48l-14 34 24 10-18 30 12 30M122 92l34-16 18 10M104 122l-34 8" fill="none" stroke="#aab0c8" stroke-width="3.500" stroke-linejoin="round"/>'}`)}
 <rect x="238" y="56" width="80" height="164" rx="14" fill="#ef5b41"/><path d="M238 200v6a14 14 0 0 0 14 14h52a14 14 0 0 0 14-14v-6a14 14 0 0 1-14 10h-52a14 14 0 0 1-14-10z" fill="#c43f28"/><rect x="247" y="66" width="62" height="126" rx="8" fill="#00093c"/>
 ${g(1,`<path d="M278 56V38" stroke="#c43f28" stroke-width="7" stroke-linecap="round"/><circle cx="278" cy="34" r="7" fill="${c(R,'#5cc8ff')}"/><path d="M262 24a20 20 0 0 1 32 0M250 14a35 35 0 0 1 56 0" fill="none" stroke="${c(R,'#5cc8ff')}" stroke-width="7" stroke-linecap="round"/>${R?'':'<path d="M302 24l16 16M318 24l-16 16" stroke="#ff5a45" stroke-width="7" stroke-linecap="round"/>'}`)}
 ${g(2,[0,1,2].map(i=>`<g transform="translate(${255+i*17} 76)${M||i!==1?'':' rotate(13 6 20)'}"><rect width="12" height="42" rx="3" fill="${c(M,'#ff8df9')}"/><rect x="3" y="6" width="6" height="8" fill="${M?'#fff':'#5b6284'}"/><rect x="3" y="18" width="6" height="8" fill="${M?'#fff':'#5b6284'}"/></g>`).join(''))}
 ${g(3,`<path d="M264 134v48M278 134v48M292 134v48M254 144h48M254 158h48M254 172h48" stroke="${c(C,'#f8c751')}" stroke-width="4"/><rect x="259" y="139" width="38" height="38" rx="6" fill="${c(C,'#4fd18b')}"/><path d="M278 146l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="${C?'#fff':'#5b6284'}"/>`)}
 <circle cx="278" cy="205" r="0" fill="#fff"/><rect x="186" y="161" width="24" height="7" rx="3.500" fill="${all?'#7dffb0':'#ffe08a'}"/></svg>`}
function lluvia(){const c=['#f8c751','#ef5b41','#f633ef','#5cc8ff','#8609fb','#4fd18b'],m=$('md');for(let i=0;i<70;i++){const e=document.createElement('div');e.className='ll';e.style.cssText=`left:${i*61%100}%;background:${c[i%6]};animation-delay:${i*37%900}ms;--r:${i*97%720-360}deg;--w:${i*53%120-60}px`;m.append(e);setTimeout(()=>e.remove(),4200)}}
async function fiesta(i){const x=W[i],me=tok,on=W.map((_,k)=>listo(k)),all=on.every(Boolean),an=on.map((o,k)=>o&&k!==i);
 modal(`<div class="card fin"><div class="pcf">${pc(an)}</div><h2>${all?'¡Computador reparado!':`¡${x.ok}!`}</h2><p>${all?W[3].f:x.f}</p><div class="ya"><b>${all?'Aprendiste las bases de la programación':'Ya aprendiste'}</b>${(all?W[3]:x).ap.map(a=>DEAP[a]?`<button data-co="${DEAP[a]}">${a}</button>`:`<span>${a}</span>`).join('')}</div>${all||!x.si?'':`<p class="sg">${x.si}</p>`}<div class="row">${all?'<button class="big" data-go="map">Ver mi computador</button>':i<3?`<button class="big" data-go="${W[i+1].L[0].id}">Reparar ${i===2?'el procesador':'la '+W[i+1].n.toLowerCase()}</button>`:'<button class="big" data-go="map">Ir al mapa</button>'}<button class="alt" data-x>Quedarme aquí</button></div></div>`);
 lluvia();beep(523,659,784,659,784,1047,1319);await wait(800);const f=$('md').querySelector('.pcf');if(me===tok&&f){f.innerHTML=pc(on,i);beep(784,1047,1568)}}
/* ---------- Panel ---------- */
// Los pasos van numerados; las reglas de Red no, porque no se leen en orden.
const num=i=>!L().n||base().id==='r1'?i+1:0;
const STAR='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#f8c751" stroke="#00093c" stroke-width="3" stroke-linejoin="round"/></svg>';
const HAND='<i class="hand"><svg viewBox="0 0 40 40"><path d="M13 20V6a3.500 3.500 0 0 1 7 0v10l11 3c3 1 4 3 3.500 6L32 36H17L7 25c-2-3 1-6 4-4z" fill="#fff" stroke="#00093c" stroke-width="2.500" stroke-linejoin="round"/></svg></i>';
const REC='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M32 21a12 12 0 1 1-4-9" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M31 3v12H19z" fill="currentColor"/></svg>';
const guia=()=>{const l=L();if(l.id!=='p1'||st.ok.p1||run)return'';const k=V().filter(x=>x==null).length;return k===3?'Toca esta flecha: es una instrucción para Nodo':k?`¡Bien! Cada toque agrega una instrucción. ${k===1?'Falta 1':'Faltan '+k}`:'Listas las tres. Ahora aprieta ¡Vamos!'};
// Cómo corregir se explica solo tras un intento fallido con todo puesto: antes, suena a que ya hay un error.
const info=()=>{const l=L(),g=guia(),fix=probo&&!V().includes(null);$('inf').innerHTML=tone==='no'?`<span class="no">${er}</span>${fix?'<span>Para cambiar una instrucción, tócala</span>':''}`:g?`<span class="gu">${g}</span>`:st.ok[l.id]&&!run?`${V().some((x,i)=>x!=null&&l.fx[i]==null)?`<button id="rj">${REC}Empezar de nuevo</button>`:'<b>Tus instrucciones</b>'}${l.de?'':`<button class="lk" data-de>${STAR}Desafío</button>`}`:`<b>${l.n&&base().id!=='r1'?'Tu regla':'Tus instrucciones'}</b>`};
const AR='<span aria-hidden="true">→</span>';
const slot=i=>{const v=V()[i],q=L().k[i]==='q',fx=L().fx[i]!=null;return`<button class="sl${q?' q':''}${v!=null?' f':''}${fx?' fx':''}${!run&&next()===i?' nx':''}${on===i?' on':''}${bad===i?' bad':''}" data-s="${i}" ${fx?'aria-disabled="true"':''} aria-label="${num(i)?'Instrucción '+num(i)+': ':''}${v!=null?K[v].n+(fx?', fijo':', tocar para sacar'):q?'Falta la pregunta':'vacía'}">${num(i)?`<small>${num(i)}</small>`:''}${v!=null?K[v].ic:q?'¿?':''}</button>`};
const nodes=x=>x.map(n=>n.t==='s'?slot(n.i):n.t==='c'?`<div class="if">${n.q.map((q,j)=>`<span>Si ${q==='?'?slot(n.qi[j]):`<i>${Q[q].ic}</i>`} ${AR} ${slot(n.o[j])}</span>`).join('')}<span>Si no ${AR} ${slot(n.o[n.q.length])}</span></div>`:
 n.t==='w'?`<div class="bx"><span>Mientras ${n.w}</span>${nodes(n.k)}</div>`:
 `<div class="bx">${nodes(n.k)}${lp[n.r]?`<span class="nn li">${lp[n.r]} de ${n.fix?n.n:C()[n.r]}</span>`:`<span class="nn">${n.fix?`× ${n.n}`:`<button data-r="${n.r}" data-d="-1" aria-label="Menos veces">−</button>× ${C()[n.r]}<button data-r="${n.r}" data-d="1" aria-label="Más veces">+</button>`}</span>`}</div>`).join('');
function ui(){const l=L(),v=V(),full=!v.includes(null),nx=next();
 $('ti').innerHTML=l.de?`<span class="dt">${STAR}Desafío ${W[l.wi].n} ${l.j+1}</span>`:`${W[l.wi].n} ${l.j+1} de ${W[l.wi].L.length}`;$('bh').hidden=!!l.de;
 $('say').innerHTML=`<span class="${tone==='th'?'th':''}">${txt||l.q}</span>`;
 info();const gd=!!guia();$('pr').innerHTML=nodes(l.m)+[[l.z,ST],[l.z2,LU]].map(([z,ic])=>z?`<div class="bx pz"><i>${ic}</i>= ${nodes(z)}</div>`:'').join('');
 $('pal').innerHTML=l.p.map(k=>`<button class="ky${k>3?' t':''}${l.j===0&&!l.de&&!run&&!full&&l.a[nx]===k?' tap':''}" data-k="${k}" aria-label="${K[k].n}">${K[k].ic}${k>3?K[k].n:''}${gd&&!full?HAND:''}</button>`).join('')+`<button id="go" class="${full&&!run&&!tone?'tap':''}">${run?'Parar':'¡Vamos!'}${gd&&full?HAND:''}</button>`;
 $('bs').innerHTML=I(`<path d="M5 15h8l10-8v26l-10-8H5z" fill="${N}"/>${st.mute?`<path d="M28 15l9 10M37 15l-9 10" stroke="${N}" stroke-width="4" stroke-linecap="round"/>`:`<path d="M28 14q5 6 0 12M33 10q9 10 0 20" fill="none" stroke="${N}" stroke-width="3.500" stroke-linecap="round"/>`}`);$('bs').ariaPressed=!st.mute}
/* ---------- Ejecutar ---------- */
async function go(){
 const me=++tok,l=L(),v=V(),c=C();sel=null;bad=-1;tone='';txt='';lp={};w=init(l);
 if(l.k.some((k,i)=>k==='q'&&v[i]==null))return fail('Primero elige la pregunta');
 if(l.k.every((_,i)=>v[i]==null||l.fx[i]!=null))return fail(l.p[0]<4?'Primero agrega una instrucción: toca una flecha':'Primero agrega una instrucción: toca una tecla');
 run=1;probo=1;scene();ui();await wait(250);let end='',done=false,n=0,idle=-1;
 try{for(const e of exec(l,v,c,w)){if(me!==tok)return;
  if(e.t==='r'){lp[e.r]=e.j;ui();continue}
  if(e.t==='q'){txt=e.txt;tone='th';on=-1;ui();await wait(n<4?900:380);continue}
  on=e.i;ui();
  if(e.t==='call'){beep(520,660);await wait(300);continue}
  n++;
  if(l.g){const r=apply(l,w,e.k);put('hop');beep(r.err?140:330+n*18%400);await wait(300);if(me!==tok)return;
   if(r.err){const d=document.createElement('div');d.className='x smu';d.style.cssText=`left:${w.x*G.z}px;top:${w.y*G.z}px`;$('mp').prepend(d);put('sad');bad=e.i;end=l.de?'Nodo se salió del dibujo':`Con la instrucción ${e.i+1}, Nodo se salió del dibujo`;await wait(900);break}
   if(!r.n&&!r.err&&idle<0)idle=e.i;if(r.n)$('c'+w.x+'_'+w.y).className='x pop';await wait(80);if(r.done){done=true;break}}
  else if(l.n){const p=$('p'+w.q),b=$('b'+e.k),r=apply(l,w,e.k);put('hop');beep(440);
   p.style.left=G.bx+(G.b-G.z)/2+'px';p.style.top=G.by(G.bs.indexOf(e.k))+'px';p.style.scale='.45';await wait(330);if(me!==tok)return;p.style.opacity=0;
   if(r.err){beep(180,130);b.classList.add('bad');put('sad');bad=e.i;end=r.err;await wait(900);break}
   b.classList.add('hit');line();await wait(220);b.classList.remove('hit');if(r.done){done=true;break}}
  else{const o=K[e.k];
   if(o.from){const y=document.createElement('div');y.className='fly';y.textContent=w.b[o.from];y.style.cssText=`left:${G.x(o.from)+G.z*.3}px;top:${G.y+G.z*.2}px;font-size:${G.z*.34}px`;$('mp').append(y);void y.offsetWidth;y.style.left=G.x(o.to)+G.z*.3+'px';stand(o.to);await wait(430);y.remove();if(me!==tok)return}
   else stand(o.to);
   apply(l,w,e.k);boxes();put('hop');beep(300+Math.min(20,w.b[o.to])*25);const q=$('x'+o.to).querySelector('span');q.className='';void q.offsetWidth;q.className='pop';await wait(480)}
 }}catch(e){if(!(e instanceof Stop))throw e;end=e.message;put('sad');await wait(700)}
 if(me!==tok)return;on=-1;run=0;lp={};if(l.de)bad=-1;
 if(!end&&l.b)done=memOk(l,w);
 if(done){const nuevo=!st.ok[l.id];st.ok[l.id]=1;save();put('yay');beep(523,659,784,1047);party();if(l.g)$('mp').classList.add('beat');txt=l.de?'¡Desafío superado!':W[l.wi].va;tone='';ui();win();if(!l.de&&listo(l.wi)&&(nuevo||l.j===W[l.wi].L.length-1)){await wait(1300);if(me===tok&&$('md').hidden)fiesta(l.wi)}return}
 if(!end){put('sad');beep(220,180);const nu0=v.map((x,i)=>x==null?i:-1).filter(i=>i>=0),lib=l.rn.length&&JSON.stringify(C())!==JSON.stringify(l.sc);
  if(nu0.length)end=!num(0)?'Te falta completar la regla':nu0.length===1?`Te falta la instrucción ${nu0[0]+1}`:`Te faltan ${nu0.length} instrucciones: ${nu0.map(i=>'la '+(i+1)).join(', ').replace(/, (la \d+)$/,' y $1')}`;
  else if(l.g){const r=w.left.size;end=(r===1?'Falta 1 pixel por pintar. ':`Faltan ${r} pixeles por pintar. `)+(l.de?'':lib?'¿Cuántas veces hay que repetir?':idle>=0?`Revisa la instrucción ${idle+1}: no pintó nada nuevo`:'Revisa el orden');if(!l.de&&!lib&&idle>=0)bad=idle}
  else if(l.n)end=`Quedaron ${l.n.length-w.q} sin revisar`;
  else{const k=Object.keys(l.o).find(x=>w.b[x]!==l.o[x]);end=`${k} quedó en ${w.b[k]} y debía ser ${l.o[k]}`}
  await wait(900)}
 if(me===tok)fail(end)}
function fail(t){run=0;on=-1;lp={};txt='';er=t;tone='no';w=init(L());scene();ui()}
function win(){const i=idx(),l=L(),lastW=l.j===W[l.wi].L.length-1,end=i===LV.length-1,fin=LV.every(x=>st.ok[x.id+'*']);
 const o=l.de&&[...LV.slice(i+1),...LV.slice(0,i)].find(x=>st.ok[x.id]&&!st.ok[x.id+'*']),dd=l.de?o&&o.id+'*':l.id+'*';
 $('wn').innerHTML=`<b>${l.de?(fin?'¡Los 40 desafíos! Ya piensas como programador':'¡Desafío superado! Ahora sí que lo entendiste'):l.w}</b><div class="row"><button class="big" id="nx">${end?'Volver al mapa':l.de?'Siguiente nivel':lastW?'Ir a '+W[l.wi+1].n:'Siguiente'}</button>${dd?`<button class="alt cl" id="ds" data-d="${dd}">${STAR}${l.de?'Otro desafío':'Desafío'}</button>`:''}<button class="alt" id="wc">&lt;/&gt; Ver mi código</button><button class="alt cl" id="rp">${REC}Otra vez</button></div>`;$('wn').hidden=false;$('nx').focus({preventScroll:true});$('nx').scrollIntoView({block:'nearest'})}
function level(id){tok++;probo=0;document.querySelectorAll('.cf').forEach(e=>e.remove());run=0;on=bad=-1;sel=null;txt='';tone='';lp={};$('wn').hidden=true;st.l=id;view='game';$('map').hidden=true;$('game').hidden=false;w=init(L());ui();scene();scrollTo(0,0);
 if(L().in&&id!=='p1'&&!st.seen[id]){st.seen[id]=1;intro()}save()}
// Vuelve a jugar el nivel desde cero. Sigue contando como resuelto.
function otra(){delete st.v[st.l];delete st.c[st.l];beep(400,300);level(st.l)}
function reset(){probo=0;if(run||tone||bad>=0){tok++;run=0;on=bad=-1;tone='';txt='';lp={};w=init(L());scene()}}
// Un nivel se abre al resolver el anterior. Con #todos en la dirección se abren todos, para revisar.
const open=l=>{const i=LV.indexOf(l);return i===0||!!st.ok[l.id]||!!st.ok[LV[i-1].id]||location.hash==='#todos'};
const WI=[I(`<rect x="3" y="5" width="34" height="24" rx="4" fill="#fff" stroke="${N}" stroke-width="2.500"/><path d="M8 10h24v14H8z" fill="#5cc8ff"/><path d="M14 35h12M20 29v6" stroke="${N}" stroke-width="4" stroke-linecap="round"/>`),
I('<path d="M4 16a23 23 0 0 1 32 0M10 23a14 14 0 0 1 20 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="31" r="4.500" fill="#f8c751"/>'),
I(`<rect x="2" y="11" width="36" height="17" rx="3" fill="#fff" stroke="${N}" stroke-width="2.500"/><path d="M8 15h5v7H8zM17.500 15h5v7h-5zM27 15h5v7h-5z" fill="#8609fb"/><path d="M8 28v5M14 28v5M20 28v5M26 28v5M32 28v5" stroke="${N}" stroke-width="3"/>`),ST];
function mapa(){tok++;run=0;view='map';$('game').hidden=true;$('map').hidden=false;const nx=LV.find(l=>!st.ok[l.id])||LV[0],n=LV.filter(l=>st.ok[l.id]).length;
 $('play').textContent=n===0?'Jugar':n===LV.length?'Jugar de nuevo':'Continuar';$('play').dataset.l=nx.id;
 const on=W.map((_,k)=>listo(k)),nf=on.indexOf(false);$('pcg').innerHTML=pc(on);
 $('glo').textContent=nf<0?'¡Lo logramos! El computador quedó como nuevo.':n===0?'¡Hola! Soy Nodo. Este computador está malo. ¿Me ayudas?':nf===0?'¡Vamos bien! Estamos arreglando la pantalla.':`¡${W[nf-1].ok}! Ahora nos toca ${['la pantalla','la red','la memoria','el procesador'][nf]}.`;
 $('chi').innerHTML=on[0]?'':'<svg viewBox="0 0 200 120" aria-hidden="true"><g fill="none" stroke="#ffe08a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path style="--t:0s" d="M60 34l-16-12 4-14-18-6"/><path style="--t:.5s" d="M150 30l14-10-2-14 18-4"/><path style="--t:1s" d="M104 18l6-14-12-8 6-14"/></g></svg>';
 $('wd').innerHTML=W.map(x=>`<div class="wo${x.L.some(open)?' op1':''}" style="--bgc:${x.bg};--fg:${x.fg}"><h2><b><i>${WI[W.indexOf(x)]}</i>${x.n}</b><span>${x.L.filter(l=>st.ok[l.id]).length} de ${x.L.length}${x.L.some(l=>st.ok[l.id+'*'])?`<i>${STAR}</i>${x.L.filter(l=>st.ok[l.id+'*']).length}`:''}</span></h2><p>${x.L.every(l=>st.ok[l.id])?x.ok+'. '+x.d:open(x.L[0])||x.L.some(open)?x.d:`Termina ${W[W.indexOf(x)-1].n} para abrir este mundo`}</p>${x.L.some(open)?`<div>${x.L.map((l,j)=>`<button data-l="${l.id}" class="${st.ok[l.id]?'ok':''}${l===nx?' nxt':''}" ${open(l)?'':'disabled'} aria-label="${x.n} ${j+1}${st.ok[l.id]?', resuelto':open(l)?'':', bloqueado'}${st.ok[l.id+'*']?', desafío superado':''}">${open(l)?j+1:I(lock(10,8,1))}${st.ok[l.id+'*']?`<i>${STAR}</i>`:''}</button>`).join('')}</div>`:''}</div>`).join('');scrollTo(0,0)}
/* ---------- Conceptos: n nombre, q qué es, e en la vida real, v dibujo, j código, l nivel donde aparece ---------- */
const lj=(d,h)=>'  '.repeat(d)+h,fr=n=>`${kw('for')} (${kw('let')} i = ${nu(0)}; i &lt; ${nu(n)}; i++) {`;
const CO={
sec:{n:'Secuencia',q:'Una lista de instrucciones en orden. El computador hace la primera, después la segunda, y así. Si cambias el orden, cambia el resultado.',e:'Una receta: primero bates los huevos y después los echas al sartén. Al revés no resulta.',v:[ar(0),ar(0),ar(90)],j:[f('derecha'),f('derecha'),f('abajo')],l:'p1'},
buc:{n:'Bucle',q:'Una forma de repetir instrucciones sin escribirlas una y otra vez. Le dices qué repetir y cuántas veces.',e:'Dar diez vueltas a la cancha. No necesitas diez órdenes: basta una y el número.',v:[ar(0),'× 5'],j:[fr(5),lj(1,f('derecha')),'}'],l:'p4'},
ani:{n:'Bucle anidado',q:'Un bucle dentro de otro. El de adentro se completa entero cada vez que el de afuera da una vuelta.',e:'Un reloj: el minutero da una vuelta completa por cada hora que avanza.',v:['(',ar(0),'× 2',')',ar(90),'× 3'],j:[fr(3),lj(1,fr(2).replaceAll(' i',' j')),lj(2,f('derecha')),lj(1,'}'),lj(1,f('abajo')),'}'],l:'p11'},
con:{n:'Condición',q:'Una pregunta de sí o no que le permite al programa decidir. Si la respuesta es sí, hace una cosa. Si es no, hace otra.',e:'Si llueve, llevas paraguas. Si no, lo dejas en la casa.',v:['¿',VIR,'?','Sí →',BAS,'No →',TRA],j:[`${kw('if')} (<i class="fn">esVirus</i>()) {`,lj(1,f('basura')),`} ${kw('else')} {`,lj(1,f('bandeja')),'}'],l:'r3'},
va:{n:'Variable',q:'Una caja con nombre que guarda un valor. Puedes mirar lo que tiene, cambiarlo o copiarlo en otra caja.',e:'El marcador de un partido: siempre se llama igual, pero el número va cambiando.',v:[op('A'),'= 0','→',op('A'),'= 3'],j:[`${kw('let')} A = ${nu(0)};`,`A = A + ${nu(3)};`],l:'m1'},
acu:{n:'Acumulador',q:'Una variable que va juntando un total de a poco, casi siempre dentro de un bucle.',e:'La cuenta del supermercado: con cada producto que pasa, el total crece.',v:[op('A'),'+ →',op('B'),'× 4'],j:[`${kw('let')} B = ${nu(0)};`,fr(4),lj(1,'B = B + A;'),'}'],l:'m7'},
mie:{n:'Repetir mientras',q:'Un bucle que no tiene un número fijo de vueltas. Antes de cada una hace una pregunta, y sigue mientras la respuesta sea sí.',e:'Revolver la sopa mientras esté caliente. No sabes cuántas vueltas serán.',v:['¿',op('A'),'< 10 ?','Sí → otra vuelta'],j:[`${kw('while')} (A &lt; ${nu(10)}) {`,lj(1,`A = A + ${nu(3)};`),'}'],l:'m10'},
fun:{n:'Función',q:'Un grupo de instrucciones con nombre. Lo armas una vez y lo usas cuantas veces quieras. En el juego se llama “pieza”.',e:'Decir “haz la cama”. Son varios pasos, pero basta una frase para pedirlos todos.',v:[ST,'=',ar(0),ar(0),ar(270)],j:[`${kw('function')} <i class="fn">pieza</i>() {`,lj(1,f('derecha')),lj(1,f('derecha')),lj(1,f('arriba')),'}',f('pieza')],l:'c1'},
rec:{n:'Recursividad',q:'Cuando una función se usa a sí misma. Cada vez resuelve un pedacito y se vuelve a llamar, hasta que ya no queda nada por hacer. Siempre necesita una regla para parar.',e:'Una muñeca rusa: la abres y hay otra igual, más chica, hasta llegar a la última.',v:[ST,'=',ar(0),ar(90),ST],j:[`${kw('function')} <i class="fn">pieza</i>() {`,lj(1,`${kw('if')} (<i class="fn">dibujoListo</i>()) ${kw('return')};`),lj(1,f('derecha')),lj(1,f('abajo')),lj(1,f('pieza')),'}'],l:'c7'}};
const deNivel=l=>{const i=(l.de||l).id,n=+i.slice(1);return i[0]==='p'?n<4?'sec':n<11?'buc':'ani':i[0]==='r'?n<2?'sec':n<3?'buc':'con':i[0]==='m'?n===10?'mie':n===7||n===9?'acu':'va':n<7?'fun':'rec'};
const DEAP={'Pasos en orden':'sec','Pasos':'sec','Repetir':'buc','Bucles':'buc','Repetir dentro de repetir':'ani','Si pasa esto…':'con','Si no…':'con','Elegir la pregunta':'con','Condiciones':'con','Variables':'va','Copiar e intercambiar':'va','Acumular':'acu','Repetir mientras…':'mie','Funciones':'fun','Función con bucle':'fun','Recursión':'rec'};
function conceptos(id='sec'){const c=CO[id],l=LV.find(x=>x.id===c.l),d=document.activeElement?.dataset?.co,prev=back;
 modal(`<div class="card con"><nav class="ya" aria-label="Conceptos">${Object.entries(CO).map(([k,x])=>`<button data-co="${k}" ${k===id?'aria-current="true"':''}>${x.n}</button>`).join('')}</nav><h2>${c.n}</h2><p>${c.q}</p>${vis(c.v)}<p class="hint"><b>En la vida real:</b> ${c.e}</p><pre>${c.j.join('\n')}</pre><div class="row">${open(l)?`<button class="big" data-go="${l.id}">Practicarlo en ${W[l.wi].n} ${l.j+1}</button>`:`<span>Lo practicas en ${W[l.wi].n} ${l.j+1}</span>`}<button class="alt x0" data-x>Cerrar</button></div></div>`);
 if(d){back=prev;$('md').querySelector(`[data-co="${id}"]`)?.focus({preventScroll:true})}}
/* ---------- Compartir ---------- */
const SITIO=location.hostname.endsWith('github.io')?location.origin+location.pathname.replace(/index\.html$/,''):'https://mariohcl.github.io/nodo/',TXT='Aprende a programar jugando. Ayuda a Nodo a reparar el computador:';
function compartir(){modal(`<div class="card"><div class="px">${PIX}</div><h2>Comparte el juego</h2><p class="lin">${SITIO}</p><div class="row"><button class="big" id="cl">Copiar link</button><a class="alt" href="https://wa.me/?text=${encodeURIComponent(TXT+' '+SITIO)}" target="_blank" rel="noopener">WhatsApp</a>${navigator.share?'<button class="alt" id="ns">Más opciones</button>':''}</div><button class="tx" data-x>Cerrar</button></div>`)}
/* ---------- Ventanas ---------- */
let back=null,play=0;
function modal(h){back=document.activeElement;$('md').innerHTML=h;$('md').hidden=false;$('md').querySelector('.big,.x0')?.focus({preventScroll:true})}
function shut(){play++;$('md').hidden=true;$('md').innerHTML='';back?.focus?.({preventScroll:true})}
const vis=a=>`<div class="vis">${a.map(x=>x==='#px'?`<i>${PIX}</i>`:x[0]==='<'&&x.startsWith('<svg')?`<i>${x}</i>`:x==='|'?'<b style="flex-basis:100%"></b>':x.startsWith('<span')?x:`<b>${x.replace('<','&lt;')}</b>`).join('')}</div>`;
const intro=()=>{const[t,p,v]=L().in;modal(`<div class="card"><div class="px">${PIX}</div><h2>${t}</h2>${vis(v)}<p>${p}</p><button class="big" data-x>Entendido</button></div>`)};
function dib(l){
 if(l.n){const ks=[...new Set(l.n)];return[4,6,5].filter(k=>ks.some(p=>l.to[p]===k)).flatMap((k,i)=>[...(i?['|']:[]),...ks.filter(p=>l.to[p]===k).map(p=>PK[p]),'→',K[k].ic])}
 if(l.b)return Object.keys(l.o).flatMap((k,i)=>[...(i?['|']:[]),op(k),'= '+l.b[k],'→',op(k),'= '+l.o[k]]);
 const a=l.a.filter((x,i)=>l.fx[i]==null&&x<4);return['Empieza así:',...a.slice(0,a.length>2?2:1).map(k=>K[k].ic),'…']}
function help(){const l=L(),n=l.in;
 modal(`<div class="card"><div class="px">${PIX}</div><h2>${n?n[0]:'Ayuda de este nivel'}</h2>${vis(n?n[2]:dib(l))}${n?`<p>${n[1]}</p>`:''}<p class="hint"><b>Pista:</b> ${l.h}</p><button class="tx" data-co="${deNivel(l)}">¿Qué es ${{sec:'una secuencia',buc:'un bucle',ani:'un bucle anidado',con:'una condición',va:'una variable',acu:'un acumulador',mie:'“repetir mientras”',fun:'una función',rec:'la recursividad'}[deNivel(l)]}?</button><div class="row"><button class="big" data-x>Seguir</button><button class="alt" id="one">Pon una por mí</button></div></div>`)}
function one(){const l=L(),v=V(),c=C();reset();let i=v.findIndex((x,j)=>x!==l.a[j]);if(i>=0)v[i]=l.a[i];else{const r=c.findIndex((x,j)=>x!==l.sc[j]);if(r>=0)c[r]=l.sc[r]}sel=null;save();shut();ui()}
function lines(){const l=L(),v=V(),o=[],P=(d,key,h,t)=>o.push({d,key,h,t});
 const act=(i,d)=>{const k=v[i];k==null?P(d,'s'+i,'<i class="cm">// espacio vacío</i>','Aquí falta una orden'):P(d,'s'+i,K[k].js,K[k].w)};
 const em=(x,d,nv)=>x.forEach(n=>{
  if(n.t==='s')act(n.i,d);
  else if(n.t==='r'){const T=n.fix?n.n:C()[n.r],q='ijkl'[nv];P(d,'r'+n.id,`${kw('for')} (${kw('let')} ${q} = ${nu(0)}; ${q} &lt; ${nu(T)}; ${q}++) {`,`Repite ${T} ${T===1?'vez':'veces'} lo de adentro`);em(n.k,d+1,nv+1);P(d,'','}','')}
  else if(n.t==='w'){P(d,'r'+n.id,`${kw('while')} (${n.js}) {`,`Mientras ${n.w}, repite`);em(n.k,d+1,nv);P(d,'','}','')}
  else{n.q.forEach((q,j)=>{const z=Q[q==='?'?v[n.qi[j]]:q];P(d,'c'+n.id+'_'+j,`${j?'} '+kw('else if'):kw('if')} (${z?`<i class="fn">${z.js}</i>()`:'<i class="cm">/* ¿qué pregunto? */</i>'}) {`,z?`${j?'Y si no, pero':'Si'} el mensaje ${z.w}:`:'Aquí falta la pregunta');act(n.o[j],d+1)});P(d,'',`} ${kw('else')} {`,'Si no:');act(n.o[n.q.length],d+1);P(d,'','}','')}});
 if(l.b){for(const k in l.b)P(0,'',`${kw('let')} ${k} = ${nu(l.b[k])};`,`Crea la caja ${k} con un ${l.b[k]}`)}
 [[l.z,'pieza'],[l.z2,'pieza2']].forEach(([z,n])=>{if(!z)return;P(0,'',`${kw('function')} <i class="fn">${n}</i>() {`,`Así se arma la ${n==='pieza'?'pieza':'pieza 2'}`);if(l.rec)P(1,'',`${kw('if')} (<i class="fn">dibujoListo</i>()) ${kw('return')};`,'Si el dibujo está listo, para');em(z,1,0);P(0,'','}','')});
 em(l.m,0,0);return o}
function code(){const l=L(),o=lines();modal(`<div class="ed"><header><u></u><u></u><u></u><b>${W[l.wi].n.toLowerCase()}-${l.j+1}${l.de?'-desafio':''}.js</b><button id="cp">Copiar</button><button data-x class="x0">Cerrar</button></header><div class="ln">${o.map((x,n)=>`<div style="--n:${n};--d:${x.d}" data-key="${x.key}"><small>${n+1}</small><code>${x.h}</code><p>${x.t}</p></div>`).join('')}</div><footer><span id="cs">Tus bloques, escritos en JavaScript de verdad.</span><button class="big" id="cr">Ver cómo funciona</button></footer></div>`)}
async function trace(){const me=++play,{tr,ok}=solve(L(),V(),C()),b=$('cr');
 if(V().includes(null)){$('cs').textContent='Primero llena todos los espacios.';return}
 b.textContent='Otra vez';let vu='';
 for(let i=0;i<tr.length;i++){const e=tr[i];if(me!==play)return;$('md').querySelectorAll('.hot').forEach(x=>x.classList.remove('hot'));const r=$('md').querySelector(`[data-key="${e.key}"]`);r?.classList.add('hot');r?.scrollIntoView({block:'nearest'});
  if(e.t==='r')vu=`Vuelta ${e.j} de ${e.T}`;$('cs').textContent=e.t==='q'?e.txt:[vu,e.t==='r'?'':r?.querySelector('p').textContent].filter(Boolean).join(': ');beep(e.t==='r'?240:420);await wait(i<10?620:tr.length>40?160:300)}
 if(me!==play)return;$('md').querySelectorAll('.hot').forEach(x=>x.classList.remove('hot'));$('cs').textContent=ok?'Listo. El computador leyó línea por línea, igual que tú.':'Hasta aquí llega. Todavía hay algo que arreglar.'}
/* ---------- Eventos ---------- */
$('co').onclick=()=>conceptos();$('sh').onclick=compartir;
$('map').onclick=e=>{const b=e.target.closest('[data-l]');if(b)level(b.dataset.l)};
$('bm').onclick=mapa;$('bh').onclick=()=>{reset();ui();help()};$('bc').onclick=()=>{reset();ui();code()};$('bs').onclick=()=>{st.mute=st.mute?0:1;save();ui();beep(600)};
$('wn').onclick=e=>{if(e.target.id==='nx'){const n=LV[idx()+1];n?level(n.id):mapa()}if(e.target.id==='wc')code();if(e.target.closest('#rp'))otra();const d=e.target.closest('#ds');if(d)level(d.dataset.d)};
$('inf').onclick=e=>{if(e.target.closest('#rj'))otra();if(e.target.closest('[data-de]'))level(st.l+'*')};
$('md').onclick=e=>{const t=e.target;if(t===$('md')||t.closest('[data-x]'))shut();else if(t.dataset.co)conceptos(t.dataset.co);else if(t.id==='cl')navigator.clipboard?.writeText(SITIO).then(()=>t.textContent='¡Copiado!',()=>t.textContent='Cópialo de arriba');else if(t.id==='ns')navigator.share({title:'Nodo repara el computador',text:TXT,url:SITIO}).catch(()=>{});else if(t.dataset.go){const g=t.dataset.go;shut();g==='map'?mapa():level(g)}else if(t.id==='one')one();else if(t.id==='cr')trace();
 else if(t.id==='cp'){const s=lines().map(x=>{const d=document.createElement('div');d.innerHTML=x.h;return'  '.repeat(x.d)+d.textContent}).join('\n');navigator.clipboard?.writeText(s).then(()=>t.textContent='Copiado',()=>t.textContent='No se pudo')}};
addEventListener('keydown',e=>{if($('md').hidden)return;if(e.key==='Escape')shut();if(e.key==='Tab'){const b=[...$('md').querySelectorAll('button,a[href]')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length]?.focus()}});
$('sc').onclick=()=>{if(run||!L().g||!$('wn').hidden)return;probo=0;er='El dibujo se pinta solo cuando Nodo avanza. Usa las flechas de abajo';tone='no';ui()};
$('pr').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.s&&L().fx[+b.dataset.s]!=null)return;reset();
 if(b.dataset.s){const i=+b.dataset.s;V()[i]=null;sel=i;beep(260)}else{const r=+b.dataset.r;C()[r]=Math.max(1,Math.min(9,C()[r]+ +b.dataset.d));beep(300+C()[r]*40)}save();ui()};
$('pal').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='go'){if(run){tone='x';reset();ui()}else go();return}
 reset();const l=L(),k=+b.dataset.k,v=V(),fit=j=>l.fx[j]==null&&l.k[j]===(k===7||k===8?'q':'s')&&!(k>=30&&l.pc[j]&&!l.rec);
 const i=sel!=null&&fit(sel)?sel:v.findIndex((x,j)=>x==null&&fit(j));
 if(i>=0){v[i]=k;sel=null;save();beep(480)}ui()};
addEventListener('hashchange',()=>{if(view==='map')mapa()});
addEventListener('resize',()=>{if(view==='game'&&!run)scene()});
/* ---------- Arranque ---------- */
const boot=d=>{$('hp').innerHTML=PIX;
 $('lla').innerHTML='<svg viewBox="0 0 40 100" aria-hidden="true"><rect x="13" y="34" width="14" height="62" rx="7" fill="#cfd6f5" stroke="#00093c" stroke-width="3"/><path d="M20 40A18 18 0 0 1 9 7v13l11 6 11-6V7a18 18 0 0 1-11 33z" fill="#cfd6f5" stroke="#00093c" stroke-width="3" stroke-linejoin="round"/></svg>';
 const ca=['M0 90H240l60 60H620l50-50H900','M1600 70H1330l-70 70H1010l-40 40V330','M0 470H130l70-70H430','M1600 420H1480l-60-60V210l-50-50H1180','M720 0V60l70 70V260','M1600 560H1390l-60-60H1200','M0 250H90l50 50H330l40 40V560','M1090 0V50l60 60'];
 $('cir').innerHTML=ca.map(d=>`<path d="${d}"/>`).join('')+[[900,100],[970,330],[430,400],[1180,160],[790,260],[1200,500],[1150,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9"/>`).join('')+ca.slice(0,6).map((d,i)=>`<path class="pu" style="--t:${-i*1.3}s" d="${d}"/>`).join('');
 try{const x=d?.st||JSON.parse(localStorage.getItem(KEY));if(x)st={...st,...x};
  else{const o=JSON.parse(localStorage.getItem('pixel-v1'));if(o)['p1','p2','p4','p5','r1','r4','r6','r8'].forEach((id,i)=>{if(o.ok?.[i])st.ok[id]=1})}}catch{}
 for(const l of ALL){if(st.v[l.id]?.length!==l.k.length)delete st.v[l.id];if(st.c[l.id]?.length!==l.rn.length)delete st.c[l.id]}
 d?.view==='game'?level(L().id):mapa()};
boot();
window.__p={LV,LD,ALL,solve};
}
