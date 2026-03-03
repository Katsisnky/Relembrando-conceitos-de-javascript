let password = 'disdhbshddf'

function senha(pass){
    if(pass > 8){
        console.log('Senha válida')
    }else{
        console.log('Senha muito curta')
    }
}

senha(password.length)