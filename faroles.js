import* as THREE from "../js/three.module.js";

  export default function ald1({x,y,z}){


// ---------- FAROLES (4 esquinas de la pista) ----------
var matFarol = new THREE.MeshLambertMaterial({ color: 0x222222 });
var matLuzFarol = new THREE.MeshLambertMaterial({ color: 0xffff99 });

var farol1 = new THREE.Group();
var geoFarolPost = new THREE.CylinderGeometry(0.12, 0.12, 3.2, 6);
var meshFarolPost1 = new THREE.Mesh(geoFarolPost, matFarol);
meshFarolPost1.position.set(0, 1.6, 0);
//farol1.add(meshFarolPost1);

var geoFarolTop = new THREE.BoxGeometry(0.6, 0.6, 0.6);
var meshFarolTop1 = new THREE.Mesh(geoFarolTop, matLuzFarol);
meshFarolTop1.position.set(0, 2.1, 0);
//farol1.add(meshFarolTop1);

farol1.position.set(-13, 0, 7);
//scene.add(farol1);

var farol2 = new THREE.Group();
var meshFarolPost2 = new THREE.Mesh(geoFarolPost, matFarol);
meshFarolPost2.position.set(0, 1.6, 0);
//farol2.add(meshFarolPost2);
var meshFarolTop2 = new THREE.Mesh(geoFarolTop, matLuzFarol);
meshFarolTop2.position.set(0, 2.1, 0);
farol2.add(meshFarolTop2);
farol2.position.set(13, 0, 7);
//scene.add(farol2);

var farol3 = new THREE.Group();
var meshFarolPost3 = new THREE.Mesh(geoFarolPost, matFarol);
meshFarolPost3.position.set(0, 1.6, 0);
//farol3.add(meshFarolPost3);
var meshFarolTop3 = new THREE.Mesh(geoFarolTop, matLuzFarol);
meshFarolTop3.position.set(0, 2.1, 0);
//farol3.add(meshFarolTop3);
farol3.position.set(-13, 0, -7);
//scene.add(farol3);

var farol4 = new THREE.Group();
var meshFarolPost4 = new THREE.Mesh(geoFarolPost, matFarol);
meshFarolPost4.position.set(0, 1.6, 0);
//farol4.add(meshFarolPost4);
var meshFarolTop4 = new THREE.Mesh(geoFarolTop, matLuzFarol);
meshFarolTop4.position.set(0, 2.1, 0);
farol4.add(meshFarolTop4);
farol4.position.set(13, 0, -7);
//scene.add(farol4);


//codigo para js
            var aldea = new THREE.Group();
            aldea.add(farol1, farol2, farol3, farol4, meshFarolPost1, meshFarolPost2, meshFarolPost3, meshFarolPost4, meshFarolTop1, meshFarolTop2, meshFarolTop3, meshFarolTop4
                
            );
            aldea.position.set(x,y,z);
    
            return aldea;
    }