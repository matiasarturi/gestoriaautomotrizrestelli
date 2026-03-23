export const services = [
  {
    id: 'transferencias',
    category: 'transferencias',
    title: 'Transferencias de Vehículos',
    shortDesc: 'Transferencia legal de propiedad, incluye denuncia de venta y compra',
    description: 'Proceso legal mediante el cual se transfiere la propiedad de un vehículo de un titular a otro. La Denuncia de Venta es el trámite que realiza el vendedor para desligarse de responsabilidades posteriores a la venta.',
    when: [
      'Al comprar o vender un vehículo usado',
      'En donaciones o sucesiones',
      'Al adquirir un vehículo por remate o subasta'
    ],
    documentation: [
      {
        title: 'PARA EL VENDEDOR (Titular actual):',
        items: [
          'Título del automotor original (o duplicado si corresponde)',
          'Cédula de identificación del automotor (verde)',
          'Última factura de pago de patente',
          'DNI original y copia',
          'Formulario 08 firmado (si aplica)',
          'Denuncia de venta firmada',
          'Pago de tasas municipales y provinciales al día'
        ]
      },
      {
        title: 'PARA EL COMPRADOR (Nuevo titular):',
        items: [
          'DNI original y copia (o CUIL/CUIT para empresas)',
          'Constancia de CUIL/CUIT',
          'Certificado de domicilio (no mayor a 6 meses)',
          'Formulario 02 firmado',
          'Verificación policial del vehículo',
          'Pago de tasas de transferencia'
        ]
      }
    ],
    info: [
      'Ambos deben presentarse con documentación original',
      'El vehículo debe tener todas las deudas regularizadas',
      'El comprador debe verificar que no existan infracciones pendientes',
      'La transferencia debe realizarse dentro de los 30 días hábiles',
      'Sin la transferencia, el titular original sigue siendo responsable legal'
    ],
    price: {
      normal: 45000,
      urgent: 75000
    }
  },
  {
    id: 'informe-dominio',
    category: 'informes',
    title: 'Informe de Dominio',
    shortDesc: 'Certifica quién es el titular legal del vehículo',
    description: 'Documento oficial que certifica quién es el titular legal del vehículo y muestra su situación registral actual.',
    when: [
      'Antes de comprar un vehículo usado',
      'Para verificar estado ante posibles deudas',
      'Para regularizar deudas antes de una transferencia',
      'Para presentar en juicios o trámites legales'
    ],
    documentation: [
      'Formulario específico según informe solicitado',
      'Número de dominio (patente) del vehículo',
      'DNI del solicitante',
      'Pago de tasa correspondiente'
    ],
    info: [
      'Es requisito esencial previo a cualquier operación',
      'Tiene validez limitada (generalmente 30 días)',
      'Permite detectar fraudes o irregularidades',
      'Puede obtenerse online o con gestor'
    ],
    price: {
      normal: 8000,
      urgent: 15000
    }
  },
  {
    id: 'informe-historico',
    category: 'informes',
    title: 'Informe Histórico',
    shortDesc: 'Muestra todos los titulares que tuvo el vehículo',
    description: 'Documento oficial que muestra el historial completo de titulares que tuvo el vehículo desde su patentamiento.',
    when: [
      'Antes de comprar un vehículo usado',
      'Para verificar cantidad de dueños anteriores',
      'Para detectar posibles irregularidades históricas',
      'En tasaciones o peritajes'
    ],
    documentation: [
      'Número de dominio (patente) del vehículo',
      'DNI del solicitante',
      'Formulario de solicitud',
      'Pago de tasa correspondiente'
    ],
    info: [
      'Muestra todos los cambios de titularidad',
      'Útil para detectar vehículos "choqueados"',
      'Complementa al informe de dominio',
      'Aumenta la seguridad en la compra'
    ],
    price: {
      normal: 10000,
      urgent: 18000
    }
  },
  {
    id: 'infracciones',
    category: 'informes',
    title: 'Informe de Infracciones',
    shortDesc: 'Lista las multas pendientes de pago',
    description: 'Documento que detalla todas las infracciones de tránsito pendientes de pago asociadas al vehículo.',
    when: [
      'Antes de una transferencia',
      'Para regularizar deudas',
      'Al recibir notificaciones de multas',
      'Para verificar estado del vehículo'
    ],
    documentation: [
      'Número de dominio (patente)',
      'DNI del titular',
      'Formulario de solicitud'
    ],
    info: [
      'Las infracciones deben saldarse para transferir',
      'Incluye multas de CABA y Provincia',
      'Permite aprovechar descuentos por pronto pago',
      'Se actualiza periódicamente'
    ],
    price: {
      normal: 6000,
      urgent: 12000
    }
  },
  {
    id: 'baja-robo',
    category: 'bajas',
    title: 'Baja por Robo',
    shortDesc: 'Dar de baja un vehículo que fue robado o hurtado',
    description: 'Procedimiento para dar de baja un vehículo del registro automotor cuando ha sido sustraído, liberando al titular de obligaciones.',
    when: [
      'Cuando el vehículo ha sido robado',
      'Inmediatamente después de la denuncia policial',
      'Para evitar responsabilidades futuras'
    ],
    documentation: [
      'Título del automotor original',
      'Cédula de identificación (verde)',
      'DNI del titular',
      'Denuncia policial (obligatoria)',
      'Formulario específico de baja',
      'Pago de tasas pendientes'
    ],
    info: [
      'Debe realizarse la denuncia policial inmediatamente',
      'Una vez dada de baja, el vehículo NO puede circular',
      'Libera al titular de responsabilidades',
      'Es irreversible salvo recupero del vehículo'
    ],
    price: {
      normal: 25000,
      urgent: 42000
    }
  },
  {
    id: 'baja-desarme',
    category: 'bajas',
    title: 'Baja por Desarme/Destrucción',
    shortDesc: 'Para vehículos destruidos o que serán desarmados',
    description: 'Procedimiento para dar de baja un vehículo cuando está destruido, es chatarra o será desarmado para venta de partes.',
    when: [
      'Cuando está destruido o siniestrado totalmente',
      'Cuando es económicamente irreparable',
      'Cuando se desea desarmar para venta de repuestos'
    ],
    documentation: [
      'Título del automotor original',
      'Cédula de identificación (verde)',
      'DNI del titular',
      'Certificado de destrucción (para desarme)',
      'Formulario específico de baja',
      'Pago de tasas pendientes'
    ],
    info: [
      'Una vez dada de baja, el vehículo NO puede circular',
      'Las bajas con recupero requieren desarmadero autorizado',
      'La baja impositiva municipal es independiente',
      'Proceso irreversible'
    ],
    price: {
      normal: 28000,
      urgent: 45000
    }
  },
  {
    id: 'duplicado-titulo',
    category: 'duplicados',
    title: 'Duplicado de Título',
    shortDesc: 'Obtener nuevo título por pérdida, robo o deterioro',
    description: 'Obtención de título del automotor cuando el original se ha extraviado, deteriorado o robado.',
    when: [
      'Pérdida, robo o destrucción del título',
      'Deterioro que imposibilite la lectura',
      'Cambio de datos del titular'
    ],
    documentation: [
      'Formulario específico para duplicado',
      'DNI original y copia del titular',
      'Denuncia policial (en caso de robo)',
      'Título en mal estado (si existe)',
      'Pago de tasas correspondientes'
    ],
    info: [
      'Los duplicados tienen la misma validez que los originales',
      'En caso de robo, la denuncia policial es obligatoria',
      'El proceso puede demorar entre 10 y 30 días hábiles',
      'Se puede solicitar certificado provisorio'
    ],
    price: {
      normal: 22000,
      urgent: 38000
    }
  },
  {
    id: 'duplicado-cedula',
    category: 'duplicados',
    title: 'Duplicado de Cédula',
    shortDesc: 'Nueva cédula verde por pérdida o deterioro',
    description: 'Obtención de cédula de identificación del automotor cuando la original se ha extraviado, deteriorado o robado.',
    when: [
      'Pérdida o robo de la cédula',
      'Deterioro que imposibilite su uso',
      'Actualización de datos'
    ],
    documentation: [
      'Formulario de solicitud',
      'DNI original y copia',
      'Denuncia policial (si fue robada)',
      'Cédula deteriorada (si existe)',
      'Pago de tasa'
    ],
    info: [
      'Tiene la misma validez que la original',
      'Es necesaria para circular',
      'Denuncia obligatoria en caso de robo',
      'Demora aproximada: 10-15 días'
    ],
    price: {
      normal: 18000,
      urgent: 30000
    }
  },
  {
    id: 'duplicado-chapas',
    category: 'duplicados',
    title: 'Duplicado de Chapas',
    shortDesc: 'Nuevas chapas patente por pérdida o robo',
    description: 'Obtención de nuevas chapas patente cuando las originales se han extraviado, robado o deteriorado.',
    when: [
      'Pérdida o robo de chapas',
      'Deterioro que imposibilite su lectura',
      'Destrucción accidental'
    ],
    documentation: [
      'Formulario de solicitud',
      'DNI del titular',
      'Denuncia policial (obligatoria)',
      'Verificación policial del vehículo',
      'Título del automotor',
      'Pago de tasas'
    ],
    info: [
      'Requiere verificación policial obligatoria',
      'Denuncia policial es requisito excluyente',
      'Las nuevas chapas tienen el mismo número',
      'Proceso: 15-20 días hábiles'
    ],
    price: {
      normal: 35000,
      urgent: 55000
    }
  },
  {
    id: 'cedula-azul',
    category: 'otros',
    title: 'Cédula Azul (Autorizado a Conducir)',
    shortDesc: 'Autoriza a terceros a conducir el vehículo',
    description: 'Documento que autoriza a una persona distinta del titular a conducir el vehículo legalmente.',
    when: [
      'Para empleados que conducen vehículos de la empresa',
      'Para familiares que comparten un vehículo',
      'Para evitar problemas en controles viales'
    ],
    documentation: [
      'Formulario específico',
      'DNI original y copia del titular',
      'DNI original y copia del autorizado',
      'Licencia de conducir del autorizado',
      'Título del automotor o cédula verde',
      'Certificado de domicilio del autorizado',
      'Foto 4x4 del autorizado (según jurisdicción)'
    ],
    info: [
      'La cédula azul NO transfiere propiedad',
      'Tiene validez limitada (1 a 3 años)',
      'El titular sigue siendo responsable legal',
      'Puede haber límites en cantidad de autorizados'
    ],
    price: {
      normal: 16000,
      urgent: 28000
    }
  },
  {
    id: 'cambio-radicacion',
    category: 'otros',
    title: 'Cambio de Radicación',
    shortDesc: 'Cambiar jurisdicción donde está registrado el vehículo',
    description: 'Trámite para cambiar la jurisdicción donde está registrado el vehículo al mudar de domicilio el titular.',
    when: [
      'Cuando el titular se muda a otra provincia/municipio',
      'Al comprar vehículo radicado en otra jurisdicción',
      'Por requerimiento administrativo'
    ],
    documentation: [
      'Título original del automotor',
      'Cédula de identificación (verde)',
      'DNI del titular con nuevo domicilio',
      'Certificado de domicilio actualizado',
      'Verificación policial del vehículo',
      'Libre deuda de patentes de origen',
      'Alta en nuevo municipio',
      'Formularios específicos'
    ],
    info: [
      'Requiere trámites en origen y destino',
      'Deben pagarse todas las deudas en origen',
      'El vehículo debe presentarse para verificación',
      'Los plazos varían según provincias'
    ],
    price: {
      normal: 40000,
      urgent: 68000
    }
  },
  {
    id: 'patentamiento',
    category: 'otros',
    title: 'Patentamiento 0km',
    shortDesc: 'Inscripción inicial de vehículo nuevo',
    description: 'Proceso de inscripción inicial de un vehículo nuevo o importado en el registro automotor.',
    when: [
      'Al comprar un vehículo 0km',
      'Para vehículos importados',
      'En regularización de vehículos sin patentar'
    ],
    documentation: [
      'Formulario 02 y 08 completos',
      'Factura original de concesionaria',
      'Certificado de origen o fabricación',
      'Formulario 13 para verificación técnica',
      'DNI original y copia del titular',
      'Constancia de CUIL/CUIT',
      'Certificado de domicilio',
      'Pago de impuestos (IVA, ingresos brutos, sellos)',
      'Seguro obligatorio vigente'
    ],
    info: [
      'El concesionario generalmente inicia el trámite',
      'Tiene plazos perentorios desde la compra',
      'Circula con permiso provisorio hasta completarse',
      'Requiere verificación técnica en planta verificadora'
    ],
    price: {
      normal: 55000,
      urgent: 90000
    }
  },
  {
    id: 'cancelacion-prenda',
    category: 'otros',
    title: 'Cancelación de Prenda',
    shortDesc: 'Liberar vehículo de garantía prendaria',
    description: 'Proceso para liberar un vehículo que tenía una prenda como garantía de un préstamo, una vez pagada la deuda.',
    when: [
      'Al finalizar el pago de un préstamo prendario',
      'Al refinanciar con otra entidad',
      'Por venta del vehículo con prenda'
    ],
    documentation: [
      'Título original del automotor',
      'Constancia de cancelación emitida por entidad',
      'Formulario específico de cancelación',
      'DNI del titular',
      'Pago de tasa registral'
    ],
    info: [
      'Sin este trámite, no se puede transferir el vehículo',
      'La entidad financiera debe emitir libre deuda',
      'El vehículo queda liberado como garantía',
      'Es requisito previo para cualquier otro trámite'
    ],
    price: {
      normal: 30000,
      urgent: 50000
    }
  },
  {
    id: 'cambio-motor',
    category: 'otros',
    title: 'Baja/Alta de Motor',
    shortDesc: 'Cambio de motor por reposición o recambio',
    description: 'Registro de cambio de motor del vehículo, ya sea por reposición (igual) o por recambio (diferente).',
    when: [
      'Cuando el motor original se destruye',
      'Para mejorar las prestaciones del vehículo',
      'En reconstrucciones de vehículos siniestrados'
    ],
    documentation: [
      'Título original del automotor',
      'Cédula de identificación (verde)',
      'DNI del titular',
      'Factura de compra del nuevo motor',
      'Certificado de baja del motor original',
      'Certificado de origen del motor nuevo',
      'Verificación policial del vehículo',
      'Formularios específicos'
    ],
    info: [
      'El motor debe ser acorde a especificaciones',
      'Requiere verificación técnica especial',
      'Cambios no autorizados pueden inhabilitar el vehículo',
      'Debe actualizarse la cédula identificadora'
    ],
    price: {
      normal: 38000,
      urgent: 62000
    }
  },
  {
    id: 'descargos',
    category: 'otros',
    title: 'Descargos de Infracciones',
    shortDesc: 'Impugnar multas y obtener descuentos',
    description: 'Procedimiento para impugnar multas de tránsito y obtener descuentos por pronto pago en CABA y Provincia.',
    when: [
      'Al recibir una multa que se considera incorrecta',
      'Para aprovechar descuentos por pago voluntario',
      'Cuando hay errores en la infracción'
    ],
    documentation: [
      'Fotocopia de la infracción',
      'DNI del titular del vehículo',
      'Formulario de descargo específico',
      'Fotos o pruebas documentales (si aplica)',
      'Para descuentos: comprobante de pago en plazo'
    ],
    info: [
      'Los plazos para descargos son perentorios (30 días)',
      'Los descuentos por pronto pago suelen ser del 50%',
      'El descargo no garantiza eliminación de la multa',
      'Algunas jurisdicciones permiten trámites online',
      'Las multas vencidas generan recargos'
    ],
    price: {
      normal: 12000,
      urgent: 22000
    }
  }
];