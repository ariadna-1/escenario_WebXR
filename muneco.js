import* as THREE from "../js/three.module.js";

  export default function mune2({x,y,z}){


//  empieza Muñeco de nieve hecho con figuras geométricas
var grupoNieve = new THREE.Group();

//  Materiales
var matBlanco = new THREE.MeshLambertMaterial({ color: 0xffffff });
var matNegro = new THREE.MeshLambertMaterial({ color: 0x000000 });
var matNaranja = new THREE.MeshLambertMaterial({ color: 0xffa500 });

// Cuerpo (3 esferas)
var cuerpoAbajo = new THREE.Mesh(new THREE.SphereGeometry(1.5, 10, 10), matBlanco);
cuerpoAbajo.position.set(0, 1.5, 0);
//grupoNieve.add(cuerpoAbajo);

var cuerpoMedio = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 10), matBlanco);
cuerpoMedio.position.set(0, 3.3, 0);
//grupoNieve.add(cuerpoMedio);

var cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.8, 10, 10), matBlanco);
cabeza.position.set(0, 4.8, 0);
//grupoNieve.add(cabeza);

//  Sombrero
var baseSombrero = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.2, 8), matNegro);
baseSombrero.position.set(0, 5.4, 0);
//grupoNieve.add(baseSombrero);

var copaSombrero = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.0, 8), matNegro);
copaSombrero.position.set(0, 5.9, 0);
//grupoNieve.add(copaSombrero);

// Ojos (2 esferas pequeñas)
var ojoIzq = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), matNegro);
ojoIzq.position.set(-0.25, 4.9, 0.75);
//grupoNieve.add(ojoIzq);

var ojoDer = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), matNegro);
ojoDer.position.set(0.25, 4.9, 0.75);
//grupoNieve.add(ojoDer);

// Nariz (cono naranja)
var nariz = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.6, 6), matNaranja);
nariz.position.set(0, 4.8, 0.9);
nariz.rotation.x = 1.5;
//grupoNieve.add(nariz);

//  Botones (3 esferas negras)
var boton1 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), matNegro);
boton1.position.set(0, 3.5, 1.1);
//grupoNieve.add(boton1);

var boton2 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), matNegro);
boton2.position.set(0, 2.8, 1.2);
//grupoNieve.add(boton2);

var boton3 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), matNegro);
boton3.position.set(0, 2.1, 1.1);
//grupoNieve.add(boton3);

// Brazos (cilindros marrones)
var matBrazo = new THREE.MeshLambertMaterial({ color: 0x8b4513 });
var brazoIzq = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2, 6), matBrazo);
brazoIzq.position.set(-1.4, 3.4, 0);
brazoIzq.rotation.z = 2.2;
//grupoNieve.add(brazoIzq);

var brazoDer = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2, 6), matBrazo);
brazoDer.position.set(1.4, 3.4, 0);
brazoDer.rotation.z = -2.2;
//grupoNieve.add(brazoDer);

//codigo para js
            var muneco = new THREE.Group();
            muneco.add(grupoNieve, cabeza, copaSombrero, cuerpoAbajo, cuerpoMedio, caches, nariz, baseSombrero, brazoDer, brazoIzq, boton1, boton2, boton3, ojoDer, ojoIzq, copaSombrero);
            muneco.position.set(x,y,z);
    
            return muneco;
    }