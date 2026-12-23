document.addEventListener('DOMContentLoaded', () => {
  const viewer = document.getElementById('fridge-viewer');
  const rotateBtn = document.getElementById('toggle-rotate');
  const resetBtn = document.getElementById('reset-camera');

  rotateBtn.addEventListener('click', () => {
    const isRotating = viewer.hasAttribute('auto-rotate');

    if (isRotating) {
      viewer.removeAttribute('auto-rotate');
      rotateBtn.textContent = 'Включить автовращение';
    } else {
      viewer.setAttribute('auto-rotate', '');
      rotateBtn.textContent = 'Пауза автовращения';
    }
  });

  resetBtn.addEventListener('click', () => {
    viewer.cameraOrbit = 'auto auto auto';
    viewer.fieldOfView = 'auto';
  });
});
