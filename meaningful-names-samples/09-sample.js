class Usuario {
  constructor(
    nome,
    idade,
    permissao,
    dataCriacao,
    ultimaAtividade,
    status,
    g,
    tentativasLogin,
  ) {
    this.nome = nome;
    this.idade = idade;
    this.permissao = permissao;
    this.dataCriacao = dataCriacao;
    this.ultimaAtividade = ultimaAtividade;
    this.status = status;
    this.g = g;
    this.tentativasLogin = tentativasLogin;
  }

  checarStatus() {
    if (this.status) {
      console.log('Ativo');
    } else {
      console.log('Inativo');
    }
  }

  checarPermissao() {
    if (this.permissao === 'admin') {
      console.log('Admin pode acessar todas as áreas.');
    } else {
      console.log('Convidado tem acesso limitado.');
    }
  }
}

// Função que conta quantos usuários têm a role 'admin'
function contarAdmins(users) {
  let contagem = 0;
  for (let i = 0; i < users.length; i += 1) {
    if (users[i].permissao === 'admin') {
      contagem += 1;
    }
  }
  return contagem;
}

// Verifica se o número de tentativas de login é excessivo
function verificarExcessoTentativas(usuario, limite) {
  if (usuario.tentativasLogin > limite) {
    console.log('Tentativas de login excessivas.');
  } else {
    console.log('Tentativas de login sob controle.');
  }
}

// Deixe clara: verifica qual usuário logou mais recentemente
function verificarUsuarioMaisRecente(u1, u2) {
  if (u1.ultimaAtividade > u2.ultimaAtividade) {
    return `${u1.nome} logou mais recentemente.`;
  }
  return `${u2.nome} logou mais recentemente.`;
}

// Deixe a função clara para compreender que ela verifica se o
// usuário foi criado recentemente
function verificarUsuarioRecente(user) {
  const now = new Date();
  if (now - user.dataCriacao < 31536000000) {
    console.log('Usuário criado recentemente.');
  } else {
    console.log('Usuário antigo.');
  }
}

const usuarios = [
  new Usuario(
    'Carlos',
    25,
    'admin',
    new Date(2023, 1, 15),
    new Date(2024, 8, 1),
    true,
    100,
    2,
  ),
  new Usuario(
    'Ana',
    30,
    'guest',
    new Date(2020, 4, 22),
    new Date(2024, 7, 31),
    true,
    50,
    3,
  ),
  new Usuario(
    'José',
    29,
    'admin',
    new Date(2022, 10, 5),
    new Date(2024, 6, 10),
    false,
    200,
    5,
  ),
  new Usuario(
    'Maria',
    35,
    'guest',
    new Date(2021, 2, 10),
    new Date(2023, 12, 25),
    false,
    80,
    7,
  ),
];

console.log(`Usuários admin: ${contarAdmins(usuarios)}`);

usuarios[0].checarStatus();
usuarios[1].checarPermissao();

verificarExcessoTentativas(usuarios[2], 4);

console.log(verificarUsuarioMaisRecente(usuarios[0], usuarios[3]));

verificarUsuarioRecente(usuarios[3]);
