const validPin = 1234;
const transactionsData = []

//reusable features function
function inputValueNumber(id) {
    const inputValueNumber = parseInt(document.getElementById(id).value);
    return inputValueNumber;
}

function inputValue(id) {
    const inputValue = document.getElementById(id).value;
    return inputValue;
}


document.getElementById('add-money-btn')
    .addEventListener('click', function (enevt) {
        enevt.preventDefault()

        const bank = document.getElementById('bank').value
        const accountNumber = document.getElementById('account-number').value

        const amount = parseInt(document.getElementById('add-amount').value);

        if (amount <= 0) {
            alert('invalid amount');
            return;
        }

        const pin = parseInt(document.getElementById('add-pin').value);

        const availableBalance = parseInt(document.getElementById('available-balance').innerText);

        if (accountNumber.length < 11) {
            alert("please provide valid account number")
            return;
        }
        if (pin !== validPin) {
            alert('please provide a valid pin')
            return;
        }

        const totalAvailableBalance = availableBalance + amount;

        document.getElementById('available-balance').innerText = totalAvailableBalance;

        const data = {
            name: 'Add Money',
            time: new Date().toLocaleTimeString()
        }
        transactionsData.push(data)

    })

// cashout money feature
document.getElementById('btn-withdraw')
    .addEventListener('click', function (e) {
        e.preventDefault()

        const agentNumber = document.getElementById('agent-number').value

        const amount = parseInt(document.getElementById('add-amount2').value);

        
        const pin = parseInt(document.getElementById('add-pin2').value);
        
        const availableBalance = document.getElementById('available-balance').innerText
        
        if (amount <= 0 || amount > availableBalance) {
            alert('invali amount');
            return;
        }
        if (agentNumber.length < 11) {
            alert('please provide valid agent number');
            return;
        }
        if (pin !== validPin) {
            alert('wrong pin number');
            return;
        }

        totalAvailableBalance = availableBalance - amount;

        document.getElementById('available-balance').innerText = totalAvailableBalance;

        const data = {
            name: 'Cash Out',
            time: new Date().toLocaleTimeString()
        }
        transactionsData.push(data)

    })

//  transfer money feature
document.getElementById('btn-send')
    .addEventListener('click', function (e) {
        e.preventDefault()

        const userNumber = document.getElementById('user-number').value

        const amount = parseInt(document.getElementById('add-amount3').value);
        const pin = parseInt(document.getElementById('add-pin3').value);

        const availableBalance = document.getElementById('available-balance').innerText

        if (amount <= 0 || amount > availableBalance) {
            alert('invali amount');
            return;
        }

        if (userNumber.length < 11) {
            alert('please provide valid user account number');
            return;
        }
        if (pin !== validPin) {
            alert('wrong pin number');
            return;
        }

        totalAvailableBalance = availableBalance - amount;

        document.getElementById('available-balance').innerText = totalAvailableBalance;

        const data = {
            name: 'Transfer Money',
            time: new Date().toLocaleTimeString()
        }
        transactionsData.push(data)

    })

//get bonus feature
document.getElementById('btn-get-bonus')
    .addEventListener('click', function (e) {
        e.preventDefault();
        const addCoupon = parseInt(document.getElementById('add-coupon').value)

         if (addCoupon <= 0) {
            alert('invali amount');
            return;
        }

        const availableBalance = parseInt(document.getElementById('available-balance').innerText)

        console.log(addCoupon, availableBalance);

        const totalAvailableBalance = addCoupon + availableBalance;

        document.getElementById('available-balance').innerText = totalAvailableBalance;

        const data = {
            name: 'Get Bonus',
            time: new Date().toLocaleTimeString()
        }
        transactionsData.push(data)


    })
//pay bill feature
document.getElementById('pay-bill-btn')
    .addEventListener('click', function (e) {
        e.preventDefault();

        const bank = inputValue('pay-bank');
        const billerAccount = inputValue('biller-account-number');
        const amount = inputValueNumber('add-amount-number');
        const pin = inputValueNumber('add-pin-number');

        const availableBalance = parseInt(document.getElementById('available-balance').innerText);

         if (amount <= 0 || amount > availableBalance) {
            alert('invali amount');
            return;
        }

        if (billerAccount.length < 11) {
            alert('please use valid biller account')
            return;
        }
        if (pin !== validPin) {
            alert('wrong pin number');
            return;
        }

        const totalAvailableBalance = availableBalance - amount;

        document.getElementById('available-balance').innerText = totalAvailableBalance;

        const data = {
            name: 'Pay Bill',
            time: new Date().toLocaleTimeString()
        }
        transactionsData.push(data)

    })

//transactions feature

document.getElementById('transactions-btn')
    .addEventListener('click', function () {
        const transactionContainer = document.getElementById('transaction-container')
        transactionContainer.innerText = ''

        for (const data of transactionsData) {
            const div = document.createElement("div")
            div.innerHTML = `
                <div class=" bg-white rounded-xl p-3 flex justify-between items-center mt-3">
                    <div class="flex items-start">

                        <div class=" p-3 rounded-full bg-[#F4F5F7]">
                            <img class="mx-auto" src="assets/wallet1.png" alt="">
                        </div>

                        <div class="ml-3">
                            <h1>${data.name}</h1>
                            <p>${data.time}</p>
                        </div>

                    </div>
                    <i class="fa-solid fa-ellipsis-vertical"></i>
                </div>
            `
            transactionContainer.appendChild(div);
        }
    })


//reusable toggle function
function handleToggle(id) {
    const forms = document.getElementsByClassName('form')

    for (const form of forms) {
        form.style.display = 'none'
    }
    document.getElementById(id).style.display = 'block'
}

function handleToggleButton(id) {
    const formBtns = document.getElementsByClassName('form-btn')
    for (const btn of formBtns) {
        btn.classList.remove('bg-[#0874f20d]', 'border-[#0874f2]')
        btn.classList.add('border-gray-300')
    }
    document.getElementById(id).classList.remove('border-gray-300')
    document.getElementById(id).classList.add('bg-[#0874f20d]', 'border-[#0874f2]')
}


// add money toggle

document.getElementById('btn-add-money')
    .addEventListener('click', function () {
        handleToggle('add-money-parent')
        handleToggleButton('btn-add-money')
    })
// cash out toggle
document.getElementById('btn-cashout')
    .addEventListener('click', function () {
        handleToggle('cash-out-parent')
        handleToggleButton('btn-cashout')
    })

// transfer money toggle
document.getElementById('btn-transferMoney')
    .addEventListener('click', function () {
        handleToggle('transfer-money-parent')
        handleToggleButton('btn-transferMoney')
    })
// Get Bonus toggle
document.getElementById('btn-getbonus')
    .addEventListener('click', function () {
        handleToggle('getbonus-parent')
        handleToggleButton('btn-getbonus')
    })

//pay bill toggle
document.getElementById('btn-paybill')
    .addEventListener('click', function () {
        handleToggle('paybill-parent')
        handleToggleButton('btn-paybill')
    })
//transactions toggle
document.getElementById('transactions-btn')
    .addEventListener('click', function () {
        handleToggle('transactions-parent')
        handleToggleButton('transactions-btn')
    })