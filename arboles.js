import* as THREE from "../js/three.module.js";

  export default function arbls({x,y,z}){

// ---------- MUCHOS ÁRBOLES GRANDES PARA RELLENAR (alineados y fondo) ----------
var matTronco = new THREE.MeshLambertMaterial({ color: 0x8b4513 });
var matVerde = new THREE.MeshLambertMaterial({ color: 0x0b6623 });

// fila - frente izquierda
var a1 = new THREE.Group();
var t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 3.2, 6), matTronco);
t1.position.set(0, 1.6, 0); //a1.add(t1);
var c11 = new THREE.Mesh(new THREE.ConeGeometry(3.6, 5.0, 6), matVerde);
c11.position.set(0, 5.0, 0); //a1.add(c11);
var c12 = new THREE.Mesh(new THREE.ConeGeometry(2.8, 4.0, 6), matVerde);
c12.position.set(0, 8.0, 0); //a1.add(c12);
a1.position.set(-22, 0, 4);
//scene.add(a1);

var a2 = new THREE.Group();
var t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 3.0, 6), matTronco);
t2.position.set(0, 1.5, 0); //a2.add(t2);
var c21 = new THREE.Mesh(new THREE.ConeGeometry(3.2, 4.4, 6), matVerde);
c21.position.set(0, 4.6, 0); //a2.add(c21);
var c22 = new THREE.Mesh(new THREE.ConeGeometry(2.4, 3.3, 6), matVerde);
c22.position.set(0, 7.2, 0); //a2.add(c22);
a2.position.set(-18, 0, 6);
//scene.add(a2);

var a3 = new THREE.Group();
var t3 = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.6, 6), matTronco);
t3.position.set(0, 1.3, 0); //a3.add(t3);
var c31 = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.6, 6), matVerde);
c31.position.set(0, 3.8, 0); //a3.add(c31);
a3.position.set(-14, 0, 8);
//scene.add(a3);

// fila - frente derecha
var a4 = new THREE.Group();
var t4 = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 3.2, 6), matTronco);
t4.position.set(0, 1.6, 0); //a4.add(t4);
var c41 = new THREE.Mesh(new THREE.ConeGeometry(3.6, 5.0, 6), matVerde);
c41.position.set(0, 5.0, 0); //a4.add(c41);
var c42 = new THREE.Mesh(new THREE.ConeGeometry(2.8, 4.0, 6), matVerde);
c42.position.set(0, 8.0, 0); //a4.add(c42);
a4.position.set(22, 0, 4);
//scene.add(a4);

var a5 = new THREE.Group();
var t5 = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 3.0, 6), matTronco);
t5.position.set(0, 1.5, 0); //a5.add(t5);
var c51 = new THREE.Mesh(new THREE.ConeGeometry(3.2, 4.4, 6), matVerde);
c51.position.set(0, 4.6, 0); //a5.add(c51);
var c52 = new THREE.Mesh(new THREE.ConeGeometry(2.4, 3.3, 6), matVerde);
c52.position.set(0, 7.2, 0); //a5.add(c52);
a5.position.set(18, 0, 6);
//scene.add(a5);

var a6 = new THREE.Group();
var t6 = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.6, 6), matTronco);
t6.position.set(0, 1.3, 0); //a6.add(t6);
var c61 = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.6, 6), matVerde);
c61.position.set(0, 3.8, 0); //a6.add(c61);
a6.position.set(14, 0, 8);
//scene.add(a6);

// fila - fondo (más árboles para crear bosque)
var b1 = new THREE.Group();
var tb1 = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 5, 6), matTronco);
tb1.position.set(0, 2.5, 0); //b1.add(tb1);
var cb11 = new THREE.Mesh(new THREE.ConeGeometry(5.0, 7.0, 6), matVerde);
cb11.position.set(0, 6.0, 0); //b1.add(cb11);
var cb12 = new THREE.Mesh(new THREE.ConeGeometry(4.0, 6.0, 6), matVerde);
cb12.position.set(0, 10.0, 0); //b1.add(cb12);
b1.position.set(-10, 0, -28);
//scene.add(b1);

var b2 = new THREE.Group();
var tb2 = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 4.4, 6), matTronco);
tb2.position.set(0, 2.2, 0); //b2.add(tb2);
var cb21 = new THREE.Mesh(new THREE.ConeGeometry(4.2, 6.0, 6), matVerde);
cb21.position.set(0, 6.0, 0); //b2.add(cb21);
b2.position.set(6, 0, -30);
//scene.add(b2);

var b3 = new THREE.Group();
var tb3 = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 5.2, 6), matTronco);
tb3.position.set(0, 2.6, 0); //b3.add(tb3);
var cb31 = new THREE.Mesh(new THREE.ConeGeometry(5.2, 7.2, 6), matVerde);
cb31.position.set(0, 6.5, 0); //b3.add(cb31);
b3.position.set(22, 0, -28);
//scene.add(b3);


//grupos
//GRUPO 1
a1.add(t1, c11, c12);
a2.add(t2, c21, c22);
a3.add(t3, c31);
//GRUPO2
a4.add(t4, c41, c42);
a5.add(t5, c51, c52);
a6.add(t6, c61);
//GRUPO 3
b1.add(tb1, cb11, cb12);
b2.add(tb2, cb21);
b3.add(tb3, cb31);


//codigo para js
            var arboles = new THREE.Group();
            arboles.add(a1,a2, a3, a4, a5, a6, b1, b2, b3);
            arboles.position.set(x,y,z);
    
            return arboles;
    }