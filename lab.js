'use strict';

const $ = id => document.getElementById(id);
function drawWordmark() {
  const letters = {
    A: [14,17,17,31,17,17,17], I: [31,4,4,4,4,4,31],
    G: [15,16,16,23,17,17,15], M: [17,27,21,21,17,17,17],
    E: [31,16,16,30,16,16,31], L: [16,16,16,16,16,16,31],
    B: [30,17,17,30,17,17,30]
  };
  const canvas = $('wordmark');
  canvas.width = 170;
  canvas.height = 7;
  const c = canvas.getContext('2d');
  c.fillStyle = '#7150d5';
  [...'AI GAME LAB'].forEach((letter,i) => {
    letters[letter]?.forEach((row,y) => {
      for (let bit=0; bit<5; bit++) if (row & (16 >> bit)) c.fillRect(i*16+bit*2, y, 3, 1);
    });
  });
}
drawWordmark();

const player = $('player');
$('instructions').onclick = () => $('guide').showModal();
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
});

window.addEventListener('keydown', event => {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey ||
      document.querySelector('dialog[open]') || event.target.closest('button, input')) return;
  if (event.code === 'Space' || event.code === 'Enter') {
    const start = player.contentDocument?.getElementById('go');
    if (start?.offsetWidth) {
      event.preventDefault();
      player.focus();
      start.click();
    }
  }
});

let timer;
$('share').onclick = async () => {
  const url = new URL('./', location.href).href;
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      await navigator.share({ title: '深海拾光 · AI 游戏实验室', url });
    } else {
      await navigator.clipboard.writeText(url);
      $('notice').textContent = '游戏链接已复制';
      clearTimeout(timer);
      timer = setTimeout(() => $('notice').textContent = '', 2400);
    }
  } catch (error) {
    if (error.name === 'AbortError') return;
    $('link').value = url;
    $('linkBox').showModal();
    $('link').select();
  }
};
