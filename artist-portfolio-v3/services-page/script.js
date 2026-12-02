import { mountHeader, mountFooter } from '../components/layout.js';
import { getJson } from '../services/api.js';

mountHeader('services');
mountFooter();

const services = await getJson('services.json');
const activeServices = services.filter(service => service.active);
const cards = document.querySelector('#services-grid');
const tableBody = document.querySelector('#pricing-table-body');

cards.innerHTML = activeServices.map(service => `
  <article class="service-card">
    <img src="../${service.image}" alt="${service.name} sample artwork" loading="lazy">
    <div class="service-copy">
      <p class="eyebrow">✦ Illustration type</p>
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <div class="price">From $${service.price} ${service.currency}</div>
      <a class="button red" href="../commission-form/index.html?service=${encodeURIComponent(service.id)}">Choose this service</a>
    </div>
  </article>
`).join('');

tableBody.innerHTML = activeServices.map(service => `
  <tr>
    <th scope="row">${service.name}</th>
    <td>${service.includes || service.description}</td>
    <td class="pricing-amount">$${service.price} ${service.currency}</td>
    <td><a class="pricing-order-link" href="../commission-form/index.html?service=${encodeURIComponent(service.id)}">Request ↗</a></td>
  </tr>
`).join('');
