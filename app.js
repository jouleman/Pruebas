const slider = document.getElementById('colorSlider');
const circle = document.getElementById('circle');
const hueValue = document.getElementById('hueValue');

function updateCircleColor() {
  const hue = Number(slider.value);
  circle.style.backgroundColor = `hsl(${hue} 90% 50%)`;
  hueValue.textContent = String(hue);
}

slider.addEventListener('input', updateCircleColor);
updateCircleColor();
