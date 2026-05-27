const nomeUsuario = 'Pedro';
const idadeUsuario = 25;
const statusUsuario = true;

function detalharUsuario(nome, idade, status) {
  if (status) {
    console.log(`${nome} tem ${idade} anos e está ativo.`);
  } else {
    console.log(`${nome} está inativo.`);
  }
}

detalharUsuario(nomeUsuario, idadeUsuario, statusUsuario);
