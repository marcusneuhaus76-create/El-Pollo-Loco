class MovableObject extends DrawableObject {
   
    
    speed = 0.15; // Geschwindigkeit der Bewegung nach links
    otherDirection = false;
    speedY = 0;
    acceleration = 2.5;
    lastHit = 0;
    lastmove = new Date().getTime();
    idle = false;
    isRemoved = false; // Flag to indicate if the object is removed from the game


    applyGravity() { 
        setInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
            this.y -= this.speedY;
            this.speedY -= this.acceleration;
            }
        }, 1000 / 25);
    }


   isAboveGround() {
        if (this instanceof ThrowableObject) { //Throwable object should always fall
            return true;
        } else {
        return this.y < 80;
        }   
    }   
   

   
     // isColliding(chicken)
    isColliding(mo) {
        return this.x + this.width > mo.x &&
            this.y + this.height > mo.y &&
            this.x < mo.x + mo.width &&
            this.y < mo.y + mo.height;
        }

  
    hit() {
        this.energy -= 5;
        if (this.energy < 0) {
            this.energy = 0;
        } else {
            this.lastHit = new Date().getTime(); // Speichert Zeit in Zahlenform seit dem 01.01.1970
        }
    }

    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit; // Difference in ms seitdem wir zuletzt getroffen wurden
        timepassed = timepassed / 1000; // Difference in ms: Umrechnung in Sekunden
        console.log(timepassed);
        return timepassed < 1; // Ergibt entweder 'true' oder 'false'
    }

    isDead() {
        return this.energy == 0;
    }
        

    move() {
        this.lastmove = new Date().getTime();
        console.log('lastmove', this.lastmove);
    }
    

    isIdle() {
        let movetimepassed = new Date().getTime() - this.lastmove; // Difference in ms seitdem wir zuletzt getroffen wurden
        movetimepassed = movetimepassed / 1000; // Difference in ms: Umrechnung in Sekunden
        console.log('Movetimepassed', movetimepassed);
        return movetimepassed; // Ergibt entweder 'true' oder 'false'
    }

    setState(newState) {
        if (this.state !== newState) { 
             if (this.state === 'long_idle') {
                this.snoreSound.pause();          // Schnarchen anhalten
                this.snoreSound.currentTime = 0;
             }
            this.state = newState;
            this.currentImage = 0;   // Animation von vorne beginnen
        }
    }
    

    playAnimation(images) {
        // Walk animation 
        let i = this.currentImage % images.length; // let i = 6 % 6 => Restwert 0, also wieder von vorne anfangen
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage++;
    }


    moveRight() {
        this.x += this.speed;
        }


    moveLeft() {
        this.x -= this.speed;
        }
    

    jump(){
        this.speedY = 30;
        }
    }

/* checkEnergy(powerlevel) {
       return powerlevel > 0;
    }
*/