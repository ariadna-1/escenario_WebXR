import* as THREE from "../js/three.module.js";

  export default function ren({x,y,z}){



     // Espacio para colocar los objetos

// =================== RENO ESTÉTICO 2.0 ===================
var reno = new THREE.Group();

// Materiales- colores
var marron = new THREE.MeshStandardMaterial({ color: 0x7a4b27 });
var marronOsc = new THREE.MeshStandardMaterial({ color: 0x5b381f });
var crema = new THREE.MeshStandardMaterial({ color: 0xd8b58a });
var negro = new THREE.MeshStandardMaterial({ color: 0x111111 });
var rojo = new THREE.MeshStandardMaterial({ color: 0xff2e2e });

// ====== CUERPO ======
var cuerpo = new THREE.Mesh(
    new THREE.BoxGeometry(5, 2, 2),
    marron
);
cuerpo.position.set(0, 6, 0);
//reno.add(cuerpo);

// ====== PECHO ======
var pecho = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 1.3, 1.7),
    crema
);
pecho.position.set(1.3, 5.9, 0);
//reno.add(pecho);

// ====== CUELLO ======
var cuello = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 1.8, 1.4),
    marron
);
cuello.position.set(2.8, 7, 0);
//reno.add(cuello);

// ====== CABEZA ======
var cabeza = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 1.6, 1.5),
    marron
);
cabeza.position.set(4, 7.8, 0);
//reno.add(cabeza);

// ====== HOCICO ======
var hocico = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.9, 0.9),
    marronOsc
);
hocico.position.set(4.9, 7.55, 0);
//reno.add(hocico);

// ====== NARIZ ROJA ======
var nariz = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 12, 12),
    rojo
);
nariz.position.set(5.4, 7.55, 0);
//reno.add(nariz);

// ====== OJOS GRANDES ======
var ojo1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 8),
    negro
);
ojo1.position.set(4.35, 8.05, 0.45);
//reno.add(ojo1);

var ojo2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 8),
    negro
);
ojo2.position.set(4.35, 8.05, -0.45);
//reno.add(ojo2);

// ====== OREJAS ======
var oreja1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.7, 0.25),
    marron
);
oreja1.position.set(3.6, 8.4, 0.7);
//reno.add(oreja1);

var oreja2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.7, 0.25),
    marron
);
oreja2.position.set(3.6, 8.4, -0.7);
//reno.add(oreja2);

// ====== COLA ======
var cola = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.6, 0.6),
    marronOsc
);
cola.position.set(-2.7, 6.8, 0);
//reno.add(cola);

// ====== PATAS MÁS ESTÉTICAS ======
var pata1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 2.8, 8),
    marronOsc
);
pata1.position.set(-1.3, 4.6, 0.7);
//reno.add(pata1);

var pata2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 2.8, 8),
    marronOsc
);
pata2.position.set(1.3, 4.6, 0.7);
//reno.add(pata2);

var pata3 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 2.8, 8),
    marronOsc
);
pata3.position.set(-1.3, 4.6, -0.7);
//reno.add(pata3);

var pata4 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 2.8, 8),
    marronOsc
);
pata4.position.set(1.3, 4.6, -0.7);
//reno.add(pata4);

// ====== ASTAS MÁS BONITAS ======

// Asta izquierda base
var astaI1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.4, 0.25),
    marronOsc
);
astaI1.position.set(3.8, 9, -0.4);
//reno.add(astaI1);

// Ramas
var astaI2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.9, 0.18),
    marronOsc
);
astaI2.position.set(4.2, 9.6, -0.8);
//reno.add(astaI2);

var astaI3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.7, 0.18),
    marronOsc
);
astaI3.position.set(3.4, 9.8, -0.55);
//reno.add(astaI3);

// Asta derecha base
var astaD1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.4, 0.25),marronOsc);
astaD1.position.set(3.8, 9, 0.4);
//reno.add(astaD1);

// Ramas
var astaD2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.9, 0.18),
    marronOsc
);
astaD2.position.set(4.2, 9.6, 0.8);
//reno.add(astaD2);

var astaD3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.7, 0.18),
    marronOsc
);
astaD3.position.set(3.4, 9.8, 0.55);
//reno.add(astaD3);

// ====== POSICIÓN FINAL ======
reno.position.set(12, 2, 6);

// Añadir a la escena
//scene.add(reno);


   //codigo para js
               var reno = new THREE.Group();
               reno.add(cuerpo, pecho, cuello, cabeza, hocico, nariz, ojo1, ojo2, oreja1, oreja2, cola, pata1, pata2, pata3, pata4, astaI1, astaI2, astaI3, astaD1, astaD2, astaD3);
       
               return reno;
       }