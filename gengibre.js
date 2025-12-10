import* as THREE from "../js/three.module.js";

  export default function gen({x,y,z}){

     // Espacio para colocar los objetos

var casa2 = new THREE.Group();

//MATERIALES
var matGalleta = new THREE.MeshLambertMaterial({ color: 0xb87333 });
var matNieve    = new THREE.MeshLambertMaterial({ color: 0xffffff });
var matVentana  = new THREE.MeshLambertMaterial({ color: 0xffffcc });
var matPuerta   = new THREE.MeshLambertMaterial({ color: 0xffcc99 });


// BASE
var geoBase = new THREE.BoxGeometry(10, 5, 6);
var base = new THREE.Mesh(geoBase, matGalleta);
base.position.set(0, 2.5, 0);
//casa2.add(base);


// TECHO 
// Piso 1
var geoT1 = new THREE.BoxGeometry(11, 1, 7);
var t1 = new THREE.Mesh(geoT1, matNieve);
t1.position.set(0, 5.5, 0);
//casa2.add(t1);

// Piso 2
var geoT2 = new THREE.BoxGeometry(9, 1, 5);
var t2 = new THREE.Mesh(geoT2, matNieve);
t2.position.set(0, 6.5, 0);
//casa2.add(t2);

// Piso 3
var geoT3 = new THREE.BoxGeometry(7, 1, 3);
var t3 = new THREE.Mesh(geoT3, matNieve);
t3.position.set(0, 7.5, 0);
//casa2.add(t3);

// Piso 4
var geoT4 = new THREE.BoxGeometry(5, 1, 2);
var t4 = new THREE.Mesh(geoT4, matNieve);
t4.position.set(0, 8.5, 0);
//casa2.add(t4);


// VENTANAS
var geoVent = new THREE.BoxGeometry(1.5, 1.5, 0.2);

var v1 = new THREE.Mesh(geoVent, matVentana);
v1.position.set(-3, 3, 3.1);
//casa2.add(v1);

var v2 = new THREE.Mesh(geoVent, matVentana);
v2.position.set(3, 3, 3.1);
//casa2.add(v2);


// PUERTA
var geoPuerta = new THREE.BoxGeometry(2, 3, 0.2);
var puerta = new THREE.Mesh(geoPuerta, matPuerta);
puerta.position.set(0, 1.7, 3.1);
//casa2.add(puerta);

// POSICIÓN
casa2.position.set(0, 0, 0);
//scene.add(casa2);


   //codigo para js
               var gengibre = new THREE.Group();
               gengibre.add(base, casa2, puerta, t1, t2, t3, t4, v1, v2);
       
               return gengibre;
       }