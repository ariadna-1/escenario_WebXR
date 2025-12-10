import* as THREE from "../js/three.module.js";

  export default function cam1({x,y,z}){


// ---------- CAMINOS MARRONES ----------
var matCamino = new THREE.MeshLambertMaterial({ color: 0x7a5230 });

// Camino principal (recto frente a pista)
var geoCam1 = new THREE.BoxGeometry(40, 0.1, 8);
var meshCam1 = new THREE.Mesh(geoCam1, matCamino);
meshCam1.position.set(0, 0.05, 12);
//scene.add(meshCam1);

// Camino lateral izquierdo
var geoCam2 = new THREE.BoxGeometry(20, 0.1, 6);
var meshCam2 = new THREE.Mesh(geoCam2, matCamino);
meshCam2.position.set(-20, 0.05, 0);
//scene.add(meshCam2);

// Camino lateral derecho
var geoCam3 = new THREE.BoxGeometry(20, 0.1, 6);
var meshCam3 = new THREE.Mesh(geoCam3, matCamino);
meshCam3.position.set(20, 0.05, 0);
//scene.add(meshCam3);

// Pequeños senderos (frente a casas)
var geoCam4 = new THREE.BoxGeometry(10, 0.1, 4);
var meshCam4 = new THREE.Mesh(geoCam4, matCamino);
meshCam4.position.set(-10, 0.05, 6);
//scene.add(meshCam4);

var meshCam5 = new THREE.Mesh(geoCam4, matCamino);
meshCam5.position.set(10, 0.05, 6);
//scene.add(meshCam5);

//codigo para js
            var caminos = new THREE.Group();
            caminos.add(meshCam1, meshCam2, meshCam3, meshCam4, meshCam5);
            caminos.position.set(x,y,z);
    
            return caminos;
    }
