import* as THREE from "../js/three.module.js";

  export default function eng({x,y,z}){


     // Espacio para colocar los objetos

var union5Renos = new THREE.Group();
//scene.add(union5Renos);

//  SEPARACIÓN 
var separacion = 3.2;


// ENGANCHES  

// ENGANCHE RENO 1
var enganche1 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshLambertMaterial({ color: 0x5C3317 })
);
enganche1.position.set(28, 6, 0);
//union5Renos.add(enganche1);


// ENGANCHE RENO 2 
var enganche2 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshLambertMaterial({ color: 0x5C3317 })
);
enganche2.position.set(15, 6, -separacion);
//union5Renos.add(enganche2);


// ENGANCHE RENO 3 
var enganche3 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshLambertMaterial({ color: 0x5C3317 })
);
enganche3.position.set(15, 6, separacion);
//union5Renos.add(enganche3);


//  ENGANCHE RENO 4 
var enganche4 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshLambertMaterial({ color: 0x5C3317 })
);
enganche4.position.set(5, 6, -separacion);
//union5Renos.add(enganche4);


//  ENGANCHE RENO 5
var enganche5 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshLambertMaterial({ color: 0x5C3317 })
);
enganche5.position.set(5, 6, separacion);
//union5Renos.add(enganche5);



// CUERDAS

//  RAMALES 2 y 3

// Izquierda
var ramalMedioIzq = new THREE.Mesh(
    new THREE.BoxGeometry(13, 1, 1),
    new THREE.MeshLambertMaterial({ color: 0x7A4315 })
);
ramalMedioIzq.position.set(21, 6, -separacion);
//union5Renos.add(ramalMedioIzq);

// Derecha
var ramalMedioDer = new THREE.Mesh(
    new THREE.BoxGeometry(13, 1, 1),
    new THREE.MeshLambertMaterial({ color: 0x7A4315 })
);
ramalMedioDer.position.set(21, 6, separacion);
//union5Renos.add(ramalMedioDer);


//RAMALES LARGOS 

// Izquierda
var ramalBackIzq = new THREE.Mesh(
    new THREE.BoxGeometry(20, 1, 1),
    new THREE.MeshLambertMaterial({ color: 0x6A3812 })
);
ramalBackIzq.position.set(12, 6, -separacion);
//union5Renos.add(ramalBackIzq);

// Derecha
var ramalBackDer = new THREE.Mesh(
    new THREE.BoxGeometry(20, 1, 1),
    new THREE.MeshLambertMaterial({ color: 0x6A3812 })
);
ramalBackDer.position.set(12, 6, separacion);
//union5Renos.add(ramalBackDer);



// BARRA CENTRAL 

var barraCentral = new THREE.Mesh(
    new THREE.BoxGeometry(23, 1.2, 1.2),
    new THREE.MeshLambertMaterial({ color: 0x8B4513 })
);
barraCentral.position.set(20, 6, 0);
//union5Renos.add(barraCentral);


// ===== POSICIÓN GENERAL DEL GRUPO =====
//union5Renos.position.set(-10, 0, 0);
union5Renos.add(
    enganche1, enganche2, enganche3, enganche4, enganche5, ramalMedioIzq, ramalMedioDer, ramalBackIzq, ramalBackDer, barraCentral);

   //codigo para js
               var enganche = new THREE.Group();
            //muneco.add(grupoNieve, cabeza, copaSombrero, cuerpoAbajo, cuerpoMedio, caches, nariz, baseSombrero, brazoDer, brazoIzq, boton1, boton2, boton3, ojoDer, ojoIzq, copaSombrero);
               enganche.add(union5Renos);
               return enganche;
       }