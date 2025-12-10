import* as THREE from "../js/three.module.js";

  export default function tren({x,y,z}){


     // Espacio para colocar los objetos

var trenNav = new THREE.Group();

//  VÍAS 

var via1 = new THREE.Mesh(
    new THREE.BoxGeometry(80, 1, 2),
    new THREE.MeshStandardMaterial({ color: 0x3b3b3b })
);
via1.position.set(0, 0, -2);
//trenNav.add(via1);

var via2 = new THREE.Mesh(
    new THREE.BoxGeometry(80, 1, 2),
    new THREE.MeshStandardMaterial({ color: 0x3b3b3b })
);
via2.position.set(0, 0, 2);
//trenNav.add(via2);


//  TRAVIESAS 

var trav1 = new THREE.Mesh(
    new THREE.BoxGeometry(5, 1, 4),
    new THREE.MeshStandardMaterial({ color: 0x8b4513 })
);
trav1.position.set(-30, 0.2, 0);
//trenNav.add(trav1);

var trav2 = new THREE.Mesh(
    new THREE.BoxGeometry(5, 1, 4),
    new THREE.MeshStandardMaterial({ color: 0x8b4513 })
);
trav2.position.set(-15, 0.2, 0);
//trenNav.add(trav2);

var trav3 = new THREE.Mesh(
    new THREE.BoxGeometry(5, 1, 4),
    new THREE.MeshStandardMaterial({ color: 0x8b4513 })
);
trav3.position.set(0, 0.2, 0);
//trenNav.add(trav3);

var trav4 = new THREE.Mesh(
    new THREE.BoxGeometry(5, 1, 4),
    new THREE.MeshStandardMaterial({ color: 0x8b4513 })
);
trav4.position.set(15, 0.2, 0);
//trenNav.add(trav4);

var trav5 = new THREE.Mesh(
    new THREE.BoxGeometry(5, 1, 4),
    new THREE.MeshStandardMaterial({ color: 0x8b4513 })
);
trav5.position.set(30, 0.2, 0);
//trenNav.add(trav5);


//  LOCOMOTORA

var locoBase = new THREE.Mesh(
    new THREE.BoxGeometry(12, 4, 6),
    new THREE.MeshStandardMaterial({ color: 0xff0000 })
);
locoBase.position.set(-25, 4, 0);
//trenNav.add(locoBase);

var locoCabina = new THREE.Mesh(
    new THREE.BoxGeometry(6, 6, 6),
    new THREE.MeshStandardMaterial({ color: 0x0066cc })
);
locoCabina.position.set(-28, 8, 0);
//trenNav.add(locoCabina);

var chimenea = new THREE.Mesh(
    new THREE.CylinderGeometry(1.2, 1.2, 6, 12),
    new THREE.MeshStandardMaterial({ color: 0x222222 })
);
chimenea.position.set(-22, 9, 0);
//trenNav.add(chimenea);


// RUEDAS 

var rueda1 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 2.5, 1, 16),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
);
rueda1.position.set(-20, 2.5, 3.5);
//trenNav.add(rueda1);

var rueda2 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 2.5, 1, 16),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
);
rueda2.position.set(-20, 2.5, -3.5);
//trenNav.add(rueda2);

var rueda3 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 2.5, 1, 16),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
);
rueda3.position.set(-30, 2.5, 3.5);
//trenNav.add(rueda3);

var rueda4 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 2.5, 1, 16),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
);
rueda4.position.set(-30, 2.5, -3.5);
//trenNav.add(rueda4);


// SANTA 
var santaCuerpo = new THREE.Mesh(
    new THREE.BoxGeometry(3, 4, 3),
    new THREE.MeshStandardMaterial({ color: 0xff0000 })
);
santaCuerpo.position.set(-28, 12, 0);
//trenNav.add(santaCuerpo);

