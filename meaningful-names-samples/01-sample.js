const acesso = true;

function verificarAcesso(usuario) {
  if (acesso && usuario.admin) {
    console.log('Acesso permitido ao administrador.');
  } else {
    console.log('Acesso negado.');
  }
}

const usuario = { nome: 'João', admin: true };
verificarAcesso(usuario);
