// classificadorHeroi.js

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Função para classificar nível do herói
function classificarHeroi(xp) {
    if (xp < 1000) return "Ferro";
    else if (xp >= 1001 && xp <= 2000) return "Bronze";
    else if (xp >= 2001 && xp <= 5000) return "Prata";
    else if (xp >= 5001 && xp <= 7000) return "Ouro";
    else if (xp >= 7001 && xp <= 8000) return "Platina";
    else if (xp >= 8001 && xp <= 9000) return "Ascendente";
    else if (xp >= 9001 && xp <= 10000) return "Imortal";
    else return "Radiante";
}

rl.question("Quantos heróis você deseja cadastrar? ", (quantidade) => {
    quantidade = parseInt(quantidade);

    let contador = 0;
    let herois = []; // array para armazenar os resultados

    function cadastrarHeroi() {
        if (contador < quantidade) {
            rl.question(`Digite o nome do herói ${contador + 1}: `, (nome) => {
                rl.question(`Digite a quantidade de XP do herói ${nome}: `, (xp) => {
                    xp = parseInt(xp);
                    let nivel = classificarHeroi(xp);

                    // guarda no array
                    herois.push(`O Herói de nome ${nome} está no nível de ${nivel}`);

                    contador++;
                    cadastrarHeroi(); // continua até cadastrar todos
                });
            });
        } else {
            // imprime todos os heróis cadastrados
            console.log("\n=== RESULTADO FINAL ===");
            herois.forEach((msg) => console.log(msg));
            console.log(`\nTotal de heróis cadastrados: ${herois.length}`);
            rl.close();
        }
    }

    cadastrarHeroi();
});