var santaCabeza = new THREE.Mesh(
    new THREE.SphereGeometry(1.5, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xffe0bd })
);
santaCabeza.position.set(-28, 15, 0);
//trenNav.add(santaCabeza);

var santaGorro = new THREE.Mesh(
    new THREE.ConeGeometry(1.7, 3, 12),
    new THREE.MeshStandardMaterial({ color: 0xff0000 })
);
santaGorro.position.set(-28, 17, 0);
//trenNav.add(santaGorro);


// LUCES LATERALES 

var luz1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xffff00 })
);
luz1.position.set(-21, 6, 3.2);
//trenNav.add(luz1);

var luz2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0x00ffff })
);
luz2.position.set(-23, 6, 3.2);
//trenNav.add(luz2);

var luz3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xff00ff })
);
luz3.position.set(-25, 6, 3.2);
//trenNav.add(luz3);


//VAGÓN 1 

var vagon1 = new THREE.Mesh(
    new THREE.BoxGeometry(14, 4, 1),
    new THREE.MeshStandardMaterial({ color: 0x008000 })
);
vagon1.position.set(-5, 4, 0);
//trenNav.add(vagon1);


// ruedas vagón 1 

var v1_r1 = new THREE.Mesh(
    new THREE.CylinderGeometry(2, 2, 1, 12),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
);
v1_r1.position.set(-8, 2.5, 3.5);
//trenNav.add(v1_r1);

var v1_r2 = new THREE.Mesh(
    new THREE.CylinderGeometry(2, 2, 1, 12),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
);
v1_r2.position.set(-8, 2.5, -3.5);
//trenNav.add(v1_r2);


// regalos vagón 1

var regalo1 = new THREE.Mesh(
    new THREE.BoxGeometry(3, 3, 3),
    new THREE.MeshStandardMaterial({ color: 0xff66cc })
);
regalo1.position.set(-6, 7, 0);
//trenNav.add(regalo1);

var regalo2 = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 2.5, 2.5),
    new THREE.MeshStandardMaterial({ color: 0x66ccff })
);
regalo2.position.set(-3, 7, 1.5);
//trenNav.add(regalo2);

// VAGÓN 2 

var vagon2 = new THREE.Mesh(
    new THREE.BoxGeometry(14, 4, 6),
    new THREE.MeshStandardMaterial({ color: 0xcc0000 })
);
vagon2.position.set(15, 4, 0);
//trenNav.add(vagon2);


// ruedas vagón 2 

var v2_r1 = new THREE.Mesh(
    new THREE.CylinderGeometry(2, 2, 1, 12),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
);
v2_r1.position.set(12, 2.5, 3.5);
//trenNav.add(v2_r1);

var v2_r2 = new THREE.Mesh(
    new THREE.CylinderGeometry(2, 2, 1, 12),
    new THREE.MeshStandardMaterial({ color: 0x333333 })
);
v2_r2.position.set(12, 2.5, -3.5);
//trenNav.add(v2_r2);


//regalos vagón 2 

var regalo3 = new THREE.Mesh(
    new THREE.BoxGeometry(3, 3, 3),
    new THREE.MeshStandardMaterial({ color: 0xffff66 })
);
regalo3.position.set(17, 7, 0);
//trenNav.add(regalo3);

var regalo4 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshStandardMaterial({ color: 0x99ff99 })
);
regalo4.position.set(14, 7, -1.5);
//trenNav.add(regalo4);

trenNav.position.set(0, 8, 0);
//scene.add(trenNav);


   //codigo para js
               var tren = new THREE.Group();
               tren.add(trenNav,chimenea, locoBase, locoCabina, luz1, luz2, luz3, regalo1, regalo2, regalo3, regalo4, santaCabeza, santaCuerpo, santaGorro, trav1, trav2, trav3, trav4, trav5, trenNav,v1_r1, v1_r2, v2_r1, v2_r2, vagon1, vagon2, via1, via2);
       
               return tren;
       }