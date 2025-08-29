setInterval(() => {
  const leaf = document.createElement('div');
  leaf.className = 'leaf';

  // Random horizontal position
  leaf.style.left = Math.random() * window.innerWidth + 'px';

  // Random size and rotation
  const size = Math.random() * 20 + 10;
  leaf.style.width = `${size}px`;
  leaf.style.height = `${size}px`;
  leaf.style.transform = `rotate(${Math.random() * 360}deg)`;

  // Random animation duration
  leaf.style.animationDuration = `${Math.random() * 3 + 3}s`;

  document.body.appendChild(leaf);

  // Remove after animation
  setTimeout(() => leaf.remove(), 6000);
}, 800);