class Coin extends DrawableObject {
    y = 360; 
    height = 70;
    width = 60;
    isRemoved = false;
    
    //hitSound = new Audio('audio/chickenhit.wav');
    
    IMAGE_COINS = [
        'img/8_coin/coin_1.png',
        'img/8_coin/coin_2.png',        
    ]; 
    

    constructor() { 
        super();
        let randomImage = this.IMAGE_COINS[Math.floor(Math.random() * this.IMAGE_COINS.length)];
        this.loadImage(randomImage);
        this.x = 200 + Math.random() * 1500; // Zufällige x-Position zwischen 200 und 700
        // Zufällige Geschwindigkeit ab 0.15 bis 0.4, damit die Hühner unterschiedlich schnell laufen
    }
}