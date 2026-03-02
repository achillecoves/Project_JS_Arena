export default class GameView {
    constructor(game) {
        this.game = game;
        this.canvas = document.querySelector("#monCanvas");
        this.ctx = this.canvas.getContext("2d");
        this.canvasDeux = document.querySelector("#monCanvasDeux");
        this.ctxDeux = this.canvasDeux.getContext("2d");
        this.canvasTrois = document.querySelector("#monCanvasTrois");
        this.ctxTrois = this.canvasTrois.getContext("2d");
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        this.background = new Image();
        this.background.src = "background/image.png";
        this.spritesheet = {};

        for (let i = 1; i < 30; i++){

            const path = `assets/${i}.png`;
            this.spritesheet[path] = new Image();

            this.spritesheet[path].src = path;
        }

        this.maudits = [26, 29, 24, 21, 18, 13, 7];
        this.mauditsPath = [];

        for (let i = 0; i < this.maudits.length; i++){
            this.mauditsPath.push(`assets/${this.maudits[i]}.png`);
        }

    }

    clear(){
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.ctxDeux.clearRect(0, 0, this.width, this.height);
        this.ctxTrois.clearRect(0, 0, this.width, this.height);

    }

    drawBackground(){
    
        this.ctx.fillStyle = "dimgrey";
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    drawTimer(timer){

        let goodTimer = timer.toFixed(1);

        this.ctxDeux.font = "600 20px Rajdhani, sans-serif";
        this.ctxDeux.textAlign = "center";
        this.ctxDeux.fillStyle = "#e5e7eb";
        this.ctxDeux.fillText(`Timer: ${goodTimer}.s`, 80, 50);
    }

    drawPlayerList(playerAlive, playerList){
        this.ctxTrois.font = "600 20px Rajdhani, sans-serif";
        this.ctxTrois.textAlign = "center";
        this.ctxTrois.fillStyle = "#e5e7eb";
        this.ctxTrois.fillText(`Joueurs: ${playerAlive}/${playerList}`, 80, 50);
    }

    render(){

        let playerList = 0;
        let playerAlive = 0;

        this.clear();
        this.drawBackground();

        for (let id in this.game.players){
            this.drawPlayer(this.game.players[id]);
            playerList += 1;
            
            if (!this.game.players[id].isDead){
                playerAlive += 1;
            }
        }

        this.drawTimer(this.game.timer);
        this.drawPlayerList(playerAlive, playerList);
    }

    drawPlayerHUD(player, positionX, positionY) {

        const LARGEUR = 30;
        const HAUTEUR = 4;
        const ESPACE = 3;

        this.ctx.font = "600 11px Rajdhani, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillStyle = "#e5e7eb";
        this.ctx.fillText(
            `${player.name} LVL[${player.lvl}]`,
            positionX + 20,
            positionY - 28
        );

        const hpRatio = Math.max(player.hp / player.maxHp, 0);

        this.ctx.fillStyle = "#111827";
        this.ctx.fillRect(
            positionX + 32 - LARGEUR / 2,
            positionY - 1,
            LARGEUR,
            HAUTEUR
        );

        this.ctx.fillStyle =
            hpRatio > 0.5 ? "#00b806" :
            hpRatio > 0.25 ? "#be8200" :
            "#cd0808";

        this.ctx.fillRect(
            positionX + 32 - LARGEUR / 2,
            positionY - 1,
            LARGEUR * hpRatio,
            HAUTEUR
        );

        if (player.attackCooldown > 0) {
            const cdRatio = 1 - (player.currentAttackCooldown / player.attackCooldown);

            this.ctx.fillStyle = "#111827";
            this.ctx.fillRect(
                positionX + 32 - LARGEUR / 2,
                positionY - 1 + HAUTEUR + ESPACE,
                LARGEUR,
                HAUTEUR
            );

            this.ctx.fillStyle = "#2ee0ff";
            this.ctx.fillRect(
                positionX + 32 - LARGEUR / 2,
                positionY - 1 + HAUTEUR + ESPACE,
                LARGEUR * cdRatio,
                HAUTEUR
            );
        }
    }


    drawPlayer(player){
        

        let colonne = 0;
        let ligne = 0;
        const positionX = player.renderX * this.width;
        const positionY = player.renderY * this.height;

        if (!player.isDead){
            this.drawPlayerHUD(player, positionX, positionY);
        }

        let BonusDirection = 0;

        switch (player.direction) {
            case 0:
                BonusDirection = 0;
                break;
            case 1:
                BonusDirection = 3;
                break;
            case 2:
                BonusDirection = 2;
                break;
            case 3:
                BonusDirection = 1;
                break;
        }
        player.animate();

        if (player.isDying){
            colonne = player.deathSpriteIndex;
            ligne = 20;
            this.ctx.drawImage(this.spritesheet[player.skinPath], (colonne * 64), (ligne * 64), 64, 64, (positionX - 32), (positionY - 32), 64, 64);
        } 

        else if (player.isAttacking){

            if (this.mauditsPath.includes(player.skinPath)){
                colonne = player.attackSpriteIndex;
                ligne = 27 + BonusDirection;
                this.ctx.drawImage(this.spritesheet[player.skinPath], (colonne * 128), (ligne * 128), 128, 128, (positionX - 64), (positionY - 64), 128, 128);
            }

            else {
                colonne = player.attackSpriteIndex;
                ligne = 18 + BonusDirection;
                this.ctx.drawImage(this.spritesheet[player.skinPath], (colonne * 192), (ligne * 192), 192, 192, (positionX - 96), (positionY - 96), 192, 192);
            }

        } 

        else if (player.isWalking){
            colonne = player.walkSpriteIndex;
            ligne = 8 + BonusDirection;
            this.ctx.drawImage(this.spritesheet[player.skinPath], (colonne * 64), (ligne * 64), 64, 64, (positionX - 32), (positionY - 32), 64, 64);
                
        } 

        
        else {
            colonne = player.walkSpriteIndex;
            ligne = 8 + BonusDirection;
            this.ctx.drawImage(this.spritesheet[player.skinPath], (colonne * 64), (ligne * 64), 64, 64, (positionX - 32), (positionY - 32), 64, 64);
        }
    }
}



