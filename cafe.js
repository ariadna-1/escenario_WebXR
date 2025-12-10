
import* as THREE from "../js/three.module.js";

  export default function caf({x,y,z}){

//  comienza codigo Espacio para colocar los objetos

    
    /*
    var texture1 = new THREE.TextureLoader().load("./image/n1.jpg");
    var material01= new THREE.MeshLambertMaterial({map:texture1});
    
  */
    //mesh01.receiveShadow= true;
 
  //____________Comienza codigo piso cafe____________________________________________
    

        var geometry01 = new THREE.BoxGeometry(70.9,0.5,15);
        var material01 = new THREE.MeshLambertMaterial({
            color: 0x4F3601
        });
        var mesh01 = new THREE.Mesh(geometry01, material01);
        mesh01.position.set(0, 0, 0);
       // scene.add(mesh01);    

   //codigo para js
               var cafe = new THREE.Group();
               cafe.add(mesh01);
       
               return cafe;
       }
