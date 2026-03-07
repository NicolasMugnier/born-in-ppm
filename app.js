const select = document.getElementById('year-select');
const result = document.getElementById('result');
const ppmValue = document.getElementById('ppm-value');
const citation = document.getElementById('citation');

fetch('data.json')
  .then(res => res.json())
  .then(({ data, metadata }) => {
    data.forEach(({ year }) => {
      const option = document.createElement('option');
      option.value = year;
      option.textContent = year;
      select.appendChild(option);
    });

    citation.textContent = metadata.citation;

    select.addEventListener('change', () => {
      const year = parseInt(select.value, 10);
      const entry = data.find(d => d.year === year);
      if (entry) {
        ppmValue.textContent = entry.ppm.toFixed(2);
        result.classList.remove('hidden');
      }
    });
  });
