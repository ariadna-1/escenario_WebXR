import* as THREE from "../js/three.module.js";

  export default function mune({x,y,z}){


// ---------- MUÑECO DE NIEVE (cerca de casa derecha) ----------
var grupoMuneco = new THREE.Group();
var matBlanco = new THREE.MeshLambertMaterial({ color: 0xffffff });
var matNegro = new THREE.MeshLambertMaterial({ color: 0x000000 });
var matNaranja = new THREE.MeshLambertMaterial({ color: 0xff9900 });

var geoBaseMun = new THREE.SphereGeometry(1.1, 12, 12);
var meshBaseMun = new THREE.Mesh(geoBaseMun, matBlanco);
meshBaseMun.position.set(0, 1.0, 0);
//grupoMuneco.add(meshBaseMun);

var geoMedMun = new THREE.SphereGeometry(0.75, 12, 12);
var meshMedMun = new THREE.Mesh(geoMedMun, matBlanco);
meshMedMun.position.set(0, 2.2, 0);
//grupoMuneco.add(meshMedMun);

var geoHeadMun = new THREE.SphereGeometry(0.5, 12, 12);
var meshHeadMun = new THREE.Mesh(geoHeadMun, matBlanco);
meshHeadMun.position.set(0, 3.0, 0);
//grupoMuneco.add(meshHeadMun);

var geoNarizMun = new THREE.ConeGeometry(0.12, 0.5, 4);
var meshNarizMun = new THREE.Mesh(geoNarizMun, matNaranja);
meshNarizMun.position.set(0.4, 3.0, 0);
//grupoMuneco.add(meshNarizMun);

grupoMuneco.position.set(10, 0, 9);
//scene.add(grupoMuneco);



//codigo para js
            var mnieve = new THREE.Group();
            mnieve.add(meshBaseMun, meshHeadMun, meshMedMun, meshNarizMun, menubar);
            mnieve.position.set(x,y,z);
    
            return mnieve;
    }