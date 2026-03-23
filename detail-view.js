import { services } from './data.js';

export class DetailView {
  constructor(onRender) {
    this.onRender = onRender;
    this.selectedServiceId = null;
    this.selectedPrice = 'normal';
  }

  show(serviceId) {
    this.selectedServiceId = serviceId;
    this.selectedPrice = 'normal';
    this.onRender();
  }

  hide() {
    this.selectedServiceId = null;
    this.onRender();
  }

  setPrice(price) {
    this.selectedPrice = price;
    this.onRender();
  }

  handlePayment() {
    const service = services.find(s => s.id === this.selectedServiceId);
    const price = service.price[this.selectedPrice];
    const description = encodeURIComponent(`${service.title} - ${this.selectedPrice === 'normal' ? 'Normal' : 'Urgente'}`);
    
    // Commented out MercadoPago redirect
    // window.location.href = `https://www.mercadopago.com.ar/transfer?cvu=0000003100134277674487&amount=${price}&description=${description}`;
  }

  handleWhatsApp() {
    const service = services.find(s => s.id === this.selectedServiceId);
    const price = service.price[this.selectedPrice];
    const modalidad = this.selectedPrice === 'normal' ? 'Normal' : 'Urgente';
    const message = `Hola! Me interesa el servicio de ${service.title} (${modalidad} - $${price.toLocaleString()})`;
    
    const url = `https://api.whatsapp.com/send?phone=5492216917979&text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  }

  render() {
    if (!this.selectedServiceId) {
      return '<div class="detail-view"></div>';
    }

    const service = services.find(s => s.id === this.selectedServiceId);
    
    return `
      <div class="detail-view active">
        <div class="detail-header">
          <div class="back-btn">
            <svg fill="none" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </div>
          <h2>${service.title}</h2>
        </div>
        
        <div class="detail-content">
          <div class="section">
            <div class="section-title">¿Qué es y para qué sirve?</div>
            <div class="section-text">${service.description}</div>
          </div>

          <div class="section">
            <div class="section-title">¿Cuándo se requiere?</div>
            ${service.when.map(item => `
              <div class="section-text">• ${item}</div>
            `).join('')}
          </div>

          <div class="section">
            <div class="section-title">Documentación necesaria</div>
            ${service.documentation.map(doc => `
              <div class="list-item">
                ${doc.title ? `<div class="list-item-title">${doc.title}</div>` : ''}
                ${doc.items ? doc.items.map(item => `
                  <div class="list-item-text">• ${item}</div>
                `).join('') : `<div class="list-item-text">${doc}</div>`}
              </div>
            `).join('')}
          </div>

          <div class="section">
            <div class="section-title">Información importante</div>
            ${service.info.map(item => `
              <div class="section-text">• ${item}</div>
            `).join('')}
          </div>

          <div class="section">
            <div class="section-title">Seleccione modalidad</div>
            <div class="pricing-grid">
              <div class="price-card ${this.selectedPrice === 'normal' ? 'selected' : ''}" 
                   data-price="normal">
                <div class="price-label">Normal</div>
                <div class="price-amount">$${service.price.normal.toLocaleString()}</div>
                <div class="price-badge">15-20 días</div>
              </div>
              <div class="price-card ${this.selectedPrice === 'urgent' ? 'selected' : ''}" 
                   data-price="urgent">
                <div class="price-label">Urgente</div>
                <div class="price-amount">$${service.price.urgent.toLocaleString()}</div>
                <div class="price-badge">3-5 días</div>
              </div>
            </div>
          </div>
        </div>

        <div class="cta-container">
          <button class="cta-btn cta-primary" data-action="pay">
            <span>💳</span>
            <span>Solicitar</span>
          </button>
          <button class="cta-btn cta-secondary" data-action="whatsapp">
            <span>📱</span>
            <span>WhatsApp</span>
          </button>
        </div>
      </div>
    `;
  }
}