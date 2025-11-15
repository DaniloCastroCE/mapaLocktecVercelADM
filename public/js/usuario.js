const getUser = async () => {
    const response = await fetch("/getUser")

    const result = await response.json()

    console.log(result)
    if(result.status === 'success'){
        document.querySelector('#nomeUser').textContent = result.user.nome
        document.querySelector('#emailUser').textContent = result.user.email
    }
}

getUser()