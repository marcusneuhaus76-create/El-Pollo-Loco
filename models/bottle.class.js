class Bottle extends DrawableObject {
    y = 360; 
    height = 70;
    width = 60;
     isRemoved = false;
    
    //hitSound = new Audio('audio/chickenhit.wav');
    
    IMAGES_BOTTLES = [
        'img/6_salsa_bottle/1_salsa_bottle_on_ground.png',
        'img/6_salsa_bottle/2_salsa_bottle_on_ground.png'
    ]; 
    

    constructor() { 
        super();
        let randomImage = this.IMAGES_BOTTLES[Math.floor(Math.random() * this.IMAGES_BOTTLES.length)];
        this.loadImage(randomImage);
        this.x = 200 + Math.random() * 1500; // Zufällige x-Position zwischen 200 und 700
        // Zufällige Geschwindigkeit ab 0.15 bis 0.4, damit die Hühner unterschiedlich schnell laufen
    }

    /* isCollected(bottle) {
        return this.x + this.width > bottle.x &&
            this.y + this.height > bottle.y &&
            this.x < bottle.x + bottle.width &&
            this.y < bottle.y + bottle.height;
        }
 */



}
 


                
               

