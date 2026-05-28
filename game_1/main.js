import Phaser from 'phaser'

const config = {
    type: Phaser.AUTO,
    width: 1000,
    height: 800,
    backgroundColor: '#000000',
    
    scene: {
        preload,
        create,
        update
    }
}

const game = new Phaser.Game(config)
const speed = 3
let player
let cursors

function preload() {

}

function create() {

    player = this.add.rectangle(400, 300, 50, 50, 0x00ff00)

    cursors = this.input.keyboard.createCursorKeys()
}

function update() {

    if (cursors.left.isDown) {
        player.x -= speed
    }

    if (cursors.right.isDown) {
        player.x += speed
    }

    if (cursors.up.isDown) {
        player.y -= speed
    }

    if (cursors.down.isDown) {
        player.y += speed
    }

}
