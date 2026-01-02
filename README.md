# 🛡️ Desafio Classificador de Nível de Herói

Projeto desenvolvido em **JavaScript** para classificar o nível de um herói com base em sua quantidade de experiência (XP).  
O desafio utiliza **variáveis, operadores, laços de repetição e estruturas de decisão**.

---

## 📋 Regras de Classificação

- XP < 1000 → **Ferro**
- 1001 ≤ XP ≤ 2000 → **Bronze**
- 2001 ≤ XP ≤ 5000 → **Prata**
- 5001 ≤ XP ≤ 7000 → **Ouro**
- 7001 ≤ XP ≤ 8000 → **Platina**
- 8001 ≤ XP ≤ 9000 → **Ascendente**
- 9001 ≤ XP ≤ 10000 → **Imortal**
- XP ≥ 10001 → **Radiante**

---

### 🚀 Execução no Node.js

#### Versão utilizada
- **Node.js v22.21.0**

#### Linha de comando
Para executar o código no terminal, utilize:

```bash
node ./classificadorHeroi.js

```

Durante a execução, o programa solicitará:

- Quantos heróis deseja cadastrar.
- Nome de cada herói.
- Quantidade de XP de cada herói.

Ao final, será exibida a lista com todos os heróis e seus respectivos níveis, além do total de heróis cadastrados.

#### 🌐 Alteração para rodar no navegador
O código atual utiliza o módulo readline, que funciona apenas no Node.js.
Para rodar no navegador, é necessário substituir as entradas (readline) por prompt e as saídas (console.log) por alert ou console.log.

#### Exemplo para navegador:
```bash
let quantidadeHerois = parseInt(prompt("Quantos heróis você deseja cadastrar?"));

for (let i = 0; i < quantidadeHerois; i++) {
    let nomeHeroi = prompt(`Digite o nome do herói ${i + 1}:`);
    let xpHeroi = parseInt(prompt(`Digite a quantidade de XP do herói ${nomeHeroi}:`));
    let nivelHeroi = "";

    if (xpHeroi < 1000) nivelHeroi = "Ferro";
    else if (xpHeroi >= 1001 && xpHeroi <= 2000) nivelHeroi = "Bronze";
    else if (xpHeroi >= 2001 && xpHeroi <= 5000) nivelHeroi = "Prata";
    else if (xpHeroi >= 5001 && xpHeroi <= 7000) nivelHeroi = "Ouro";
    else if (xpHeroi >= 7001 && xpHeroi <= 8000) nivelHeroi = "Platina";
    else if (xpHeroi >= 8001 && xpHeroi <= 9000) nivelHeroi = "Ascendente";
    else if (xpHeroi >= 9001 && xpHeroi <= 10000) nivelHeroi = "Imortal";
    else nivelHeroi = "Radiante";

    alert(`O Herói de nome ${nomeHeroi} está no nível de ${nivelHeroi}`);
}
```

#### 📂 Estrutura do Projeto
**Código**
```bash
desafio-classificador-heroi/
│
├── classificadorHeroi.js   # Código principal para execução no Node.js
└── README.md               # Documentação do projeto
```

#### ✨ Objetivo
Exibir ao final a mensagem:

**Código**
```bash
O Herói de nome {nome} está no nível de {nivel}
```
E permitir o cadastro de múltiplos heróis em sequência.
