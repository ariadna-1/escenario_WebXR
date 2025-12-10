import* as THREE from "../js/three.module.js";

  export default function ban({x,y,z}){


     // Espacio para colocar los objetos

// =================== BANCA DE MADERA ===================
var bancaMadera = new THREE.Group();

// ---------- MATERIALES ----------
var maderaClaro = new THREE.MeshLambertMaterial({ color: 0xC69C6D }); // tablones
var maderaOsc = new THREE.MeshLambertMaterial({ color: 0x8B5A2B });   // estructura y patas
var ferreteria = new THREE.MeshLambertMaterial({ color: 0x333333 });  // clavos/soportes metalicos

// ---------- ASIENTO: 3 TABLONES ----------
var tabla1 = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.6, 1.8),
    maderaClaro
);
tabla1.position.set(0, 2.9, 0.0);
//bancaMadera.add(tabla1);

var tabla2 = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.6, 1.8),
    maderaClaro
);
tabla2.position.set(0, 2.2, 0.0);
//bancaMadera.add(tabla2);

var tabla3 = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.6, 1.8),
    maderaClaro
);
tabla3.position.set(0, 1.5, 0.0);
//bancaMadera.add(tabla3);

// ---------- SOPORTES LATERALES DEL ASIENTO (vigas) ----------
var vigaIzq = new THREE.Mesh(
    new THREE.BoxGeometry(12.4, 0.8, 0.4),
    maderaOsc
);
vigaIzq.position.set(0, 1.8, -0.95);
//bancaMadera.add(vigaIzq);

var vigaDer = new THREE.Mesh(
    new THREE.BoxGeometry(12.4, 0.8, 0.4),
    maderaOsc
);
vigaDer.position.set(0, 1.8, 0.95);
//bancaMadera.add(vigaDer);

// ---------- PATAS: 4 PIEZAS (delgadas, sólidas) ----------
var pata1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 3.0, 0.6),
    maderaOsc
);
pata1.position.set(-5, 0.3, -1.05);
//bancaMadera.add(pata1);

var pata2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 3.0, 0.6),
    maderaOsc
);
pata2.position.set(5, 0.3, -1.05);
//bancaMadera.add(pata2);

var pata3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 3.0, 0.6),
    maderaOsc
);
pata3.position.set(-5, 0.3, 1.05);
//bancaMadera.add(pata3);

var pata4 = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 3.0, 0.6),
    maderaOsc
);
pata4.position.set(5, 0.3, 1.05);
//bancaMadera.add(pata4);

// ---------- REFUERZOS INFERIORES (entre patas) ----------
var ref1 = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.4, 0.4),
    maderaOsc
);
ref1.position.set(0, 0.5, -1.05);
//bancaMadera.add(ref1);

var ref2 = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.4, 0.4),
    maderaOsc
);
ref2.position.set(0, 0.5, 1.05);
//bancaMadera.add(ref2);

// ---------- RESPALDO: 3 TABLONES (verticales, alineados) ----------
var respaldo1 = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.6, 1.6),
    maderaClaro
);
respaldo1.position.set(0, 4.9, -0.05);
//bancaMadera.add(respaldo1);

var respaldo2 = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.6, 1.6),
    maderaClaro
);
respaldo2 = respaldo2 = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.6, 1.6),
    maderaClaro
);
respaldo2.position.set(0, 5.6, -0.05);
//bancaMadera.add(respaldo2);

var respaldo3 = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.6, 1.6),
    maderaClaro
);
respaldo3.position.set(0, 6.3, -0.05);
//bancaMadera.add(respaldo3);

// ---------- SOPORTE TRASERO (viga vertical que sujeta respaldo) ----------
// ---------- ASIENTO ENSANCHADO (más ancho, más cómodo) ----------

// TABLONES (3 piezas)
var tabla1 = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.6, 1.8),
    maderaClaro
);
tabla1.position.set(0, 2.9, 0.0);
//bancaMadera.add(tabla1);

var tabla2 = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.6, 1.8),
    maderaClaro
);
tabla2.position.set(0, 2.2, 0.0);
//bancaMadera.add(tabla2);

var tabla3 = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.6, 1.8),
    maderaClaro
);
tabla3.position.set(0, 1.5, 0.0);
//bancaMadera.add(tabla3);

// VIGAS LATERALES (acomodadas al nuevo ancho)
var vigaIzq = new THREE.Mesh(
    new THREE.BoxGeometry(16.4, 0.8, 0.4),
    maderaOsc
);
vigaIzq.position.set(0, 1.8, -0.95);
//bancaMadera.add(vigaIzq);

var vigaDer = new THREE.Mesh(
    new THREE.BoxGeometry(16.4, 0.8, 0.4),
    maderaOsc
);
vigaDer.position.set(0, 1.8, 0.95);
//bancaMadera.add(vigaDer);


// ---------- SOPORTES LATERALES DEL RESPALDO (uniones) ----------
var union1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.6, 1.6),
    ferreteria
);
union1.position.set(-5.8, 5.9, -0.05);
//bancaMadera.add(union1);

var union2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.6, 1.6),
    ferreteria
);
union2.position.set(5.8, 5.9, -0.05);
//bancaMadera.add(union2);

// ---------- CLAVOS/DETALLES (pequeños) ----------
var clavo1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 8),
    ferreteria
);
clavo1.position.set(-4.5, 2.9, 0.85);
//bancaMadera.add(clavo1);

var clavo2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 8),
    ferreteria
);
clavo2.position.set(4.5, 2.9, 0.85);
//bancaMadera.add(clavo2);

var clavo3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 8),
    ferreteria
);
clavo3.position.set(-4.5, 2.9, -0.85);
//bancaMadera.add(clavo3);

var clavo4 = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 8),
    ferreteria
);
clavo4.position.set(4.5, 2.9, -0.85);
//bancaMadera.add(clavo4);

// ---------- respaldo ----------
var placaDeco = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.4, 0.6),
    maderaOsc
);
placaDeco.position.set(0, 6.3, 0.9);
//bancaMadera.add(placaDeco);

// ---------- POSICIÓN FINAL: encima de la malla, centrada ----------
bancaMadera.position.set(0, 0.6, 0);

// ---------- AGREGAR A LA ESCENA ----------
//scene.add(bancaMadera);



   //codigo para js
               var banca = new THREE.Group();
               banca.add(bancaMadera,tabla1, tabla2, tabla3, vigaDer, vigaIzq, clavo1, clavo2, clavo3, clavo4, ferreteria, maderaClaro, maderaOsc, pata1, pata2, pata3, pata4, placaDeco, ref1, ref2, respaldo1, respaldo2, respaldo3, union1, union2);
       
               return banca;
       }