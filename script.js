class Parquimetro {

    constructor() {
        this.troco = 0;
    }

    calcular() {

        const valor = parseFloat(document.getElementById("valor").value);

        if (valor < 1) {
            return alert("Valor insuficiente!");
        }
        else if (valor >= 1 && valor < 1.75) {
            this.troco = valor - 1;
            document.getElementById("troco").textContent = "Troco: R$" + this.troco;
            document.getElementById("tempoEstacionamento").textContent = "Tempo de Estacionamento: 30 minutos";
            document.getElementById("valor").value = '';

        }
        else if (valor >= 1.75 && valor < 3) {
            this.troco = valor - 1.75;
            document.getElementById("troco").textContent = "Troco: R$" + this.troco;
            document.getElementById("tempoEstacionamento").textContent = "Tempo de Estacionamento: 60 minutos";
            document.getElementById("valor").value = '';

        }
        else if (valor >= 3) {
            this.troco = valor - 3;
            document.getElementById("troco").textContent = "Troco: R$" + this.troco;
            document.getElementById("tempoEstacionamento").textContent = "Tempo de Estacionamento: 120 minutos";
            document.getElementById("valor").value = '';

        }
    }

}

const parquimetro = new Parquimetro();