import* as THREE from "../js/three.module.js";

  export default function san({x,y,z}){



     // Espacio para colocar los objetos

//   SANTA 
var grupoSanta = new THREE.Group();

//  CUERPO 
var cuerpo = new THREE.Mesh(
    new THREE.CylinderGeometry(3, 3.2, 5, 10),
    new THREE.MeshLambertMaterial({ color: 0xdd0000 })
);
cuerpo.position.set(0, 14.5, 2);
//grupoSanta.add(cuerpo);

// CINTURÓN 
var cinturon = new THREE.Mesh(
    new THREE.CylinderGeometry(3.1, 3.1, 0.8, 10),
    new THREE.MeshLambertMaterial({ color: 0x111111 })
);
cinturon.position.set(0, 12.8, 2);
//grupoSanta.add(cinturon);

// CABEZA 
var cabeza = new THREE.Mesh(
    new THREE.SphereGeometry(2.2, 12, 12),
    new THREE.MeshLambertMaterial({ color: 0xffd7b5 })
);
cabeza.position.set(0, 18.5, 2);
//grupoSanta.add(cabeza);

// OJOS 
var ojoL = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0x000000 })
);
ojoL.position.set(-0.6, 18.7, 4);
//grupoSanta.add(ojoL);

var ojoR = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0x000000 })
);
ojoR.position.set(0.6, 18.7, 4);
//grupoSanta.add(ojoR);

//  NARIZ 
var nariz = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0xff9999 })
);
nariz.position.set(0, 18.1, 4.2);
//grupoSanta.add(nariz);

// BARBA 
var barba = new THREE.Mesh(
    new THREE.SphereGeometry(2.3, 10, 10),
    new THREE.MeshLambertMaterial({ color: 0xffffff })
);
barba.scale.set(1.0, 0.6, 0.9);
barba.position.set(0, 17.2, 3.6);
//grupoSanta.add(barba);

// GORRO BASE 
var gorroBase = new THREE.Mesh(
    new THREE.CylinderGeometry(2.3, 2.3, 1.2, 10),
    new THREE.MeshLambertMaterial({ color: 0xffffff })
);
gorroBase.position.set(0, 20.1, 2);
//grupoSanta.add(gorroBase);

//  GORRO 
var gorro = new THREE.Mesh(
    new THREE.ConeGeometry(2.4, 4, 10),
    new THREE.MeshLambertMaterial({ color: 0xdd0000 })
);
gorro.position.set(0, 23, 2);
//grupoSanta.add(gorro);

//  POMPÓN 
var pompon = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 10, 10),
    new THREE.MeshLambertMaterial({ color: 0xffffff })
);
pompon.position.set(0, 25.1, 2);
//grupoSanta.add(pompon);

// BOTONES 
var boton1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0x111111 })
);
boton1.position.set(0, 15.2, 4.8);
//grupoSanta.add(boton1);

var boton2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0x111111 })
);
boton2.position.set(0, 14.2, 4.8);
//grupoSanta.add(boton2);

var boton3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0x111111 })
);
boton3.position.set(0, 13.2, 4.8);
//grupoSanta.add(boton3);

//  BRAZOS 
var brazoL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 4, 8),
    new THREE.MeshLambertMaterial({ color: 0xdd0000 })
);
brazoL.position.set(-3.4, 14.8, 2);
brazoL.rotation.z = 1.1;
//grupoSanta.add(brazoL);

var brazoR = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 4, 8),
    new THREE.MeshLambertMaterial({ color: 0xdd0000 })
);
brazoR.position.set(3.4, 14.8, 2);
brazoR.rotation.z = -1.1;
//grupoSanta.add(brazoR);

//  MANOS 
var manoL = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 10, 10),
    new THREE.MeshLambertMaterial({ color: 0xffffff })
);
manoL.position.set(-4.8, 13.2, 2);
//grupoSanta.add(manoL);

var manoR = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 10, 10),
    new THREE.MeshLambertMaterial({ color: 0xffffff })
);
manoR.position.set(4.8, 13.2, 2);
//grupoSanta.add(manoR);

//  BOTAS 
var botaL = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1, 3),
    new THREE.MeshLambertMaterial({ color: 0x111111 })
);
botaL.position.set(-1.2, 11, 2.7);
//grupoSanta.add(botaL);

var botaR = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1, 3),
    new THREE.MeshLambertMaterial({ color: 0x111111 })
);
botaR.position.set(1.2, 11, 2.7);
//grupoSanta.add(botaR);

// POSICIÓN FINAL
// CENTRO DE LA RUEDA
grupoSanta.position.set(0, 0, 0);
//scene.add(grupoSanta);


   //codigo para js
               var santa = new THREE.Group();
               santa.add(barba,botaL,botaR,boton1, boton2 ,boton3, brazoL, brazoR, cabeza, cinturon, cuerpo, caches, gorro, gorroBase, grupoSanta, manoL, manoR, nariz, ojoL, ojoR,santa, pompon);
       
               return santa;
       }