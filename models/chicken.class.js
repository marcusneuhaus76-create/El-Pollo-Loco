class Chicken extends MovableObject {
    y = 330; // 1) Kapitel 16:Wir können den Wert der y-Position hier festlegen, da alle Hühner auf derselben Höhe erscheinen sollen. Der y-Wert von 280
            // von movableObject wird hier überschrieben.

    height = 110;
    width = 100;
    energy = 5;
    IMAGES_WALKING = [
        'img/3_enemies_chicken/chicken_normal/1_walk/1_w.png',
        'img/3_enemies_chicken/chicken_normal/1_walk/2_w.png',
        'img/3_enemies_chicken/chicken_normal/1_walk/3_w.png'
    ]; 
    
    IMAGES_DEAD = [
        'img/3_enemies_chicken/chicken_normal/2_dead/dead.png'
    ];

    currentImage = 0;
    isRemoved = false; 

// 11 - Hühnchen platzieren

    constructor() { 
        super().loadImage('img/3_enemies_chicken/chicken_normal/1_walk/1_w.png'); 
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_DEAD);  
        this.x = 200 + Math.random() * 1500; // Zufällige x-Position zwischen 200 und 700
        this.speed = 0.15 + Math.random() * 0.25; // Zufällige Geschwindigkeit ab 0.15 bis 0.4, damit die Hühner unterschiedlich schnell laufen
        this.animate();
    }

    hit() {
    this.energy = 0;    
    console.log('Chicken dead');
    }


    animate() {
        setInterval(() => {
            if (!this.isDead()) {
                this.moveLeft();                       // nur lebende Hühner laufen
            }
        }, 1000 / 60);

        setInterval(() => {
            if (this.isDead()) {
                this.playAnimation(this.IMAGES_DEAD);  // totes Huhn
            } else {
                this.playAnimation(this.IMAGES_WALKING);
            }
        }, 100);
    }
}         
                
               

  /*   
     animate() {
            setInterval(() => {
               if (this.isDead()) {
                     if (this.state !== 'dead') {
                 setTimeout(() => {
                    this.endbossBeatenSound.play();
                    }, 5000);   
                }

                this.setState('dead');
                if (this.currentImage < 7000 / 200) {
                    this.playAnimation(this.IMAGES_DEAD);
                } else {
                    this.isRemoved = true;
                }

                } else if (this.isHurt()) {
                    this.setState('hurt');
                    this.playAnimation(this.IMAGES_HURT);
                } else {
                    this.playAnimation(this.IMAGES_ALERT);
                }
            }, 200);
        }
 */


