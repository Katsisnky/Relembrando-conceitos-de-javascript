const pessoa = {
  nome: "Pedroca",
  idade: 33,
  email: 'arcanjopedroca@hotmail.com.br',
  ativo: false
};

console.log('Nome: ', pessoa.nome,' Email: ',pessoa.email)

if(pessoa.idade >= 18){
    console.log('Maior de idade')
}