import { Chatbot } from './chatbot.js';
import { DetailView } from './detail-view.js';
import { ServiceGrid } from './service-grid.js';
import { services } from './data.js';

class App {
  constructor() {
    this.chatbot = new Chatbot(() => this.render());
    this.detailView = new DetailView(() => this.render());
    this.serviceGrid = new ServiceGrid(() => this.render());
    this.formData = null;
    this.init();
  }

  init() {
    this.render();
    this.attachEventListeners();
  }

  render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      ${this.renderHeader()}
      ${this.serviceGrid.renderNav()}
      ${this.serviceGrid.renderGrid()}
      ${this.detailView.render()}
      ${this.chatbot.render()}
      ${this.renderVehicleAnimation()}
    `;
    
    // Always apply mobile-specific WhatsApp button styling
    const style = document.createElement('style');
    style.textContent = `
      .cta-secondary {
        background: linear-gradient(135deg, #25D366 0%, #128C7E 100%) !important;
        box-shadow: 0 4px 8px rgba(37, 211, 102, 0.4) !important;
      }
      .cta-secondary:active {
        box-shadow: 0 2px 4px rgba(37, 211, 102, 0.6) !important;
      }
      .cta-container {
        flex-direction: column;
      }
      .cta-btn {
        width: 100%;
      }
    `;
    document.head.appendChild(style);
  }

  renderHeader() {
    return `
      <div class="header">
        <div class="floating-logo" onclick="window.location.reload()">
          <img src="/Final_Restelli_Logo__1_-removebg-preview.png" alt="Home">
        </div>
      </div>
      <div class="mobile-menu-toggle" id="mobileMenuToggle">
        <span>Trámites</span>
        <svg fill="none" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      <div class="whatsapp-header-btn" id="whatsappHeaderBtn">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </div>
      <div class="call-header-btn" id="callHeaderBtn">
        <img src="/5356411-Photoroom.png" alt="Llamar">
      </div>
      <div class="left-menu-toggle" id="leftMenuToggle">
        <span>Seguros</span>
        <svg fill="-none" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    `;
  }

  attachEventListeners() {
    document.addEventListener('click', (e) => {
      // Chatbot trigger
      if (e.target.closest('.chatbot-trigger')) {
        this.chatbot.open();
      }

      // Chat close
      if (e.target.closest('.chat-close')) {
        this.chatbot.close();
      }

      // Chat send
      if (e.target.closest('#chatSend')) {
        this.chatbot.sendMessage();
      }

      // Mobile menu toggle
      if (e.target.closest('#mobileMenuToggle')) {
        const nav = document.getElementById('navMenu');
        nav.classList.toggle('mobile-open');
      }

      // Header WhatsApp button
      if (e.target.closest('#whatsappHeaderBtn')) {
        window.open('https://api.whatsapp.com/send?phone=5492216964069', '_blank');
      }

      // Header Call button
      if (e.target.closest('#callHeaderBtn')) {
        window.location.href = 'tel:+542216964069';
      }

      // Left menu toggle (Seguros)
      if (e.target.closest('#leftMenuToggle')) {
        this.showSegurosForm();
      }

      // Category navigation
      if (e.target.classList.contains('nav-btn')) {
        this.serviceGrid.setCategory(e.target.dataset.category);
        // Close mobile menu after selection
        document.getElementById('navMenu').classList.remove('mobile-open');
      }

      // Service card click
      if (e.target.closest('.service-card')) {
        const card = e.target.closest('.service-card');
        this.detailView.show(card.dataset.serviceId);
      }

      // Back button
      if (e.target.closest('.back-btn')) {
        this.detailView.hide();
      }

      // Price selection
      if (e.target.closest('.price-card')) {
        const card = e.target.closest('.price-card');
        this.detailView.setPrice(card.dataset.price);
      }

      // CTA buttons
      if (e.target.closest('[data-action="pay"]')) {
        this.handlePayment();
      }

      if (e.target.closest('[data-action="whatsapp"]')) {
        this.detailView.handleWhatsApp();
      }
    });
  }

  handlePayment() {
    const service = services.find(s => s.id === this.detailView.selectedServiceId);
    const price = service.price[this.detailView.selectedPrice];
    
    // Show summary and form instead of redirecting
    this.showSummaryAndForm(service, price);
  }

  showSummaryAndForm(service, price) {
    const modal = document.createElement('div');
    modal.className = 'summary-modal';
    modal.innerHTML = `
      <div class="summary-content">
        <div class="summary-header">
          <h3>Resumen del Trámite</h3>
          <button class="close-summary">&times;</button>
        </div>
        <div class="summary-body">
          <div class="summary-item">
            <strong>Trámite:</strong> ${service.title}
          </div>
          <div class="summary-item">
            <strong>Modalidad:</strong> ${this.detailView.selectedPrice === 'normal' ? 'Normal (15-20 días)' : 'Urgente (3-5 días)'}
          </div>
          <div class="summary-item">
            <strong>Costo:</strong> $${price.toLocaleString()}
          </div>
          
          <form id="tramiteForm" class="tramite-form">
            <div class="form-group">
              <label>Nombre y Apellido *</label>
              <input type="text" name="nombre" required>
            </div>
            <div class="form-group">
              <label>Número de Documento *</label>
              <input type="text" name="documento" required>
            </div>
            <div class="form-group">
              <label>Teléfono de Contacto *</label>
              <input type="tel" name="telefono" required>
            </div>
            <div class="form-group">
              <label>Adjuntar Archivos (puede seleccionar varios)</label>
              <input type="file" name="archivos" multiple accept="*/*">
            </div>
          </form>
        </div>
        <div class="summary-footer">
          <button class="cta-btn cta-primary" id="abonarTramite">
            <span>💳</span>
            <span>Abonar Trámite</span>
          </button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Handle close
    modal.querySelector('.close-summary').onclick = () => modal.remove();
    modal.onclick = (e) => {
      if (e.target === modal) modal.remove();
    };
    
    // Handle final payment
    modal.querySelector('#abonarTramite').onclick = () => {
      const form = modal.querySelector('#tramiteForm');
      if (form.checkValidity()) {
        const formData = new FormData(form);
        // Store form data for later use
        this.formData = {
          nombre: formData.get('nombre'),
          documento: formData.get('documento'),
          telefono: formData.get('telefono'),
          archivos: formData.getAll('archivos')
        };
        
        // Now redirect to MercadoPago
        // window.location.href = `https://www.mercadopago.com.ar/transfer?cvu=0000003100134277674487&amount=${price}&description=${description}`;
      } else {
        form.reportValidity();
      }
    };
  }

