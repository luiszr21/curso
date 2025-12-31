import 'core-js/stable';
import 'regenerator-runtime/runtime';

// ============================================
// FORMULÁRIO E VALIDAÇÕES
// ============================================

/**
 * Valida um email usando regex
 * @param {string} email - Email a validar
 * @returns {boolean} - true se válido, false caso contrário
 */
function validarEmail(email) {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regexEmail.test(email);
}

/**
 * Valida um telefone (apenas números e símbolos)
 * @param {string} telefone - Telefone a validar
 * @returns {boolean} - true se válido
 */
function validarTelefone(telefone) {
  const regexTelefone = /^[\d\s\-\(\)\+]+$/;
  return regexTelefone.test(telefone) && telefone.replace(/\D/g, '').length >= 8;
}

/**
 * Valida nome (mínimo 2 caracteres)
 * @param {string} nome - Nome a validar
 * @returns {boolean} - true se válido
 */
function validarNome(nome) {
  return nome.trim().length >= 2;
}

/**
 * Valida senha (mínimo 6 caracteres)
 * @param {string} senha - Senha a validar
 * @returns {boolean} - true se válido
 */
function validarSenha(senha) {
  return senha.length >= 6;
}

/**
 * Adiciona classe de validação a um input
 * @param {HTMLElement} input - Elemento input
 * @param {boolean} isValid - Se é válido
 */
function marcarValidacao(input, isValid) {
  input.classList.remove('is-invalid', 'is-valid');
  if (input.value.trim()) {
    input.classList.add(isValid ? 'is-valid' : 'is-invalid');
  }
}

// ============================================
// VALIDAÇÃO DE FORMULÁRIO DE CONTATO
// ============================================

const formContato = document.querySelector('form[action*="/contato"]');
if (formContato) {
  const inputNome = formContato.querySelector('input[name="nome"]');
  const inputSobrenome = formContato.querySelector('input[name="sobrenome"]');
  const inputEmail = formContato.querySelector('input[name="email"]');
  const inputTelefone = formContato.querySelector('input[name="telefone"]');
  const btnSalvar = formContato.querySelector('button[type="submit"]');

  // Validação em tempo real
  if (inputNome) {
    inputNome.addEventListener('blur', function() {
      marcarValidacao(this, validarNome(this.value));
    });
  }

  if (inputSobrenome) {
    inputSobrenome.addEventListener('blur', function() {
      marcarValidacao(this, validarNome(this.value));
    });
  }

  if (inputEmail) {
    inputEmail.addEventListener('blur', function() {
      marcarValidacao(this, validarEmail(this.value));
    });
  }

  if (inputTelefone) {
    inputTelefone.addEventListener('blur', function() {
      marcarValidacao(this, validarTelefone(this.value));
    });
  }

  // Submissão do formulário
  formContato.addEventListener('submit', function(e) {
    let isFormValid = true;

    if (inputNome && !validarNome(inputNome.value)) {
      marcarValidacao(inputNome, false);
      isFormValid = false;
    }

    if (inputSobrenome && !validarNome(inputSobrenome.value)) {
      marcarValidacao(inputSobrenome, false);
      isFormValid = false;
    }

    if (inputEmail && !validarEmail(inputEmail.value)) {
      marcarValidacao(inputEmail, false);
      isFormValid = false;
    }

    if (inputTelefone && inputTelefone.value && !validarTelefone(inputTelefone.value)) {
      marcarValidacao(inputTelefone, false);
      isFormValid = false;
    }

    if (!isFormValid) {
      e.preventDefault();
      alert('Por favor, preencha os campos corretamente.');
    }
  });
}

// ============================================
// VALIDAÇÃO DE FORMULÁRIO DE LOGIN
// ============================================

const formLoginRegister = document.querySelector('form[action="/login/register"]');
const formLoginLogin = document.querySelector('form[action="/login/login"]');

function setupFormLogin(form) {
  if (!form) return;

  const inputs = form.querySelectorAll('input');

  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      if (input.type === 'email') {
        marcarValidacao(this, validarEmail(this.value));
      } else if (input.type === 'password') {
        marcarValidacao(this, validarSenha(this.value));
      }
    });
  });

  form.addEventListener('submit', function(e) {
    let isFormValid = true;
    const emailInput = form.querySelector('input[type="email"]');
    const passwordInput = form.querySelector('input[type="password"]');

    if (emailInput && !validarEmail(emailInput.value)) {
      marcarValidacao(emailInput, false);
      isFormValid = false;
    }

    if (passwordInput && !validarSenha(passwordInput.value)) {
      marcarValidacao(passwordInput, false);
      isFormValid = false;
    }

    if (!isFormValid) {
      e.preventDefault();
      alert('Email e senha inválidos ou vazios.');
    }
  });
}

setupFormLogin(formLoginRegister);
setupFormLogin(formLoginLogin);

// ============================================
// CONFIRMAÇÃO DE EXCLUSÃO
// ============================================

const linksExcluir = document.querySelectorAll('a[href*="/contato/delete"]');
linksExcluir.forEach(link => {
  link.addEventListener('click', function(e) {
    if (!confirm('Tem certeza que deseja excluir este contato? Esta ação não pode ser desfeita.')) {
      e.preventDefault();
    }
  });
});

// ============================================
// MELHORIAS DE UX
// ============================================

// Anima alertas ao aparecerem
const alerts = document.querySelectorAll('.alert');
alerts.forEach(alert => {
  alert.style.animation = 'slideDown 0.3s ease-in-out';
});

// Adiciona tooltip nos links de ação
const linksAcao = document.querySelectorAll('.table a');
linksAcao.forEach(link => {
  const title = link.classList.contains('text-danger') ? 'Deletar contato' : 'Editar contato';
  link.setAttribute('title', title);
});

// Feedback visual ao clicar em botão
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function() {
    this.style.opacity = '0.8';
    setTimeout(() => {
      this.style.opacity = '1';
    }, 200);
  });
});

console.log('✓ Frontend carregado com sucesso!');
