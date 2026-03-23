import { services } from './data.js';

export class ServiceGrid {
  constructor(onRender) {
    this.onRender = onRender;
    this.currentCategory = 'all';
  }

  setCategory(category) {
    this.currentCategory = category;
    this.onRender();
  }

  renderNav() {
    const categories = [
      { id: 'all', name: 'Todos' },
      { id: 'transferencias', name: 'Transferencias' },
      { id: 'informes', name: 'Informes' },
      { id: 'bajas', name: 'Bajas' },
      { id: 'duplicados', name: 'Duplicados' },
      { id: 'otros', name: 'Otros' }
    ];

    return `
      <div class="nav" id="navMenu">
        ${categories.map(cat => `
          <button class="nav-btn ${this.currentCategory === cat.id ? 'active' : ''}" 
                  data-category="${cat.id}">
            ${cat.name}
          </button>
        `).join('')}
      </div>
    `;
  }

  renderGrid() {
    const filteredServices = this.currentCategory === 'all' 
      ? services 
      : services.filter(s => s.category === this.currentCategory);

    return `
      <div class="main">
        <div class="service-grid">
          ${filteredServices.map(service => `
            <div class="service-card" data-service-id="${service.id}">
              <h3>${service.title}</h3>
              <p>${service.shortDesc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}