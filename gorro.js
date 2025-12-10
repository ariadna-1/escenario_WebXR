import* as THREE from "../js/three.module.js";

  export default function gor({x,y,z}){


     // Espacio para colocar los objetos

// Gorro de Santa Claus
var grupoGorro = new THREE.Group();

var franja = new THREE.Mesh(
  new THREE.CylinderGeometry(1.2, 1.2, 0.4, 8),
  new THREE.MeshLambertMaterial({ color: 0xffffff })
);
franja.position.set(0, 0.2, 0);
//grupoGorro.add(franja);

var conoGorro = new THREE.Mesh(
  new THREE.ConeGeometry(1.2, 2.5, 8),
  new THREE.MeshLambertMaterial({ color: 0xff0000 })
);
conoGorro.position.set(0, 1.6, 0);
//grupoGorro.add(conoGorro);

var pompon = new THREE.Mesh(
  new THREE.SphereGeometry(0.4, 10, 10),
  new THREE.MeshLambertMaterial({ color: 0xffffff })
);
pompon.position.set(0, 3.0, 0);
//grupoGorro.add(pompon);

grupoGorro.position.set(-9, 0, 9);
//scene.add(grupoGorro);

 //codigo para js
               var gorro = new THREE.Group();
               gorro.add(franja, conoGorro, pompon, grupoGorro);
       
               return gorro;
       }