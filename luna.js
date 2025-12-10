import* as THREE from "../js/three.module.js";

  export default function lunaa({x,y,z}){


// ---------- CIELO / LUNA (luna estática por ahora) ----------
var geoCielo = new THREE.SphereGeometry(220, 24, 24);
var matCielo = new THREE.MeshLambertMaterial({ color: 0x041634, side: THREE.BackSide });
var meshCielo = new THREE.Mesh(geoCielo, matCielo);
//scene.add(meshCielo);

var geoLuna = new THREE.SphereGeometry(4.0, 20, 20);
var matLuna = new THREE.MeshLambertMaterial({ color: 0xffffcc });
var meshLuna = new THREE.Mesh(geoLuna, matLuna);
meshLuna.position.set(-30, 48, -20);
//scene.add(meshLuna);

//codigo para js
            var luna = new THREE.Group();
            luna.add(meshCielo, meshLuna);
            luna.position.set(x,y,z);
    
            return luna;
    }