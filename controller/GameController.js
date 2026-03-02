
export default class GameController {
    constructor(game, gameViews) {
      
        // Server sends updates at 20 ticks per second
        this.SERVER_TICK_RATE = 20;
        // Duration between two server ticks in milliseconds
        this.SERVER_INTERVAL = 1000 / this.SERVER_TICK_RATE;


        this.lastServerUpdate = performance.now();
        this.game = game;
        this.gameViews = gameViews;
        this.backend = localStorage.getItem("backend");
        this.pseudo = localStorage.getItem("pseudo");
        this.skinPath = localStorage.getItem("skinPath");
        this.inputState = {
        up: false,
        down: false,
        left: false,
        right: false,
        attack: false
        };
        this.socket = new WebSocket(`ws://${this.backend}/ws`);
        this.initSocket();
        this.initInput();
        this.startInputSender();

        // Permanently bind "this" at the instance of the GameController class
        this.loop = this.loop.bind(this);

        // Regulates framerate to keep 60fps
        requestAnimationFrame(this.loop);

    }

    // === Main render loop ===
    loop(timestamp) {

        const alpha = Math.min(
            (timestamp - this.lastServerUpdate) / this.SERVER_INTERVAL,
            1
        );

        for (let id in this.game.players) {
            this.game.players[id].interpolate(alpha);
        }

        this.gameViews.render();
        requestAnimationFrame(this.loop);
    }

    initSocket(){
        this.socket.onopen = () => {
            console.log("Connected to server");

            this.socket.send(JSON.stringify({
                name: this.pseudo,
                skinPath: this.skinPath
            }))
        }

        this.socket.onmessage = (e) => {
            console.log("Message received");
            this.lastServerUpdate = performance.now();
            this.game.update(JSON.parse(e.data));
        }
    }

    initInput(){

        window.addEventListener("keydown", (event) => {

            if (event.key === "z"){
                this.inputState.up = true;
            }
            if (event.key === "q"){
                this.inputState.left = true;
            }
            if (event.key === "s"){
                this.inputState.down = true;
            }
            if (event.key === "d"){
                this.inputState.right = true;
            }
            if (event.key === " "){
                this.inputState.attack = true;
            }

        });

        window.addEventListener("keyup", (event) => {

            if (event.key === "z"){
                this.inputState.up = false;
            }
            if (event.key === "q"){
                this.inputState.left = false;
            }
            if (event.key === "s"){
                this.inputState.down = false;
            }
            if (event.key === "d"){
                this.inputState.right = false;
            }
            if (event.key === " "){
                this.inputState.attack = false;
            }
        });
    }

    startInputSender(){
        setInterval(() => {
        if (WebSocket.OPEN !== this.socket.readyState){
            return
        } else {
            console.log("Connected to server");

            this.socket.send(JSON.stringify({
                type: "input",
                input: this.inputState
            }))
        }}, this.SERVER_INTERVAL);
    }

    
}

// === Start the game controller by instantiating the GameController class ===
// This line will execute the constructor (e.g, launch the frontend)
