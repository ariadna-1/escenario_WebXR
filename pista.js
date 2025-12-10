import* as THREE from "../js/three.module.js";

  export default function ald1({x,y,z}){

// ---------- PISTA DE HIELO (RECTANGULAR BRILLANTE) ----------
var geoPista = new THREE.BoxGeometry(26, 0.15, 14);
var matPista = new THREE.MeshLambertMaterial({ color: 0xaee6ff });
var meshPista = new THREE.Mesh(geoPista, matPista);
meshPista.position.set(0, 0.1, 0);
//scene.add(meshPista);

// Borde de nieve alrededor de la pista (plano alzado)
var geoBorde = new THREE.BoxGeometry(28, 0.2, 16);
var matBorde = new THREE.MeshLambertMaterial({ color: 0xffffff });
var meshBorde = new THREE.Mesh(geoBorde, matBorde);
meshBorde.position.set(0, 0.21, 0);
//scene.add(meshBorde);

// ---------- PUESTO / KIOSCO (frontal de la pista) ----------
var grupoKiosco = new THREE.Group();

var geoKBase = new THREE.BoxGeometry(3.2, 1.2, 2.2);
var matKBase = new THREE.MeshLambertMaterial({ color: 0xffe0b2 });
var meshKBase = new THREE.Mesh(geoKBase, matKBase);
meshKBase.position.set(0, 0.6, 8);
//grupoKiosco.add(meshKBase);

// Tejadillo simple
var geoKTecho = new THREE.ConeGeometry(2.4, 1.2, 4);
var matKTecho = new THREE.MeshLambertMaterial({ color: 0xff3333 });
var meshKTecho = new THREE.Mesh(geoKTecho, matKTecho);
meshKTecho.position.set(0, 1.55, 8);
//grupoKiosco.add(meshKTecho);

// Mostrador frontal (rectangular)
var geoMost = new THREE.BoxGeometry(2.6, 0.6, 0.3);
var matMost = new THREE.MeshLambertMaterial({ color: 0xd35400 });
var meshMost = new THREE.Mesh(geoMost, matMost);
meshMost.position.set(0, 0.9, 9.1);
//grupoKiosco.add(meshMost);

grupoKiosco.position.set(0, 0, 8);
//scene.add(grupoKiosco);


//codigo para js
            var pista = new THREE.Group();
            pista.add(meshBorde, meshKBase, meshKTecho, matMost, matPista);
            pista.position.set(x,y,z);
    
            return pista;
    }