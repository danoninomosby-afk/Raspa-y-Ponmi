// ------------------- ESCENA INICIO -------------------
class Inicio extends Phaser.Scene {

constructor(){
super("Inicio");
}

preload(){
this.load.image("fondoInicio","Fondo.jpg");
this.load.image("boton","Boton.jpg");
}

create(){

let fondo = this.add.image(450,300,"fondoInicio");
fondo.setDisplaySize(900,600);

let boton=this.add.image(450,450,"boton")
.setScale(0.5)
.setInteractive();

this.add.text(380,440,"COMENZAR",{
fontSize:"28px",
color:"#ffffff"
});

boton.on("pointerdown",()=>{
this.scene.start("Juego");
});

}

}



// ------------------- ESCENA JUEGO -------------------
class Juego extends Phaser.Scene {

constructor(){
super("Juego");
}

preload(){

this.load.image("raspado","Rascar.jpg");
this.load.image("brush","Brush.png");

this.load.image("P1","Premio1.jpg");
this.load.image("P2","Premio2.jpg");
this.load.image("P3","Premio3.jpg");
this.load.image("P4","Premio4.jpg");

}

create(){

this.input.setTopOnly(false);

this.premios=["P1","P2","P3","P4"];

this.resultados=[];
this.tarjetas=[];
this.descubiertas=0;


// contador circular
this.grafica=this.add.graphics();

this.textoPorcentaje=this.add.text(430,70,"0%",{
fontSize:"28px",
color:"#ffffff"
});


let posiciones=[200,450,700];

for(let i=0;i<3;i++){

let premio=Phaser.Utils.Array.GetRandom(this.premios);

this.resultados.push(premio);

this.add.image(posiciones[i],350,premio).setScale(0.5);


// CAPA DE RASPADO
let rt=this.add.renderTexture(
posiciones[i],
350,
200,
200
);

rt.setOrigin(0.5);

let capa=this.add.image(0,0,"raspado")
.setOrigin(0)
.setDisplaySize(200,200);

rt.draw(capa,0,0);

capa.destroy();

this.tarjetas.push({
rt:rt,
img:rt,
porcentaje:0,
descubierta:false
});

}


// RASPAR
this.input.on("pointermove",(pointer)=>{

if(pointer.isDown){

this.tarjetas.forEach(t=>{

if(t.descubierta) return;

let bounds=t.rt.getBounds();

let localX=pointer.x-bounds.x;
let localY=pointer.y-bounds.y;

if(localX>0 && localX<200 && localY>0 && localY<200){

t.rt.erase("brush",localX,localY,1);

t.porcentaje+=0.4;

this.actualizarCirculo(t.porcentaje);


// cuando se raspa suficiente
if(t.porcentaje>=80){

t.descubierta=true;

t.rt.clear(); // revela completamente

this.descubiertas++;

if(this.descubiertas===3){

this.verificarPremio();

}

}

}

});

}

});

}



// ------------------- CONTADOR -------------------
actualizarCirculo(p){

if(p>100) p=100;

this.grafica.clear();

this.grafica.lineStyle(10,0x00ff00);

this.grafica.beginPath();

this.grafica.arc(
450,
80,
40,
Phaser.Math.DegToRad(270),
Phaser.Math.DegToRad(270 + p*3.6),
false
);

this.grafica.strokePath();

this.textoPorcentaje.setText(Math.floor(p)+"%");

}



// ------------------- VERIFICAR PREMIO -------------------
verificarPremio(){

let mensaje="";

if(
this.resultados[0]===this.resultados[1] &&
this.resultados[1]===this.resultados[2]
){

mensaje="🎉 GANASTE 🎉";

}else{

mensaje="😢 PERDISTE";

}

this.add.text(350,200,mensaje,{
fontSize:"42px",
color:"#a200ff"
});

this.botonReiniciar();

}



// ------------------- BOTON REINICIAR -------------------
botonReiniciar(){

let boton=this.add.text(360,520,"JUGAR OTRA VEZ",{
fontSize:"32px",
backgroundColor:"#a30909",
padding:10
})
.setInteractive();

boton.on("pointerdown",()=>{

this.scene.restart();

});

}

}



// ------------------- CONFIGURACION -------------------
const config={

type:Phaser.AUTO,

width:900,
height:600,

scale:{
mode:Phaser.Scale.FIT,
autoCenter:Phaser.Scale.CENTER_BOTH
},

parent:"game",

scene:[Inicio,Juego]

};

const game=new Phaser.Game(config);