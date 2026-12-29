// 
let intro = true;

let scale = 0.0025;
let size = 100;

let view;
let currentMX;
let currentMY;
let ang_x = 0.8;
let ang_y = 0.5;
let cart_data;
let cart;
let thresh = 0.5
let ypos = 0;

let sinkOrigin = 0;
let drop = false;
let locus = {x:0,y:0}


function preload(){
	cart_data = loadJSON('cart_data.json');
}

function setup(){
	createCanvas(windowWidth,windowHeight);
	resize();
	cart = new View();
	cart.rotate(ang_y,ang_x);
	strokeCap(ROUND);
	strokeWeight(2);
	stroke(255,200,200);
	noFill();
// 	noCursor();
}

function mousePressed(){
	if(intro == true){
		locus.x = mouseX;
		locus.y = mouseY;
		ang_y = (mouseX-locus.x)*0.00125;
		ang_x = (mouseY-locus.y)*0.00125;
		cart.rotate(ang_y,ang_x);
		intro = false;
	}else{
		sinkOrigin = mouseY;
		//print(sinkOrigin);
		drop = true;
	}
}

function mouseReleased(){

		locus.x = mouseX;
		locus.y = mouseY;

}

function draw(){
	if(intro == true)
		infoPage();
	else{
	
		background(10,20,20);
		if(mouseIsPressed && drop == true){
			sinkOrigin = lerp(sinkOrigin,mouseY,0.1)
			sink = (sinkOrigin-mouseY)*0.02;
			ypos = constrain(lerp(ypos,ypos+sink,0.1),-1.5,1.5);
		}else{
			locus.x = lerp(locus.x,mouseX,0.1);
			locus.y = lerp(locus.y,mouseY,0.1);
			ang_y = (mouseX-locus.x)*0.00125;
			ang_x = (mouseY-locus.y)*0.00125;
		}

		cart.rotate(ang_y,ang_x);
		cart.show(width*0.33,height*0.5, -30,ypos);
		cart.show(width*0.66,height*0.5,  30,ypos);
	}

}

class View{
	
	constructor(){
		this.cart;
		this.thresh = 0;
		this.threshCart = [];
	}
	
	rotate(ANG_Y,ANG_X){
		this.cart = cart_data; 
		for(let l in this.cart){
			for(let p in this.cart[l]){
				let pnt = this.cart[l][p]
				let dis = dist(pnt.y,pnt.z,0,0);
				let ang = atan2(pnt.z,pnt.y);
				pnt.z = sin(ANG_X+ang)*dis;
				pnt.y = cos(ANG_X+ang)*dis;
			
				dis = dist(pnt.x,pnt.z,0,0);
				ang = atan2(pnt.z,pnt.x);
				pnt.z = sin(ANG_Y+ang)*dis;
				pnt.x = cos(ANG_Y+ang)*dis;
			}
		}
	}

	
	show(XPOS,YPOS,SEP,YOFF){

		for(let l in this.cart){
			for(let p=0; p<this.cart[l].length-1; p++){
				let pxx;
				let pyy;
 				let d = dist(this.cart[l][p].x,this.cart[l][p].y,this.cart[l][p].z,this.cart[l][p+1].x,this.cart[l][p+1].y,this.cart[l][p+1].z);
				
				let i = 0;
				while(i<=d){
					let x = lerp(this.cart[l][p].x,this.cart[l][p+1].x,i/d);
					let y = lerp(this.cart[l][p].y,this.cart[l][p+1].y,i/d);
					let z = lerp(this.cart[l][p].z,this.cart[l][p+1].z,i/d);
				
					if(y > thresh+YOFF){
						stroke(255,200,200,0);
					}else{
						stroke(255,200,200,255);
					}
					let s = 1/(1+(size*(z)*scale));
					let xx = (size*x+SEP)*s+XPOS;
					let yy = (size*y-(YOFF*size))*s+YPOS;
					//point(xx,yy);

					line(xx,yy,pxx,pyy);
					
					pxx = xx;
					pyy = yy;
					
					i += 0.1;
				}
				let x = lerp(this.cart[l][p].x,this.cart[l][p+1].x,1);
				let y = lerp(this.cart[l][p].y,this.cart[l][p+1].y,1);
				let z = lerp(this.cart[l][p].z,this.cart[l][p+1].z,1);
			
				if(y > thresh+YOFF){
					stroke(255,200,200,0);
				}else{
					stroke(255,200,200,255);
				}
				let s = 1/(1+(size*(z)*scale));
				let xx = (size*x+SEP)*s+XPOS;
				let yy = (size*y-(YOFF*size))*s+YPOS;
				//point(xx,yy);

				line(xx,yy,pxx,pyy);
			}
		}
	}
	
}

function lerp(A,B,T){
	return A+(B-A)*T
}

function resize(){
	if(width<height*1.4){ // mobile
		resizeCanvas(windowWidth,windowHeight);
	//	view.resize();
		
	}else if(width>height*1.4){//desktop
		resizeCanvas(windowWidth,windowHeight);
	//	view.resize();

	}
}

window.onresize = ()=>{
	resize();
}

function infoPage(){
	let s = 6;
	push();
		noStroke();
		fill(200);
		textSize(20);
		textFont('courier');
		text("matthis grunsky",width/2-(15*s),height/2-(50));
		text("submerged",width/2-(9*s),height/2);
		text("click anywhere",width/2-(14*s),height/2+(50));
	pop();
//	line(width/2,0,width/2,height);

}



