document.getElementById('withdraw-btn').addEventListener('click', function (){
    //1- get agent Number, verify
    const agentNumberInput = document.getElementById('agent-input');
    const agentNumber = agentNumberInput.value;
    console.log(agentNumber);

    if(agentNumber.length != 11){
        alert('Invalid agent Number');
        return;
    }
    
    //2- get the real amount
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log(balance);

    //3- get the withdraw amount and verify
    const amountInput = document.getElementById('amount-input');
    const withdrawAmount = amountInput.value;
    console.log(withdrawAmount);

    //3.1 --> Calculate new Balance
    const newBalance = Number(balance) - Number(withdrawAmount);
    console.log("New Balance: ", newBalance);

    if(newBalance < 0){
        alert('Invalid Amount');
        return;
    }

    //4- get Pin Number and verify
    const pinInput = document.getElementById('pin-input');
    const pin = pinInput.value;
    console.log(pin);

    if(pin == '1234'){
        //4.1 true:::> Withdraw and set the new Balance
        alert('Withdrawal Successful')
        balanceElement.innerText = newBalance;
    }else {
        //4.2 false::> return wrong PIN
        alert('Wrong Pin');
        return;
    }
})