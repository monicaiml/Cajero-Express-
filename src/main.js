
import "./style.css";

let balance = 1500;
const maxWithdrawal = 600;
const maxBalance = 10000;

const balanceElement = document.querySelector("#balance");
const amountInput = document.querySelector("#amount");
const depositButton = document.querySelector("#deposit");
const withdrawButton = document.querySelector("#withdraw");
const messageElement = document.querySelector("#message");
const banknotesElement = document.querySelector("#banknotes");

balanceElement.textContent = balance.toFixed(2);

console.log("Tipo de dato del saldo:", typeof balance.toFixed(2));

depositButton.addEventListener("click", () => {
  const amount = Number(amountInput.value);
  banknotesElement.innerHTML = "";

  if (
    amountInput.value === "" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    Number(amount.toFixed(2)) !== amount
  ) {
    messageElement.textContent = "Introduce un importe válido con un máximo de dos decimales.";
  } else if (balance + amount > maxBalance) {
    messageElement.textContent = "No puedes superar el saldo máximo de 10.000 €.";
  } else {
    balance += amount;
    balanceElement.textContent = balance.toFixed(2);
    messageElement.textContent = `Ingreso de ${amount} € realizado correctamente.`;
  }

  amountInput.value = "";
});

withdrawButton.addEventListener("click", () => {
  const amount = Number(amountInput.value);
  banknotesElement.innerHTML = "";

  if (amountInput.value === "" || !Number.isFinite(amount) || amount <= 0) {
    messageElement.textContent = "Introduce un importe válido.";
  } else if (amount > maxWithdrawal) {
    messageElement.textContent = "Se ha superado el límite de retirada.";
  } else if (amount > balance) {
    messageElement.textContent = "Saldo insuficiente.";
  } else if (amount % 10 !== 0) {
    messageElement.textContent = "El importe debe ser múltiplo de 10.";
  } else {
    balance -= amount;
    balanceElement.textContent = balance.toFixed(2);
    messageElement.textContent = `Retirada de ${amount} € realizada correctamente.`;
    let remaining = amount;
    let notes50 = 0;
    let notes20 = 0;
    let notes10 = 0;

  while (remaining >= 50) {
    remaining -= 50;
    notes50++;
  }

  while (remaining >= 20) {
    remaining -= 20;
    notes20++;
  }

  while (remaining >= 10) {
    remaining -= 10;
    notes10++;
  }
  let result = "<h3>Billetes entregados</h3>";

  for (let i = 0; i < notes50; i++) {
    result += "<p>Billete de 50 €</p>";
  }

  for (let i = 0; i < notes20; i++) {
    result += "<p>Billete de 20 €</p>";
  }

  for (let i = 0; i < notes10; i++) {
    result += "<p>Billete de 10 €</p>";
  }

  banknotesElement.innerHTML = result;
    }
    amountInput.value = "";
  });
