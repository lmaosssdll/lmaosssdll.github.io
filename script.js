const btn = document.getElementById('discordBtn');
const text = document.getElementById('discordText');
const hint = document.getElementById('hint');
const discordId = '1352948950537338950';

btn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(discordId);
    text.textContent = 'скопировано ✓';
    hint.textContent = 'Discord ID скопирован';
  } catch {
    window.open('https://discord.com/users/' + discordId, '_blank');
  }
  setTimeout(() => { text.textContent = discordId; }, 2000);
});
