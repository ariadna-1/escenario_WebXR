import* as THREE from "../js/three.module.js";

  export default function est({x,y,z}){

     // Espacio para colocar los objetos


//    ESTRELLA NAVIDEÑA DE CONOS


var grupoEstrella = new THREE.Group();

// MATERIAL DORADO
var matEstrella = new THREE.MeshLambertMaterial({ color: 0xffdd33 });

// ---- CONO ARRIBA ----
var puntaArriba = new THREE.Mesh(
    new THREE.ConeGeometry(0.7, 3, 6),
    matEstrella
);
puntaArriba.position.set(0, 4, 0);
//grupoEstrella.add(puntaArriba);

// ---- CONO ABAJO ----
var puntaAbajo = new THREE.Mesh(
    new THREE.ConeGeometry(0.7, 3, 6),
    matEstrella
);
puntaAbajo.rotation.x = 3.14;
puntaAbajo.position.set(0, -4, 0);
//grupoEstrella.add(puntaAbajo);

// ---- CONO DER ----
var puntaDerecha = new THREE.Mesh(
    new THREE.ConeGeometry(0.7, 3, 6),
    matEstrella
);
puntaDerecha.rotation.z = -1.57;
puntaDerecha.position.set(4, 0, 0);
//grupoEstrella.add(puntaDerecha);

// ---- CONO IZQ ----
var puntaIzquierda = new THREE.Mesh(
    new THREE.ConeGeometry(0.7, 3, 6),
    matEstrella
);
puntaIzquierda.rotation.z = 1.57;
puntaIzquierda.position.set(-4, 0, 0);
//grupoEstrella.add(puntaIzquierda);

// ---- DIAGONAL SUP DER ----
var puntaSD = new THREE.Mesh(
    new THREE.ConeGeometry(0.6, 2.4, 6),
    matEstrella
);
puntaSD.rotation.z = -0.75;
puntaSD.rotation.x = -0.6;
puntaSD.position.set(2.8, 2.8, 0);
//grupoEstrella.add(puntaSD);

// ---- DIAGONAL SUP IZQ ----
var puntaSI = new THREE.Mesh(
    new THREE.ConeGeometry(0.6, 2.4, 6),
    matEstrella
);
puntaSI.rotation.z = 0.75;
puntaSI.rotation.x = -0.6;
puntaSI.position.set(-2.8, 2.8, 0);
//grupoEstrella.add(puntaSI);

// ---- DIAGONAL INF DER ----
var puntaID = new THREE.Mesh(
    new THREE.ConeGeometry(0.6, 2.4, 6),
    matEstrella
);
puntaID.rotation.z = -2.4;
puntaID.rotation.x = -0.6;
puntaID.position.set(2.8, -2.8, 0);
//grupoEstrella.add(puntaID);

// ---- DIAGONAL INF IZQ ----
var puntaII = new THREE.Mesh(
    new THREE.ConeGeometry(0.6, 2.4, 6),
    matEstrella
);
puntaII.rotation.z = 2.4;
puntaII.rotation.x = -0.6;
puntaII.position.set(-2.8, -2.8, 0);
//grupoEstrella.add(puntaII);

// ---- CORES CENTRAL ----
var centro = new THREE.Mesh(
    new THREE.ConeGeometry(1.1, 1.8, 8),
    matEstrella
);
centro.rotation.x = 1.57;
centro.position.set(0, 0, 0);
//grupoEstrella.add(centro);

// ----- POSICIÓN FINAL -----
grupoEstrella.position.set(0, 25, 0);
grupoEstrella.scale.set(1.5, 1.5, 1.5);

//scene.add(grupoEstrella);


   //codigo para js
               var estrella = new THREE.Group();
               estrella.add(grupoEstrella, puntaAbajo, puntaArriba, puntaDerecha, puntaID, puntaII, puntaIzquierda, puntaSD, puntaSI, centro);
       
               return estrella;
       }