const validator = require('validator')
const User = require('../models/user')

exports.checkAuth = (req, res, next) => {
    if (req.session.user) {
        return next()
    }
    return res.render('index', {
        status: "error",
        message: "Você precisa está logado para acessar a página."
    })
}

exports.checkADM = (req, res, next) => {
    if (req.session.user && req.session.user.email === "admin@admin.com") {
        return next()
    }
    return res.render('index', {
        status: "error",
        message: "Você não é ADM para acessar essa rota!"
    })
}

exports.checkUserBody = async (nome, email, senha) => {
    nome = nome.toLowerCase().trim()
    email = email.toLowerCase().trim()

    if (!nome || !email || !senha) {
        return {
            status: "error",
            message: "É obrigatório os campos: nome, email e senha !"
        }

    }

    if (nome.length < 3) {
        return {
            status: "error",
            message: `O nome '${nome.toUpperCase()}' é menor que 3 caracteres !`
        }
    }

    if (!validator.isEmail(email)) {
        return {
            status: "error",
            message: `O email '${email.toUpperCase()}' não é valido !`
        }
    }

    try {
        if (await User.findOne({ email })) {
            return {
                status: "error",
                message: `O email '${email.toUpperCase()}' está em uso, tente outro !`
            }
        }

    } catch (error) {
        return {
            status: "error",
            message: "Erro interno no try da func checkUserBody!",
            err: error
        }
    }


    if (senha.includes(" ")) {
        return {
            status: "error",
            message: `A senha não pode contem espaço !`
        }
    }

    senha = senha.replace(/\s+/g, "")

    if (senha.length < 4) {
        return {
            status: "error",
            message: `A senha '${senha}' é menor que 4 caracteres !`
        }
    }

    return {
        status: "success",
        message: "check ok!",
        user: { nome, email, senha }
    }
}

exports.checkLogin = async (email,senha) => {
    email = email.toLowerCase().trim()

    if(!email || !senha){
        return {
            status: 'error',
            message: "É obrigatório os campos: email e senha !"
        }
    }

    try {

        const usuario = await User.findOne({ email })

        if (!usuario) {
            return {
                status: "error",
                message: `O email '${email.toUpperCase()}' não foi encontrado!`
            }
        } 

        const isMatch = await usuario.compararSenha(senha)
        
        if(!isMatch){
            return {
                status: "error",
                message: "Senha invalida !"
            }
        }

        return {
            status: "success",
            message: "Login validado com sucesso!",
            user: usuario
        }

    } catch (error) {
        return {
            status: "error",
            message: "Erro interno no try da func checkLogin!",
            err: error
        }
    }
}