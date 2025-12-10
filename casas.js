import* as THREE from "../js/three.module.js";

  export default function cass({x,y,z}){

// ---------- 6 CASAS (posicionadas alrededor de la pista) ----------

// Casa A (izq trasera)
var grupoCasaA = new THREE.Group();
var geoCasaA = new THREE.BoxGeometry(4.2, 3.4, 3.2);
var matCasaA = new THREE.MeshLambertMaterial({ color: 0xffd27f });
var meshCasaA = new THREE.Mesh(geoCasaA, matCasaA);
meshCasaA.position.set(0, 1.7, 0);
//grupoCasaA.add(meshCasaA);

var geoTechoA = new THREE.ConeGeometry(3.4, 1.8, 4);
var matTechoA = new THREE.MeshLambertMaterial({ color: 0xcc0000 });
var meshTechoA = new THREE.Mesh(geoTechoA, matTechoA);
meshTechoA.position.set(0, 3.6, 0);
//grupoCasaA.add(meshTechoA);

// Ventanas (prismas)
var geoVent = new THREE.BoxGeometry(0.8, 1.0, 0.08);
var matVent = new THREE.MeshLambertMaterial({ color: 0xffffcc });
var meshVentA1 = new THREE.Mesh(geoVent, matVent);
meshVentA1.position.set(-1.0, 2.0, 1.61);
//grupoCasaA.add(meshVentA1);
var meshVentA2 = new THREE.Mesh(geoVent, matVent);
meshVentA2.position.set(1.0, 2.0, 1.61);
//grupoCasaA.add(meshVentA2);

grupoCasaA.position.set(-26, 0, -6);
//scene.add(grupoCasaA);

// Casa B (izq frontal)
var grupoCasaB = new THREE.Group();
var geoCasaB = new THREE.BoxGeometry(3.6, 3.0, 3.0);
var matCasaB = new THREE.MeshLambertMaterial({ color: 0x99dd99 });
var meshCasaB = new THREE.Mesh(geoCasaB, matCasaB);
meshCasaB.position.set(0, 1.5, 0);
//grupoCasaB.add(meshCasaB);
var geoTechoB = new THREE.ConeGeometry(3.0, 1.6, 4);
var meshTechoB = new THREE.Mesh(geoTechoB, new THREE.MeshLambertMaterial({ color: 0xff3333 }));
meshTechoB.position.set(0, 2.95, 0);
//grupoCasaB.add(meshTechoB);

// Ventana y puerta
var meshVentB = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.06), matVent);
meshVentB.position.set(0, 1.6, 1.51);
//grupoCasaB.add(meshVentB);
var meshPuertaB = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 0.06), new THREE.MeshLambertMaterial({ color: 0x8b4513 }));
meshPuertaB.position.set(0, 0.6, 1.51);
grupoCasaB.position.set(-18, 0, 10);
//scene.add(grupoCasaB);

// Casa C (frontal derecha)
var grupoCasaC = new THREE.Group();
var geoCasaC = new THREE.BoxGeometry(4.0, 3.2, 3.2);
var matCasaC = new THREE.MeshLambertMaterial({ color: 0xff99cc });
var meshCasaC = new THREE.Mesh(geoCasaC, matCasaC);
meshCasaC.position.set(0, 1.6, 0);
//grupoCasaC.add(meshCasaC);
var geoTechoC = new THREE.ConeGeometry(3.2, 1.8, 4);
var meshTechoC = new THREE.Mesh(geoTechoC, new THREE.MeshLambertMaterial({ color: 0x006600 }));
meshTechoC.position.set(0, 3.4, 0);
//grupoCasaC.add(meshTechoC);
// Ventanas
var meshVentC1 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 0.08), matVent);
meshVentC1.position.set(-1.0, 2.0, 1.61);
//grupoCasaC.add(meshVentC1);
var meshVentC2 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 0.08), matVent);
meshVentC2.position.set(1.0, 2.0, 1.61);
//grupoCasaC.add(meshVentC2);

