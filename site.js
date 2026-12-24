// Screenshot tabs.
const shots = [['Versions', 'versions'], ['Mods', 'instance'], ['Browse', 'browse'], ['Wardrobe', 'wardrobe'], ['Settings', 'settings'], ['Light theme', 'light']];
const bar = document.querySelector('.tabs'), img = document.getElementById('shot');
function show(i, focus) {
  img.src = `img/${shots[i][1]}.jpg`; img.alt = `ColdClient: ${shots[i][0]}`;
  [...bar.children].forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; if (focus && n === i) b.focus(); });
}
shots.forEach(([name], i) => {
  const b = document.createElement('button'); b.type = 'button'; b.role = 'tab'; b.textContent = name;
  b.onclick = () => show(i);
  b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) show((i + d + shots.length) % shots.length, true); };
  bar.append(b);
});
show(0);

// Only a Windows PC can run it, so say so instead of handing a phone the installer.
if (/Android|iPhone|iPad|Mac OS|Linux/.test(navigator.userAgent)) document.querySelector('.fine').textContent = 'ColdClient only runs on Windows 10 and 11. Open this page on your PC to install it.';
