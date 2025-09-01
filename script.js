// Exibe detalhes do produto ao clicar

document.addEventListener('DOMContentLoaded', function() {
  const produtos = document.querySelectorAll('.produto');
  const modal = document.getElementById('modal-produto');
  const fechar = document.getElementById('fechar-modal');
  const modalImg = document.getElementById('modal-img');
  const modalNome = document.getElementById('modal-nome');
  const modalValor = document.getElementById('modal-valor');
  const modalDesc = document.getElementById('modal-desc');

  produtos.forEach(produto => {
    produto.addEventListener('click', function() {
      modalImg.src = produto.getAttribute('data-img');
      modalImg.alt = produto.getAttribute('data-nome');
      modalNome.textContent = produto.getAttribute('data-nome');
      modalValor.textContent = produto.getAttribute('data-valor');
      modalDesc.textContent = produto.getAttribute('data-desc');
      modal.style.display = 'flex';
    });
  });

  fechar.addEventListener('click', function() {
    modal.style.display = 'none';
  });

  window.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
});

// Comentários fixos nos produtos com persistência localStorage

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.comentario-area').forEach((area, idx) => {
    const input = area.querySelector('.comentario-input');
    const btn = area.querySelector('.btn-comentar');
    const fixado = area.querySelector('.comentario-fixado');
    const wrapper = area.querySelector('.comentario-input-wrapper');
    // Chave única para cada produto
    const produtoKey = 'comentario_produto_' + idx;
    // Carregar comentário salvo
    const salvo = localStorage.getItem(produtoKey);
    if (salvo) {
      fixado.textContent = salvo;
    }
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      if (input.value.trim() !== '') {
        fixado.textContent = input.value;
        localStorage.setItem(produtoKey, input.value);
        input.value = '';
        // Animação de destaque
        fixado.style.background = '#ffe082';
        fixado.style.color = '#222';
        setTimeout(() => {
          fixado.style.background = '';
          fixado.style.color = '';
        }, 700);
      }
    });
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        btn.click();
      }
    });
    input.addEventListener('focus', function() {
      wrapper.classList.add('ativo');
    });
    input.addEventListener('blur', function() {
      wrapper.classList.remove('ativo');
    });
  });
});
