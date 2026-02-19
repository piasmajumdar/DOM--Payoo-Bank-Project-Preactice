document.getElementById('login-btn').addEventListener('click', function(){
    const numberInput = document.getElementById('number-input');
    const number = numberInput.value;

    const pinInput = document.getElementById('pin-input');
    const pin = pinInput.value;
    // console.log(number,"---------", pin);

    if(number=="01234567890" && pin=="1234"){
        alert("login success");
        // window.location.replace('./home.html');
        window.location.assign('./home.html')
    }else {
        alert('login failed!');
        return;
    }

})