  showSegurosForm() {
    const modal = document.createElement('div');
    modal.className = 'summary-modal';
    modal.innerHTML = `
      <div class="summary-content">
        <div class="summary-header">
          <h3>Cotizar Seguro</h3>
          <button class="close-summary">&times;</button>
        </div>
        <div class="summary-body">
          <form id="segurosForm" class="tramite-form">
            <div class="form-group">
              <label>Tipo de Vehículo *</label>
              <select name="tipo" required>
                <option value="">Seleccione...</option>
                <option value="auto">Auto</option>
                <option value="moto">Moto</option>
                <option value="camioneta">Camioneta</option>
                <option value="camion">Camión</option>
              </select>
            </div>
            <div class="form-group">
              <label>Marca *</label>
              <input type="text" name="marca" required>
            </div>
            <div class="form-group">
              <label>Modelo *</label>
              <input type="text" name="modelo" required>
            </div>
            <div class="form-group">
              <label>Año *</label>
              <input type="number" name="anio" min="1900" max="${new Date().getFullYear()}" required>
            </div>
            <div class="form-group">
              <label>Valor aproximado *</label>
              <input type="number" name="valor" min="0" required>
            </div>
          </form>
        </div>
        <div class="summary-footer">
          <button class="cta-btn cta-primary" id="cotizarSeguro">
            <span>🚗</span>
            <span>Cotizar Seguro</span>
          </button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Handle close
    modal.querySelector('.close-summary').onclick = () => modal.remove();
    modal.onclick = (e) => {
      if (e.target === modal) modal.remove();
    };
    
    // Handle quote
    modal.querySelector('#cotizarSeguro').onclick = () => {
      const form = modal.querySelector('#segurosForm');
      if (form.checkValidity()) {
        const formData = new FormData(form);
        const tipo = formData.get('tipo');
        const marca = formData.get('marca');
        const modelo = formData.get('modelo');
        const anio = formData.get('anio');
        const valor = parseInt(formData.get('valor'));
        
        modal.remove();
        this.showSegurosQuotes(tipo, marca, modelo, anio, valor);
      } else {
        form.reportValidity();
      }
    };
  }

  showSegurosQuotes(tipo, marca, modelo, anio, valor) {
    const modal = document.createElement('div');
    modal.className = 'summary-modal';
    
    // Generate 3 different insurance quotes
    const quotes = this.generateSegurosQuotes(tipo, marca, modelo, anio, valor);
    
    modal.innerHTML = `
      <div class="summary-content">
        <div class="summary-header">
          <h3>Cotizaciones de Seguros</h3>
          <button class="close-summary">&times;</button>
        </div>
        <div class="summary-body">
          <div class="summary-item">
            <strong>Vehículo:</strong> ${marca} ${modelo} (${anio})
          </div>
          <div class="summary-item">
            <strong>Valor:</strong> $${valor.toLocaleString()}
          </div>
          
          <div style="margin-top: 20px;">
            ${quotes.map((quote, index) => `
              <div style="background: rgba(26,26,26,0.6); border: 2px solid #5d9cec; border-radius: 8px; padding: 16px; margin-bottom: 12px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <div>
                    <div style="color: #FFD700; font-weight: 700; font-size: 16px;">${quote.company}</div>
                    <div style="color: #aaa; font-size: 12px;">${quote.type}</div>
                  </div>
                  <div style="text-align: right;">
                    <div style="color: #fff; font-weight: 700; font-size: 18px;">$${quote.price.toLocaleString()}</div>
                    <div style="color: #5d9cec; font-size: 11px;">mensual</div>
                  </div>
                </div>
                <div style="margin-top: 8px; color: #ccc; font-size: 12px;">
                  Cobertura: ${quote.coverage}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="summary-footer">
          <button class="cta-btn cta-primary" onclick="this.closest('.summary-modal').remove()">
            <span>✅</span>
            <span>Listo</span>
          </button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Handle close
    modal.querySelector('.close-summary').onclick = () => modal.remove();
    modal.onclick = (e) => {
      if (e.target === modal) modal.remove();
    };
  }

  generateSegurosQuotes(tipo, marca, modelo, anio, valor) {
    // Generate realistic insurance quotes based on vehicle value and type
    const baseRate = tipo === 'moto' ? 0.03 : tipo === 'camion' ? 0.05 : 0.025;
    const ageFactor = Math.max(1, (new Date().getFullYear() - parseInt(anio)) * 0.02);
    const valueFactor = valor / 1000000;
    
    const companies = [
      { name: 'Sancor Seguros', type: 'Cobertura Total', coverage: 'Terceros Completos + Daños Propios' },
      { name: 'La Caja', type: 'Cobertura Intermedia', coverage: 'Terceros Completos + Cristales' },
      { name: 'Mapfre', type: 'Cobertura Básica', coverage: 'Terceros Completos' }
    ];
    
    return companies.map(company => {
      const variation = 0.8 + Math.random() * 0.4; // 0.8 to 1.2
      const price = Math.round(valor * baseRate * ageFactor * variation);
      
      return {
        company: company.name,
        type: company.type,
        coverage: company.coverage,
        price: price
      };
    }).sort((a, b) => a.price - b.price);
  }

  renderVehicleAnimation() {
    return `
      <div class="vehicle-animation" style="z-index: 0;">
        <img src="/transpa ulti.png" alt="Vehículos" class="animated-vehicles">
      </div>
    `;
  }
}

new App();