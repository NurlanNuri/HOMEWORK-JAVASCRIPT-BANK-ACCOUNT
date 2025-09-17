const amountInput = document.getElementById('amount');
const depositBtn = document.getElementById('depositBtn');
const withdrawBtn = document.getElementById('withdrawBtn');
const balanceBtn = document.getElementById('balanceBtn');
const balanceDisplay = document.getElementById('balanceDisplay');
const historyBtn = document.getElementById('historyBtn');
const transactionHistory = document.getElementById('transactionHistory');


let currentBalance = 0
let transactions = []


function formatDate(date) {
    return date.toLocaleString();
}


function deposit() {
    const value = parseFloat(amountInput.value)
    if (isNaN(value) || value <= 0) {
        alert('Enter a valid amount')
        return
    }

    currentBalance += value
    transactions.push({
        type: 'Deposit',
        amount: value,
        date: new Date()
    })

    amountInput.value = ''
    balanceDisplay.textContent = ''
    transactionHistory.innerHTML = ''

    alert("Deposit successful!")
}


function withdraw() {
    const value = parseFloat(amountInput.value)
    if (isNaN(value) || value <= 0) {
        alert('Enter a valid amount')
        return
    }

    if (value > currentBalance) {
        alert('Not enough balance')
        return
    }

    currentBalance -= value
    transactions.push({
        type: 'Withdraw',
        amount: value,
        date: new Date()
    })

    amountInput.value = ''
    balanceDisplay.textContent = ''
    transactionHistory.innerHTML = ''

    alert("Withdrawal successful!");
}


function showBalance() {
    balanceDisplay.innerText = `$${currentBalance.toFixed(2)}`
}


function showHistory() {
    transactionHistory.innerHTML = ''

    if (transactions.length === 0) {
        const li = document.createElement('li');
        li.textContent = "No transactions yet.";
        transactionHistory.appendChild(li);
        return;
    }

    for (const t of transactions) {
        const li = document.createElement('li');
        li.textContent = `${t.type}: $${t.amount.toFixed(2)} - ${formatDate(t.date)}`;
        transactionHistory.appendChild(li);
    }
}



depositBtn.addEventListener('click', deposit);
withdrawBtn.addEventListener('click', withdraw);
balanceBtn.addEventListener('click', showBalance);
historyBtn.addEventListener('click', showHistory);