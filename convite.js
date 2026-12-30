// Cole o convite do Discord entre as aspas e salve. Os botões da página mudam sozinhos.
// Use um convite que não expira. Exemplo: 'https://discord.gg/abc123'
const CONVITE = 'https://discord.gg/5KDX86Hdka';

if (/^https:\/\/(discord\.gg|discord\.com\/invite)\/[\w-]+$/.test(CONVITE.trim())) {
  for (const botao of document.querySelectorAll('[data-discord]')) {
    botao.href = CONVITE.trim();
    botao.textContent = 'Entrar no Discord';
  }
}
