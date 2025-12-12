const app = document.getElementById('app');

const cards = document.createElement('div');
cards.style.cssText = `
  display: flex;
  max-width: 900px;
  border-radius: 12px;
  margin: 50px auto;
`;
app.appendChild(cards);

function makeCard(title, text, bgColor) {
  const card = document.createElement('div');

  card.style.cssText = `
    color: white;
    padding: 40px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  `;
  card.style.background = bgColor;

  const h2 = document.createElement('h2');
  h2.innerText = title;
  h2.style.cssText = `
    font-size: 32px;
    fon-width: bold;
  `;

  const p = document.createElement('p');
  p.innerText = text;
  p.style.lineHeight = '1.5';
  p.style.opacity = '0.9';

  const btn = document.createElement('button');
  btn.innerText = 'Learn More';

  btn.style.cssText = `
    padding: 12px 25px;
    border-radius: 25px;
    border: none;
    font-size: 16px;
    background: white;
    cursor: pointer;
  `;

  card.append(h2, p, btn);
  return card;
}

cards.appendChild(
  makeCard(
    'SEDANS',
    'Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.',
    '#d98b1c'
  )
);

cards.appendChild(
  makeCard(
    'SUVS',
    'Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.',
    '#005f64'
  )
);

cards.appendChild(
  makeCard(
    'LUXURY',
    'Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.',
    '#003d3f'
  )
);
