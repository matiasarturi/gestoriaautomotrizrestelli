import { services } from './data.js';

// Leer la guía de trámites desde el archivo
async function loadGuiaTramites() {
  try {
    const response = await fetch('/guia de tramites .txt');
    const text = await response.text();
    return text;
  } catch (error) {
    console.log('No se pudo cargar la guía de trámites, usando información básica');
    return '';
  }
}

export class Chatbot {
  constructor(onRender) {
    this.onRender = onRender;
    this.isOpen = false;
    this.messages = [];
    this.guiaTramites = '';
    this.loadGuia();
  }

  async loadGuia() {
    this.guiaTramites = await loadGuiaTramites();
  }

  open() {
    this.isOpen = true;
    if (this.messages.length === 0) {
      this.messages.push({
        sender: 'bot',
        text: '¡Hola! Soy Flor, tu asistente personal de M.F.Restelli Gestoría. Estoy acá para ayudarte con cualquier consulta sobre trámites del automotor en La Plata. ¿En qué puedo ayudarte hoy?'
      });
    }
    this.onRender();
    this.scrollToBottom();

    const input = document.getElementById('chatInput');
    if (input) {
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.sendMessage();
        }
      });
    }
  }

  close() {
    this.isOpen = false;
    this.onRender();
  }

  sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    this.messages.push({
      sender: 'user',
      text: message
    });

    input.value = '';
    this.onRender();
    this.scrollToBottom();

    this.showTyping();
    setTimeout(() => {
      const response = this.generateResponse(message);
      this.hideTyping();
      this.messages.push({
        sender: 'bot',
        text: response
      });
      this.onRender();
      this.scrollToBottom();
    }, 800 + Math.random() * 400);
  }

  showTyping() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
      indicator.style.display = 'block';
      this.scrollToBottom();
    }
  }

  hideTyping() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
      indicator.style.display = 'none';
    }
  }

  scrollToBottom() {
    setTimeout(() => {
      const container = document.getElementById('chatMessages');
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }, 100);
  }

  generateResponse(message) {
    const msg = message.toLowerCase();

    // Greetings
    if (msg.match(/hola|buenos días|buenas tardes|buenas|hey/)) {
      return '¡Hola! Soy Flor, tu asistente de M.F.Restelli Gestoría. ¿En qué trámite te puedo asesorar? Podés consultarme sobre transferencias, informes, bajas, duplicados y más.';
    }

    // Conceptos básicos
    if (msg.match(/titular|dominio|cedula|formulario/)) {
      return 'Algunos conceptos clave:\\n• Titular: persona que figura como dueño\\n• Dominio: número de patente\\n• Cédula verde: documento que acompaña al título\\n• Formularios 02 y 08: para transferencias e inscripciones\\n\\n¿Qué trámite específico querés hacer?';
    }

    // Prices
    if (msg.match(/precio|cuánto|cuesta|valor|tarifa/)) {
      if (msg.match(/transferencia/)) {
        const service = services.find(s => s.id === 'transferencias');
        return `La transferencia de vehículos tiene un costo de $${service.price.normal.toLocaleString()} (modalidad normal, 15-20 días) o $${service.price.urgent.toLocaleString()} (urgente, 3-5 días). Recordá que sin transferencia, el anterior titular sigue siendo responsable legal. ¿Te gustaría saber qué documentación necesitás?`;
      }
      return 'Los precios varían según el trámite y la modalidad (normal o urgente). ¿Qué trámite específico te interesa? Por ejemplo: transferencia, informe de dominio, patentamiento, etc.';
    }

    // Transferencias
    if (msg.match(/transfer|comprar|vender|vendí|compré/)) {
      const service = services.find(s => s.id === 'transferencias');
      return `Para la transferencia de vehículo:\\n\\n⚠️ IMPORTANTE: Plazo máximo 30 días desde la venta\\n\\n📋 Del vendedor: Título original, cédula verde, DNI, última patente paga\\n📋 Del comprador: DNI, certificado de domicilio (máx 6 meses), verificación policial\\n\\n💰 Precio: $${service.price.normal.toLocaleString()} (normal) o $${service.price.urgent.toLocaleString()} (urgente)\\n\\n¿Querés saber más detalles?`;
    }

    // Informes
    if (msg.match(/informe|dominio|histór|dueño|titular/)) {
      if (msg.match(/histór/)) {
        const service = services.find(s => s.id === 'informe-historico');
        return `El Informe Histórico muestra TODOS los titulares que tuvo el vehículo desde su patentamiento. Es ideal antes de comprar un usado para detectar posibles irregularidades. Costo: $${service.price.normal.toLocaleString()}. Solo necesitás el número de patente y DNI.`;
      }
      const service = services.find(s => s.id === 'informe-dominio');
      return `El Informe de Dominio certifica quién es el titular legal ACTUAL del vehículo. Costo: $${service.price.normal.toLocaleString()}. Es fundamental antes de comprar un auto usado para verificar que esté todo en regla. ¿Querés que te explique la diferencia con el informe histórico?`;
    }

    // Multas/Infracciones
    if (msg.match(/multa|infracción|infraccion|fotomulta|radar/)) {
      const service = services.find(s => s.id === 'descargos');
      return `Te ayudo con infracciones! 🚦\\n\\nPodemos hacer:\\n• Descargos (impugnación de multas)\\n• Descuentos por pronto pago del 50%\\n\\n⚠️ Los descargos deben presentarse en 30 días\\n\\nCosto del servicio: $${service.price.normal.toLocaleString()}\\n\\n¿Recibiste una multa? ¿Querés saber si tiene descuento?`;
    }

    // Bajas
    if (msg.match(/baja|robo|robaron|desarme|destruc|chatarra/)) {
      if (msg.match(/robo|robaron/)) {
        const service = services.find(s => s.id === 'baja-robo');
        return `Para dar de baja por robo necesitás:\\n• Denuncia policial (¡OBLIGATORIA!)\\n• Título original\\n• Cédula verde\\n• DNI\\n\\nEsto te libera de responsabilidades futuras. Costo: $${service.price.normal.toLocaleString()}.\\n\\n⚠️ IMPORTANTE: Hacerlo rápido después del robo`;
      }
      const service = services.find(s => s.id === 'baja-desarme');
      return `La baja por desarme o destrucción libera al titular de obligaciones. Costo: $${service.price.normal.toLocaleString()}.\\n\\nSe hace cuando:\\n• El vehículo está destruido\\n• Es económicamente irreparable\\n• Para venta de partes\\n\\n⚠️ Una vez dado de baja, NO puede circular más`;
    }

    // Duplicados
    if (msg.match(/duplicado|perdí|robaron|extravié|deteriorado/)) {
      if (msg.match(/título|titulo/)) {
        const service = services.find(s => s.id === 'duplicado-titulo');
        return `El duplicado de título cuesta $${service.price.normal.toLocaleString()}.\\n\\nNecesitás:\\n• DNI original y copia\\n• Denuncia policial (si fue robado)\\n\\nDemora 10-30 días pero podés pedir certificado provisorio para circular.`;
      }
      if (msg.match(/chapa|patente/)) {
        const service = services.find(s => s.id === 'duplicado-chapas');
        return `Para duplicado de chapas patente:\\n• Denuncia policial (¡OBLIGATORIA!)\\n• Verificación policial del vehículo\\n• Título y DNI\\n\\nCosto: $${service.price.normal.toLocaleString()}\\n\\nProceso: 15-20 días. Las nuevas chapas tienen el mismo número.`;
      }
      return 'Hacemos duplicados de: título, cédula verde, cédula azul y chapas patente. ¿Cuál necesitás? Recordá que si fue robado, necesitás denuncia policial.';
    }

    // Cédula azul
    if (msg.match(/azul|autorizado|conducir|familia|empleado/)) {
      const service = services.find(s => s.id === 'cedula-azul');
      return `La cédula azul autoriza a otra persona a conducir tu vehículo legalmente.\\n\\nNecesitás:\\n• DNI del titular y del autorizado\\n• Licencia de conducir del autorizado\\n• Foto 4x4 (según jurisdicción)\\n\\nCosto: $${service.price.normal.toLocaleString()}\\n\\n⚠️ No transfiere propiedad, solo autoriza a conducir. Tiene validez limitada (1-3 años)`;
    }

    // Patentamiento
    if (msg.match(/0km|okm|nuevo|patentar|patentamiento/)) {
      const service = services.find(s => s.id === 'patentamiento');
      return `El patentamiento 0km incluye inscripción inicial en el registro. Costo: $${service.price.normal.toLocaleString()}.\\n\\nGeneralmente el concesionario inicia el trámite, pero nosotros también lo hacemos.\\n\\nRequiere: factura, certificado de origen y verificación técnica. Tenés plazos perentorios desde la compra.`;
    }

    // Motor
    if (msg.match(/motor|cambio de motor|repotenciar/)) {
      const service = services.find(s => s.id === 'cambio-motor');
      return `El cambio de motor (baja/alta) cuesta $${service.price.normal.toLocaleString()}.\\n\\nNecesitás:\\n• Factura del motor nuevo\\n• Certificados de origen\\n• Verificación policial especial\\n\\nEl motor debe cumplir especificaciones permitidas. Requiere verificación técnica especial.`;
    }

    // Cancelación prenda
    if (msg.match(/prenda|prendario|préstamo|prestamo|financiac/)) {
      const service = services.find(s => s.id === 'cancelacion-prenda');
      return `La cancelación de prenda libera tu vehículo después de pagar el préstamo. Costo: $${service.price.normal.toLocaleString()}.\\n\\nNecesitás constancia de cancelación de la entidad financiera.\\n\\n⚠️ Sin este trámite no podés transferir el auto.`;
    }

    // Cambio radicación
    if (msg.match(/radicac|mudanza|mudar|provincia/)) {
      const service = services.find(s => s.id === 'cambio-radicacion');
      return `El cambio de radicación es para cuando te mudás de provincia/municipio. Costo: $${service.price.normal.toLocaleString()}.\\n\\nImportante: debés tener TODAS las deudas de patentes pagas en origen. Requiere trámites en ambas jurisdicciones.`;
    }

    // Documentation
    if (msg.match(/document|necesito|requiere|requiero|papeles/)) {
      return 'Cada trámite tiene documentación específica. En general siempre necesitás:\\n\\n✓ DNI del titular (original y copia)\\n✓ Título del automotor\\n✓ Cédula verde\\n✓ Formularios específicos\\n✓ Comprobantes de pago\\n\\n¿Qué trámite querés hacer? Te detallo exactamente qué necesitás.';
    }

    // Location/Contact
    if (msg.match(/dónde|donde|dirección|direccion|ubicación|ubicacion|horario/)) {
      return 'Trabajamos en La Plata, Buenos Aires.\\n\\n📱 WhatsApp: +54 9 221 691 7979\\n🌐 Trámites personales y online\\n\\n¿Querés que te ayude con algún trámite específico? También podés venir personalmente a nuestra oficina.';
    }

    // Time/urgency
    if (msg.match(/cuánto.*demora|cuando.*tarda|rapido|rápido|urgente/)) {
      return 'Ofrecemos dos modalidades:\\n\\n⏱️ Normal: 15-20 días hábiles\\n⚡ Urgente: 3-5 días hábiles\\n\\nLa urgente tiene un costo adicional pero es ideal si necesitás el trámite rápido. ¿Qué trámite necesitás?';
    }

    // Payment
    if (msg.match(/pago|pagar|mercadopago|efectivo|tarjeta/)) {
      return 'Aceptamos transferencias por MercadoPago. El pago se realiza antes de iniciar el trámite.\\n\\nTambién podés consultar por WhatsApp para otras opciones de pago. ¿Te interesa algún trámite en particular?';
    }

    // Default response with more context
    const services_list = [
      'Transferencias (con denuncia de venta)',
      'Informes de dominio e histórico',
      'Bajas por robo o desarme',
      'Duplicados de título, cédula y chapas',
      'Cédula azul (autorizado a conducir)',
      'Patentamiento 0km',
      'Cancelación de prenda',
      'Cambio de radicación',
      'Descargos de infracciones'
    ];

    return `No estoy segura de entender tu consulta. Trabajo con estos trámites:\\n\\n${services_list.map(s => '• ' + s).join('\\n')}\\n\\n¿Sobre cuál querés saber más? También podés contactarnos directamente por WhatsApp: +54 9 221 691 7979`;
  }

  render() {
    return `
      <div class="chatbot-trigger" style="${this.isOpen ? 'display: none;' : ''}">
        <div class="chatbot-bubble">¿Te ayudo?</div>
        <img src="/Captura_de_pantalla_2025-12-08_074751-removebg-preview.png" alt="Flor" class="chatbot-avatar">
      </div>

      <div class="chat-window ${this.isOpen ? 'active' : ''}">
        <div class="chat-header">
          <img src="/Captura_de_pantalla_2025-12-08_074751-removebg-preview.png" alt="Flor" class="chat-avatar">
          <div class="chat-info">
            <div class="chat-name">Flor</div>
            <div class="chat-status">Asistente de Gestoría</div>
          </div>
          <div class="chat-close">
            <svg fill="none" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </div>

        <div class="chat-messages" id="chatMessages">
          ${this.messages.map(msg => `
            <div class="message ${msg.sender}">
              <div class="message-bubble">${msg.text}</div>
            </div>
          `).join('')}
          <div id="typingIndicator" style="display: none;">
            <div class="typing-indicator">
              <div class="typing-dot"></div>
              <div class="typing-dot"></div>
              <div class="typing-dot"></div>
            </div>
          </div>
        </div>

        <div class="chat-input-container">
          <input type="text" class="chat-input" id="chatInput" placeholder="Escribí tu consulta...">
          <button class="chat-send-btn" id="chatSend">
            <svg fill="none" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    `;
  }
}