// comments.js - barra de comentários divertida e interativa

function showComments() {
  const section = document.getElementById('comments-section');
  section.innerHTML = '';
  const comments = JSON.parse(localStorage.getItem('comments_html') || '[]');
  comments.forEach((c, i) => {
    const div = document.createElement('div');
    div.className = 'comment-card';
    div.innerHTML = `<span class='comment-emoji'>💬</span> <span class='comment-text'>${c}</span>`;
    section.appendChild(div);
  });
}

function addComment(event) {
  event.preventDefault();
  const input = document.getElementById('commentInput');
  const value = input.value.trim();
  if (value) {
    let comments = JSON.parse(localStorage.getItem('comments_html') || '[]');
    comments.push(value);
    localStorage.setItem('comments_html', JSON.stringify(comments));
    input.value = '';
    showComments();
    // animação rápida
    const cards = document.querySelectorAll('.comment-card');
    if (cards.length) {
      cards[cards.length-1].classList.add('comment-new');
      setTimeout(()=>cards[cards.length-1].classList.remove('comment-new'), 900);
    }
  }
}
