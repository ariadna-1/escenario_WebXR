import* as THREE from "../js/three.module.js";

  export default function casca({x,y,z}){

     // Espacio para colocar los objetos

var cascanueces = new THREE.Group();

// MATERIALES
var matRojo = new THREE.MeshLambertMaterial({ color: 0xc21807 });
var matDorado = new THREE.MeshLambertMaterial({ color: 0xffd966 });
var matNegro = new THREE.MeshLambertMaterial({ color: 0x111111 });
var matBlanco = new THREE.MeshLambertMaterial({ color: 0xffffff });
var matPiel = new THREE.MeshLambertMaterial({ color: 0xffd8b0 });
var matAzul = new THREE.MeshLambertMaterial({ color: 0x2b6fb4 });
var matMarron = new THREE.MeshLambertMaterial({ color: 0x6b3e18 });

// CUERPO 
var cuerpo = new THREE.Mesh(
    new THREE.BoxGeometry(12, 18, 7),
    matRojo
);
cuerpo.position.set(0, 20, 0);
//cascanueces.add(cuerpo);

// HOMBROS
var homb1 = new THREE.Mesh(
    new THREE.BoxGeometry(4, 3, 7),
    matDorado
);
homb1.position.set(-6, 28, 0);
//cascanueces.add(homb1);

var homb2 = new THREE.Mesh(
    new THREE.BoxGeometry(4, 3, 7),
    matDorado
);
homb2.position.set(6, 28, 0);
//cascanueces.add(homb2);

// CINTURON
var cinturon = new THREE.Mesh(
    new THREE.BoxGeometry(13, 2.4, 8),
    matNegro
);
cinturon.position.set(0, 17, 0);
//cascanueces.add(cinturon);

// HEBILLA
var heb = new THREE.Mesh(
    new THREE.BoxGeometry(3, 2, 0.4),
    matDorado
);
heb.position.set(0, 17, 4);
//cascanueces.add(heb);

// BOTONES
var bt1 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    matDorado
);
bt1.position.set(0, 26, 3.5);
//cascanueces.add(bt1);

var bt2 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    matDorado
);
bt2.position.set(0, 23.5, 3.5);
//cascanueces.add(bt2);

var bt3 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    matDorado
);
bt3.position.set(0, 21, 3.5);
//cascanueces.add(bt3);

// PIERNAS
var piernaI = new THREE.Mesh(
    new THREE.BoxGeometry(3, 7, 3),
    matAzul
);
piernaI.position.set(-3, 12, 0);
//cascanueces.add(piernaI);

var piernaD = new THREE.Mesh(
    new THREE.BoxGeometry(3, 7, 3),
    matAzul
);
piernaD.position.set(3, 12, 0);
//cascanueces.add(piernaD);

// BOTAS
var botaI = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2.6, 5),
    matNegro
);
botaI.position.set(-3, 9, 0);
//cascanueces.add(botaI);

var botaD = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2.6, 5),
    matNegro
);
botaD.position.set(3, 9, 0);
//cascanueces.add(botaD);

// CUELLO
var cuello = new THREE.Mesh(
    new THREE.BoxGeometry(7, 2, 4),
    matBlanco
);
cuello.position.set(0, 30, 0);
//cascanueces.add(cuello);

// CABEZA
var cabeza = new THREE.Mesh(
    new THREE.BoxGeometry(7, 7, 6),
    matPiel
);
cabeza.position.set(0, 35, 0);
//cascanueces.add(cabeza);

// OJOS
var ojoL = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.8, 0.8),
    matNegro
);
ojoL.position.set(-2, 36, 3);
//cascanueces.add(ojoL);

var ojoR = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.8, 0.8),
    matNegro
);
ojoR.position.set(2, 36, 3);
//cascanueces.add(ojoR);

// CEJAS
var cejaL = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.4, 0.4),
    matMarron
);
cejaL.position.set(-2, 37, 3);
//cascanueces.add(cejaL);

var cejaR = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.4, 0.4),
    matMarron
);
cejaR.position.set(2, 37, 3);
//cascanueces.add(cejaR);

// NARIZ
var nariz = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 1, 2),
    matMarron
);
nariz.position.set(0, 35, 3.5);
//cascanueces.add(nariz);

// BARBA
var barba = new THREE.Mesh(
    new THREE.BoxGeometry(5, 2, 2),
    matBlanco
);
barba.position.set(0, 33.5, 3.2);
//cascanueces.add(barba);

// BOCA (PLACA)
var boca = new THREE.Mesh(
    new THREE.BoxGeometry(5, 1, 1.6),
    matNegro
);
boca.position.set(0, 32.2, 3.2);
//cascanueces.add(boca);

// SOMBRERO BASE
var somBase = new THREE.Mesh(
    new THREE.BoxGeometry(8, 2, 8),
    matNegro
);
somBase.position.set(0, 39, 0);
//cascanueces.add(somBase);

// SOMBRERO ALTO
var somAlt = new THREE.Mesh(
    new THREE.BoxGeometry(10, 6, 7),
    matNegro
);
somAlt.position.set(0, 43, 0);
//cascanueces.add(somAlt);

// ADORNO
var adorno = new THREE.Mesh(
    new THREE.BoxGeometry(3, 2, 0.6),
    matDorado
);
adorno.position.set(0, 43, 4);
//cascanueces.add(adorno);

// POSICIÓN GENERAL
//cascanueces.position.set(10, 0, 0);

// AGREGAR A LA ESCENA
//scene.add(cascanueces);

 //codigo para js
               var cascanueces = new THREE.Group();
               cascanueces.add( cascanueces, cuerpo, barba,adorno, botaI, boca, botaD, botaI, bt1, bt2, bt3, cabeza, heb, homb1, homb2, matAzul,matBlanco, matDorado, matMarron, matNegro, matPiel, matRojo, nariz, ojoL, ojoR, piernaD, piernaI, somAlt, somBase);
       
               return cascanueces;
       }