grupoCasaC.position.set(18, 0, 12);
//scene.add(grupoCasaC);

// Casa D (derecha trasera)
var grupoCasaD = new THREE.Group();
var geoCasaD = new THREE.BoxGeometry(3.8, 3.0, 3.0);
var matCasaD = new THREE.MeshLambertMaterial({ color: 0x66ccff });
var meshCasaD = new THREE.Mesh(geoCasaD, matCasaD);
meshCasaD.position.set(0, 1.5, 0);
//grupoCasaD.add(meshCasaD);
var geoTechoD = new THREE.ConeGeometry(2.8, 1.6, 4);
var meshTechoD = new THREE.Mesh(geoTechoD, new THREE.MeshLambertMaterial({ color: 0xcc3300 }));
meshTechoD.position.set(0, 2.9, 0);
//grupoCasaD.add(meshTechoD);
// ventana
var meshVentD = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.06), matVent);
meshVentD.position.set(0, 1.6, 1.51);
//grupoCasaD.add(meshVentD);

grupoCasaD.position.set(26, 0, -6);
//scene.add(grupoCasaD);

// Casa E (izq centro)
var grupoCasaE = new THREE.Group();
var geoCasaE = new THREE.BoxGeometry(3.6, 2.8, 3.0);
var matCasaE = new THREE.MeshLambertMaterial({ color: 0xffe6a8 });
var meshCasaE = new THREE.Mesh(geoCasaE, matCasaE);
meshCasaE.position.set(0, 1.4, 0);
//grupoCasaE.add(meshCasaE);
var geoTechoE = new THREE.ConeGeometry(2.8, 1.5, 4);
var meshTechoE = new THREE.Mesh(geoTechoE, new THREE.MeshLambertMaterial({ color: 0x993333 }));
meshTechoE.position.set(0, 2.7, 0);
//grupoCasaE.add(meshTechoE);
var meshVentE = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.7, 0.06), matVent);
meshVentE.position.set(0, 1.4, 1.51);
//grupoCasaE.add(meshVentE);

grupoCasaE.position.set(-6, 0, -14);
//scene.add(grupoCasaE);

// Casa F (der centro)
var grupoCasaF = new THREE.Group();
var geoCasaF = new THREE.BoxGeometry(3.8, 3.0, 3.2);
var matCasaF = new THREE.MeshLambertMaterial({ color: 0xd3a8ff });
var meshCasaF = new THREE.Mesh(geoCasaF, matCasaF);
meshCasaF.position.set(0, 1.5, 0);
//grupoCasaF.add(meshCasaF);

var geoTechoF = new THREE.ConeGeometry(3.0, 1.6, 4);
var meshTechoF = new THREE.Mesh(geoTechoF, new THREE.MeshLambertMaterial({ color: 0xff3333 }));
meshTechoF.position.set(0, 2.95, 0);
//grupoCasaF.add(meshTechoF);

var meshVentF = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.06), matVent);
meshVentF.position.set(0, 1.6, 1.51);
//grupoCasaF.add(meshVentF);

grupoCasaF.position.set(8, 0, -14);
//scene.add(grupoCasaF);

// Casa A
grupoCasaA.add(meshCasaA, meshTechoA, meshVentA1, meshVentA2);

// Casa B
grupoCasaB.add(meshCasaB, meshTechoB, meshVentB, meshPuertaB);

// Casa C
grupoCasaC.add(meshCasaC, meshTechoC, meshVentC1, meshVentC2);

// Casa D
grupoCasaD.add(meshCasaD, meshTechoD, meshVentD);

// Casa E
grupoCasaE.add(meshCasaE, meshTechoE, meshVentE);

// Casa F
grupoCasaF.add(meshCasaF, meshTechoF, meshVentF);


//codigo para js
            var casas = new THREE.Group();
            casas.add(grupoCasaA, grupoCasaB, grupoCasaC, grupoCasaD, grupoCasaE, grupoCasaF);
            casas.position.set(x,y,z);
    
            return casas;
    }