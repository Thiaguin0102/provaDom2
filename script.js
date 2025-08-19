const formulario = document.querySelector('#formulario')
const dados = document.querySelector('#dados') 
const senha = document.querySelector('#senha')
const email = document.querySelector('#email')
const telefone = document.querySelector('#telefone')
const data = document.querySelector('#data')
const nome = document.querySelector('#nome')
const btn_enviar = document.querySelector('#enviar')
const btn_limpar = document.querySelector('#limpar')


const campos = [nome, senha, telefone, data, email];

function reset_form() {
    nome.value = '';
    senha.value = '';
    telefone.value = '';
    data.value = '';
    email.value = '';
}

btn_limpar.style.display = 'none'

formulario.addEventListener('submit', (e)=>{
    e.preventDefault();
    for (let campo of campos) {
        if (campo.value.trim() === '') {
            alert('Preencha todos os campos!')
            return
        }
    }
    const dados_usuarios = document.createElement('p')
    dados_usuarios.innerHTML = `
    Nome: ${nome.value}
    Telefone: ${telefone.value}
    Data de Nascimento: ${data.value}
    Email: ${email.value}`;
    dados.appendChild(dados_usuarios)
    
    btn_limpar.style.display = 'inline-block'
    reset_form()
})

btn_limpar.addEventListener('click', ()=>{
    dados.innerHTML = ''
    btn_limpar.style.display = 'none'
})



