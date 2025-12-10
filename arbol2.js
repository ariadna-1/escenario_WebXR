import* as THREE from "../js/three.module.js";

  export default function arb2({x,y,z}){

var grupoArbol = new THREE.Group();

var tronco = new THREE.Mesh(
  new THREE.CylinderGeometry(0.5, 0.5, 2, 6),
  new THREE.MeshLambertMaterial({ color: 0x8b4513 })
);
tronco.position.set(0, 1, 0);
//grupoArbol.add(tronco);

var hoja1 = new THREE.Mesh(
  new THREE.ConeGeometry(2, 2.5, 6),
  new THREE.MeshLambertMaterial({ color: 0x0b6623 })
);
hoja1.position.set(0, 2.5, 0);
//grupoArbol.add(hoja1);

var hoja2 = new THREE.Mesh(
  new THREE.ConeGeometry(1.6, 2.0, 6),
  new THREE.MeshLambertMaterial({ color: 0x0e8030 })
);
hoja2.position.set(0, 3.6, 0);
//grupoArbol.add(hoja2);

var hoja3 = new THREE.Mesh(
  new THREE.ConeGeometry(1.2, 1.6, 6),
  new THREE.MeshLambertMaterial({ color: 0x1aa347 })
);
hoja3.position.set(0, 4.4, 0);
//grupoArbol.add(hoja3);

grupoArbol.position.set(-9, 0, -9);
//scene.add(grupoArbol);


   //codigo para js
               var arbol2 = new THREE.Group();
               arbol2.add(grupoArbol, hoja1, hoja2, hoja3, tronco);
       
               return arbol2;
       }