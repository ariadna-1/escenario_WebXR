import* as THREE from "../js/three.module.js";
  export default function ca({x,y,z}){

//  comienza codigo Espacio para colocar los objetos

    
    /*
    var texture1 = new THREE.TextureLoader().load("./image/n1.jpg");
    var material01= new THREE.MeshLambertMaterial({map:texture1});
    
  */
    //mesh01.receiveShadow= true;
 
  //____________Comienza codigo CASA____________________________________________
   //3d box caja casa cafe

        var geometry01 = new THREE.BoxGeometry(13,10,10.7);
        var material01 = new THREE.MeshLambertMaterial({
            color: 0x613D01
        });
        var mesh01 = new THREE.Mesh(geometry01, material01);
        mesh01.position.set(0, 0, 0);
       // scene.add(mesh01);


     //cono techo centro blanco 2

        var geometry02 = new THREE.ConeGeometry(11, 7, 4);
        var material02 = new THREE.MeshLambertMaterial({
            color: 0xffffff
        });
        var mesh02 = new THREE.Mesh(geometry02, material02);
        mesh02.position.set(0, 8, 0);
        //scene.add(mesh02);
        mesh02.rotation.set(0, 0.785, 0);


    //3d box caja puerta

        var geometry03 = new THREE.BoxGeometry(3,5,5);
        var material03 = new THREE.MeshLambertMaterial({
            color: 0xffffff
        });
        var mesh03 = new THREE.Mesh(geometry03, material03);
        mesh03.position.set(0,-2, 3);
        //scene.add(mesh03);

    //cilindro baston  esquima 1

        var geometry04 = new THREE.CylinderGeometry(.5, .5, 9.7, 120, 1);
        var material04 = new THREE.MeshLambertMaterial({
            color: 0xffffff
        });
        var mesh04= new THREE.Mesh(geometry04, material04);
        mesh04.position.set(-7, -.2, 5);
        //scene.add(mesh04);

    //cilindro baston esquina 2

    var geometry05 = new THREE.CylinderGeometry(.5, .5, 9.7, 120, 1);
    var material05 = new THREE.MeshLambertMaterial({
        color: 0xffffff
    });
    var mesh05= new THREE.Mesh(geometry05, material05);
    mesh05.position.set(7, -.2, 5);
    //scene.add(mesh05);

    //cilindro baston esquina 3

    var geometry06 = new THREE.CylinderGeometry(.5, .5, 9.7, 120, 1);
    var material06 = new THREE.MeshLambertMaterial({
        color: 0xffffff
    });
    var mesh06= new THREE.Mesh(geometry06, material06);
    mesh06.position.set(7, -.2, -5);
    //scene.add(mesh06);

    //cilindro baston esquina 4

    var geometry07 = new THREE.CylinderGeometry(.5, .5, 9.7, 120, 1);
    var material07 = new THREE.MeshLambertMaterial({
        color: 0xffffff
    });
    var mesh07= new THREE.Mesh(geometry07, material07);
    mesh07.position.set(-7, -.2, -5);
    //scene.add(mesh07);
        

 //codigo para js
            var casaa= new THREE.Group();
            casaa.add(mesh01, mesh02, mesh03, mesh04, mesh05, material06, mesh07);
            casaa.position.set(x,y,z);
    
            return casaa;
    }