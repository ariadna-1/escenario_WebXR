import* as THREE from "../js/three.module.js";

  export default function esf({x,y,z}){


     // Espacio para colocar los objetos
// ===============================
//   ESFERA NAVIDEÑA MODELO 2
// ===============================

var grupoEsfera2 = new THREE.Group();

// ---- ESFERA PRINCIPAL BLANCA ----
var base2 = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 18, 18),
    new THREE.MeshLambertMaterial({ color: 0xffffff })
);
base2.position.set(0, 9, 0);
//grupoEsfera2.add(base2);

// ---- AROS ROJOS DECORATIVOS ----
var aro1 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.15, 2.15, 0.25, 14),
    new THREE.MeshLambertMaterial({ color: 0xcc0000 })
);
aro1.position.set(0, 9.9, 0);
//grupoEsfera2.add(aro1);

var aro2 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.15, 2.15, 0.25, 14),
    new THREE.MeshLambertMaterial({ color: 0xcc0000 })
);
aro2.position.set(0, 8.3, 0);
//grupoEsfera2.add(aro2);

// ---- FRANJA DORADA CENTRAL ----
var franja2 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.18, 2.18, 0.4, 14),
    new THREE.MeshLambertMaterial({ color: 0xffdd44 })
);
franja2.position.set(0, 9, 0);
//grupoEsfera2.add(franja2);

// ---- TAPÓN SUPERIOR ----
var tapa2 = new THREE.Mesh(
    new THREE.ConeGeometry(0.9, 1.5, 10),
    new THREE.MeshLambertMaterial({ color: 0xcccccc })
);
tapa2.position.set(0, 11.2, 0);
//grupoEsfera2.add(tapa2);

// ---- BASE TAPÓN ----
var baseTap2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.6, 0.4, 10),
    new THREE.MeshLambertMaterial({ color: 0xaaaaaa })
);
baseTap2.position.set(0, 10.3, 0);
//grupoEsfera2.add(baseTap2);

// ---- GANCHO ----
var gancho2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 1.3, 8),
    new THREE.MeshLambertMaterial({ color: 0xffcc99 })
);
gancho2.position.set(0, 12.8, 0);
//grupoEsfera2.add(gancho2);

// ---- PEQUEÑAS ESFERAS DECORATIVAS ----
var mini1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 10, 10),
    new THREE.MeshLambertMaterial({ color: 0xcc0000 })
);
mini1.position.set(1.4, 9.6, 1.6);
//grupoEsfera2.add(mini1);

var mini2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 10, 10),
    new THREE.MeshLambertMaterial({ color: 0xcc0000 })
);
mini2.position.set(-1.4, 8.8, 1.4);
//grupoEsfera2.add(mini2);

var mini3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 10, 10),
    new THREE.MeshLambertMaterial({ color: 0xcc0000 })
);
mini3.position.set(1.3, 8.7, -1.7);
//grupoEsfera2.add(mini3);

var mini4 = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 10, 10),
    new THREE.MeshLambertMaterial({ color: 0xcc0000 })
);
mini4.position.set(-1.3, 9.4, -1.5);
//grupoEsfera2.add(mini4);

// ---- POSICIÓN FINAL ----
grupoEsfera2.position.set(0, 0, 0);
//scene.add(grupoEsfera2);


   //codigo para js
               var esfera2 = new THREE.Group();
               esfera2.add(aro1, aro2,base2, baseTap2,franja2, gancho2, grupoEsfera2, mini1, mini2,mini3,mini4, tapa2);
       
               return esfera2;
       }