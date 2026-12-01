// Every second, prove a new random ZFC theorem and show it in the news anchor's
// speech bubble, the same way the game shows one on its monitor each second.
(function () {
  var bubble = document.getElementById('news-theorem');
  if (!bubble || !window.generateTheorem) return;

  function showNewTheorem() {
    bubble.textContent = window.generateTheorem();
    bubble.scrollTop = 0;
  }

  showNewTheorem();
  window.setInterval(showNewTheorem, 1000);
})();
