import* as THREE from "../js/three.module.js";

  export default function duen({x,y,z}){


     // Espacio para colocar los objetos


//        DUENDE 
var grupoDuende = new THREE.Group();

// ----- CUERPO -----
var cuerpoD = new THREE.Mesh(
    new THREE.CylinderGeometry(2.2, 2.4, 4.5, 10),
    new THREE.MeshLambertMaterial({ color: 0x00aa00 })
);
cuerpoD.position.set(6, 14, 2);
//grupoDuende.add(cuerpoD);

// ----- CINTURÓN -----
var cinturonD = new THREE.Mesh(
    new THREE.CylinderGeometry(2.3, 2.3, 0.6, 10),
    new THREE.MeshLambertMaterial({ color: 0x5b2e00 })
);
cinturonD.position.set(6, 12.5, 2);
//grupoDuende.add(cinturonD);

// ----- CABEZA -----
var cabezaD = new THREE.Mesh(
    new THREE.SphereGeometry(1.8, 10, 10),
    new THREE.MeshLambertMaterial({ color: 0xffd7b5 })
);
cabezaD.position.set(6, 17.3, 2);
//grupoDuende.add(cabezaD);

// ----- OJOS -----
var ojoDL = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0x000000 })
);
ojoDL.position.set(5.5, 17.5, 4);
//grupoDuende.add(ojoDL);

var ojoDR = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0x000000 })
);
ojoDR.position.set(6.5, 17.5, 4);
//grupoDuende.add(ojoDR);

// ----- NARIZ -----
var narizD = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0xff9999 })
);
narizD.position.set(6, 16.9, 4.1);
//grupoDuende.add(narizD);

// ----- OREJAS -----
var orejaL = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 1.2, 8),
    new THREE.MeshLambertMaterial({ color: 0xffd7b5 })
);
orejaL.position.set(4.5, 17.2, 2);
orejaL.rotation.z = 0.6;
//grupoDuende.add(orejaL);

var orejaR = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 1.2, 8),
    new THREE.MeshLambertMaterial({ color: 0xffd7b5 })
);
orejaR.position.set(7.5, 17.2, 2);
orejaR.rotation.z = -0.6;
//grupoDuende.add(orejaR);

// ----- GORRO BASE -----
var gorroBaseD = new THREE.Mesh(
    new THREE.CylinderGeometry(1.9, 1.9, 1, 10),
    new THREE.MeshLambertMaterial({ color: 0xdd0000 })
);
gorroBaseD.position.set(6, 18.9, 2);
//grupoDuende.add(gorroBaseD);

// ----- GORRO -----
var gorroD = new THREE.Mesh(
    new THREE.ConeGeometry(2, 3.5, 10),
    new THREE.MeshLambertMaterial({ color: 0xdd0000 })
);
gorroD.position.set(6, 21.5, 2);
//grupoDuende.add(gorroD);

// ----- POMPÓN -----
var pomponD = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0xffffff })
);
pomponD.position.set(6, 23.5, 2);
//grupoDuende.add(pomponD);

// ----- BRAZOS -----
var brazoDL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 3.5, 8),
    new THREE.MeshLambertMaterial({ color: 0x00aa00 })
);
brazoDL.position.set(3.6, 14.2, 2);
brazoDL.rotation.z = 1.2;
//grupoDuende.add(brazoDL);

var brazoDR = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 3.5, 8),
    new THREE.MeshLambertMaterial({ color: 0x00aa00 })
);
brazoDR.position.set(8.4, 14.2, 2);
brazoDR.rotation.z = -1.2;
//grupoDuende.add(brazoDR);

// ----- MANOS -----
var manoDL = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0xffffcc })
);
manoDL.position.set(2.5, 14, 2.5);
//grupoDuende.add(manoDL);

var manoDR = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0xffffcc })
);
manoDR.position.set(9.5, 14, 2.5);
//grupoDuende.add(manoDR);

// ----- BOTAS -----
var botaDL = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 1, 2.5),
    new THREE.MeshLambertMaterial({ color: 0x001133 })
);
botaDL.position.set(4.8, 11, 3);
//grupoDuende.add(botaDL);

var botaDR = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 1, 2.5),
    new THREE.MeshLambertMaterial({ color: 0x001133 })
);
botaDR.position.set(7.2, 11, 3);
//grupoDuende.add(botaDR);

// ----- POSICIÓN FINAL -----
grupoDuende.position.set(0, 0, 1.5);
//scene.add(grupoDuende);


   //codigo para js
               var duende = new THREE.Group();
               duende.add(botaDL, botaDR, brazoDL, brazoDR, cabezaD, cinturonD, cuerpoD, duende, gorroBaseD, gorroD, grupoDuende, manoDL, manoDR, narizD, ojoDL, ojoDR, orejaL, orejaR, pomponD);
       
               return duende;
       }