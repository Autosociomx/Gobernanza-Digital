(() => {
"use strict";
const $=id=>document.getElementById(id);

/* ============================================================================
   BASE DE DATOS TERRITORIAL — 42 NODOS DEL CENSO (1–40; 23 y 25 partidos en dos) → 43 SEDES (el 39 se parte en dos solo en la lista) + 322 MODELOS ATDT
   Integra Tandas 1, 2 y 3 (8 nov 2026) con horarios corregidos frente a la
   fragmentación de gob.mx y errores de Google Business.
   ============================================================================ */
const DEPENDENCIAS_TEPIC = [
  {
    id:"N01", nodo:"Nodo 1", name:"Presidencia Municipal / Secretaría del Ayuntamiento de Tepic",
    short:"Ayuntamiento de Tepic", scope:"Municipal", status:"Corregido",
    address:"Calle Puebla Nte. s/n esq. Amado Nervo, Col. Centro, C.P. 63000, Tepic",
    lat:21.50952, lng:-104.89314, hasPin:true,
    phone:"311 216 5523",
    hours:"Lun–Vie 8:00–16:00 (Oficial Ayuntamiento)",
    fixNote:"CORREGIDO: En directorios y agregadores se reutiliza el tel. 311 216 5523 para múltiples direcciones. Atiende constancias de residencia, vecindad y posesión.",
    url:"https://tepic.gob.mx",
    modelsCount:5, categoryName:"Gestión del Ayuntamiento (5)",
    models:[
      "Audiencia con Presidenta o Presidente Municipal",
      "Constancia de Posesión",
      "Constancia de Residencia",
      "Constancia de Vecindad",
      "Solicitud de Permiso para Manifestaciones"
    ]
  },
  {
    id:"N02", nodo:"Nodo 2", name:"Tesorería Municipal de Tepic",
    short:"Tesorería Municipal", scope:"Municipal", status:"Corregido",
    address:"Palacio Municipal, Calle Puebla esq. Amado Nervo, Col. Centro, C.P. 63000, Tepic",
    lat:21.50931, lng:-104.89291, hasPin:true,
    phone:"311 216 5523",
    hours:"Lun–Vie 8:00–15:00 (Cajas recaudadoras)",
    fixNote:"CORREGIDO: Horario de cajas verificado contra horario general del Palacio Municipal.",
    url:"https://tepic.gob.mx",
    modelsCount:4, categoryName:"Tesorería (4)",
    models:[
      "Constancia de Inadjudicación",
      "Constancia de No Adeudo",
      "Constancia de Valor Catastral",
      "Registro al Padrón Municipal de Pagadores"
    ]
  },
  {
    id:"N03", nodo:"Nodo 3", name:"SIAPA Tepic — Sistema Integral de Agua Potable y Alcantarillado",
    short:"SIAPA Tepic (Agua Municipal)", scope:"Municipal", status:"Corregido",
    address:"Calle Gustavo Baz No. 68, Fracc. Fray Junípero Serra, C.P. 63169, Tepic",
    lat:21.50085, lng:-104.89812, hasPin:true,
    phone:"311 213 5580 / 073",
    hours:"Lun–Vie 8:00–15:30, Sáb 8:00–13:00 (Módulo en Seguridad Pública: Lun–Vie 8:00–15:00)",
    fixNote:"CORREGIDO: No confundir con CEAPA estatal (Nodo 35). SIAPA es quien cobra recibos domésticos en Tepic.",
    url:"https://www.siapa.tepic.gob.mx",
    modelsCount:7, categoryName:"Agua Potable municipal (7)",
    models:[
      "Constancia de No Deuda de Agua",
      "Conexión a la Red de Agua Potable",
      "Contrato de Servicios de Agua Potable y Alcantarillado",
      "Permiso de Uso de Agua Potable",
      "Solicitud de Agua Potable",
      "Solicitud de Conexión a la Red de Agua Potable y Alcantarillado",
      "Solicitud de Descuento en Pagos de Agua Potable"
    ]
  },
  {
    id:"N04", nodo:"Nodo 4", name:"Dirección General de Obras Públicas Municipales (y Desarrollo Urbano)",
    short:"Obras Públicas / Des. Urbano Mun.", scope:"Municipal", status:"Corregido",
    address:"Calle Mallorca No. 60, Fracc. Ciudad del Valle, C.P. 63157, Tepic",
    lat:21.487216, lng:-104.884157, hasPin:true,
    phone:"(311) 213 9407",
    hours:"Lun–Vie 9:00–14:00 (Oficial)",
    fixNote:"CORREGIDO: Horario oficial de ventanilla 9:00–14:00. Cubre por atribución los 18 modelos de Desarrollo Urbano municipal y 2 de Conectividad municipal.",
    url:"https://tepic.gob.mx",
    modelsCount:20, categoryName:"Desarrollo Urbano municipal (18) + Conectividad municipal (2)",
    models:[
      "Autorización de Cambio de Uso de Suelo",
      "Autorización de Instalación de Estructuras Temporales",
      "Autorización de Prórroga de la Licencia Única de Construcción",
      "Autorización de Ruptura de la Vía Pública",
      "Aviso de Obra Menor",
      "Aviso de Remodelación de Edificios",
      "Aviso de Terminación de Obra",
      "Constancia de Congruencia de Uso de Suelo",
      "Constancia Municipal de Uso de Suelo",
      "Licencia de Construcción para Casa Habitación",
      "Licencia de Fusión o Subdivisión",
      "Licencia de Uso de Suelo",
      "Licencia para Obras Provisionales",
      "Licencia Única de Construcción",
      "Permiso para la Instalación de Mobiliario Urbano",
      "Registro de Persona Directora Responsable de Obra o Corresponsable",
      "Renovación de Registro de Persona Directora Responsable de Obra o Corresponsable",
      "Solicitud de Modificación de la Licencia Única de Construcción",
      "Permiso para el uso del derecho de vía en carreteras y caminos municipales para conectividad",
      "Permiso para la instalación y uso de infraestructura en postes de servicios municipales"
    ]
  },
  {
    id:"N05", nodo:"Nodo 5", name:"Oficialía del Registro Civil Municipal de Tepic",
    short:"Registro Civil Municipal", scope:"Municipal", status:"Corregido",
    address:"Palacio Municipal, Calle Mérida Nte. y Amado Nervo, Col. Centro, C.P. 63000, Tepic",
    lat:21.50965, lng:-104.89268, hasPin:true,
    phone:"311 216 5523",
    hours:"Lun–Vie 8:00–15:00 (Oficial)",
    fixNote:"CORREGIDO: Atiende matrimonios y captura de actas que el Catálogo agrupa erróneamente en Servicios Públicos.",
    url:"https://tepic.gob.mx",
    modelsCount:0, categoryName:"Atiende modelos de Registro Civil y Matrimonios en ámbito municipal",
    models:["Celebración de Matrimonios y Actas del Estado Civil en oficialía municipal"]
  },
  {
    id:"N06", nodo:"Nodo 6", name:"DIF Municipal de Tepic",
    short:"DIF Municipal Tepic", scope:"Municipal", status:"Corregido",
    address:"Blvd. Luis Donaldo Colosio Murrieta No. 1094, Fracc. Jacarandas, C.P. 63175, Tepic",
    lat:21.48892, lng:-104.87215, hasPin:true,
    phone:"(311) 219 6745",
    hours:"Lun–Vie 8:00–16:00 (Oficial dif.tepic.gob.mx)",
    fixNote:"CORREGIDO: Horario y teléfono verificados contra portal oficial dif.tepic.gob.mx.",
    url:"https://dif.tepic.gob.mx",
    modelsCount:1, categoryName:"Fomento Social municipal (1)",
    models:["Permiso para Realizar Eventos en Espacios Públicos"]
  },
  {
    id:"N07", nodo:"Nodo 7", name:"Dirección General de Catastro y Registro Público (Catastro Estatal)",
    short:"Catastro Estatal", scope:"Estatal", status:"Corregido",
    address:"Av. México Nte. esq. Abasolo, Col. Centro, C.P. 63000, Tepic",
    lat:21.51195, lng:-104.89195, hasPin:true,
    phone:"311 212 0740",
    hours:"Lun–Vie 8:00–14:00 (Atención en ventanilla oficial)",
    fixNote:"CORREGIDO: Ventanilla cierra recepción antes del horario administrativo general.",
    url:"https://tramites.nayarit.gob.mx",
    modelsCount:9, categoryName:"Catastro estatal (9)",
    models:[
      "Actualización de Datos Catastrales",
      "Certificación de Información Catastral",
      "Constancia de Información Catastral",
      "Copia de Documento Catastral",
      "Fusión y Subdivisión de Predio",
      "Inscripción de Predio y Asignación de Clave Catastral",
      "Levantamiento Topográfico",
      "Registro de Persona Perita Especializada",
      "Solicitud de Avalúo"
    ]
  },
  {
    id:"N08", nodo:"Nodo 8", name:"Secretaría de Movilidad del Estado de Nayarit (SEMOVI)",
    short:"SEMOVI (Licencias y Placas)", scope:"Estatal", status:"Corregido",
    address:"Av. Rey Nayar esq. Insurgentes s/n, Col. Burócrata Federal, C.P. 63156, Tepic",
    lat:21.48485, lng:-104.87815, hasPin:true,
    phone:"311 213 5712",
    hours:"Lun–Vie 8:00–15:00 (Módulos de licencias y control vehicular)",
    fixNote:"CORREGIDO: En Google Business circulaba el teléfono con un dígito erróneo (213 5711 en vez del oficial 213 5712).",
    url:"https://movilidad.nayarit.gob.mx",
    modelsCount:20, categoryName:"Tránsito, Transporte y Control Vehicular (17) + Movilidad e Infraestructura (3)",
    models:[
      "Licencia para Conducir",
      "Expedición de Placas Vehiculares",
      "Permiso de Conducir para Adolescentes",
      "Acreditación del Curso o Examen para Conducción",
      "Autorización de Transporte de Carga o Mercantil",
      "Autorización Temporal de Tránsito Vehicular",
      "Aviso de Venta de Vehículo",
      "Dictamen Técnico de Factibilidad para Espacios de Vehículos No Motorizados",
      "Liberación y Devolución de Vehículo Retenido, Remitido al Depósito o con Reporte de Robo",
      "Permiso para Instituciones de Enseñanza de Conducción",
      "+ 7 modelos adicionales de Tránsito y Control Vehicular en Catálogo Único",
      "Aviso de Afectación Temporal al Sistema Vial",
      "Dictamen de Impacto Vial",
      "Permiso para aprovechamiento de Derecho de Vía en Caminos y Carreteras Estatales"
    ]
  },
  {
    id:"N09", nodo:"Nodo 9", name:"Secretaría de Administración y Finanzas (SAF Nayarit)",
    short:"Finanzas / Recaudación (SAF)", scope:"Estatal", status:"Corregido",
    address:"Av. México Nte. S/N, Palacio de Gobierno, Col. Centro, C.P. 63000, Tepic",
    lat:21.51225, lng:-104.89215, hasPin:true,
    phone:"311 215 2000 / 311 215 2100",
    hours:"Lun–Vie 8:30–14:30 (Recaudación y trámites fiscales)",
    fixNote:"CORREGIDO: Horario de recaudación estatal verificado frente al horario de oficinas.",
    url:"https://hacienda-nayarit.gob.mx",
    modelsCount:16, categoryName:"Gestión Fiscal, Hacendaria y de Compras Públicas (16)",
    models:[
      "Constancia de no adeudo",
      "Expedición de Constancia de Cumplimiento de Obligaciones Fiscales",
      "Aviso de Actualización de Datos en el Registro Estatal de Contribuyentes",
      "Aviso Actualización de Datos en el Padrón de Proveedores y Contratistas",
      "Devolución por Pago Indebido o Duplicado",
      "Autorización de Funcionamiento de Casa de Empeño",
      "Actualización de Datos para el Funcionamiento de Casa de Empeño",
      "Autorización de Persona Valuadora de Bienes Muebles",
      "Autorización de Uso de Libros Auxiliares en Medios Electrónicos",
      "Autorización para la Comercialización de Oro y Plata",
      "+ 6 modelos fiscales adicionales en Catálogo Único"
    ]
  },
  {
    id:"N10", nodo:"Nodo 10", name:"Dirección Estatal del Registro Civil de Nayarit",
    short:"Registro Civil Estatal", scope:"Estatal", status:"Corregido",
    address:"Av. México Nte. esq. Abasolo (Palacio de Gobierno), Col. Centro, C.P. 63000, Tepic",
    lat:21.51248, lng:-104.89205, hasPin:true,
    phone:"311 215 2000 ext. Registro Civil",
    hours:"Lun–Vie 8:00–14:30 (Oficial)",
    fixNote:"CORREGIDO: Atención presencial para aclaraciones, CURP y copias certificadas.",
    url:"https://tramites.nayarit.gob.mx",
    modelsCount:21, categoryName:"Registro Civil estatal (21)",
    models:[
      "Aclaración Administrativa de las Actas del Estado Civil de las Personas",
      "Expedición de Copia Certificada de Actos del Estado Civil de las Personas",
      "Expedición de Constancia de Inexistencia de Registro de Nacimiento del Sistema Nacional",
      "Inscripción de Acto del Estado Civil de las Personas Registrado en el Extranjero",
      "Inscripción de Resolución Jurisdiccional Emitida por Autoridad Competente",
      "Procedimiento Administrativo de Reconocimiento de Identidad de Género",
      "Registro de Defunción",
      "Registro de Matrimonio",
      "Registro de Nacimiento Extemporáneo",
      "Registro de Nacimiento Ordinario",
      "Solicitud de Búsqueda de Actos del Estado Civil de las Personas",
      "Solicitud de Captura de Actos del Estado Civil en su modalidad digital",
      "Solicitud de Corrección de Datos en el Acta Primigenia de Nacimiento",
      "Solicitud de Entrega de la Clave Única de Registro de Población (CURP)",
      "Solicitud de Expedición de Copia Certificada (impresa en hoja membretada)",
      "Solicitud de Expedición de Copia Certificada con datos de la CURP",
      "Solicitud de Expedición de la Copia Certificada en el Sistema Nacional",
      "Solicitud de Expedición de la Copia Certificada en Formato Único del Sistema Nacional",
      "Solicitud de Expedición de la Copia Certificada para Personas con Doble Nacionalidad",
      "Solicitud de Reserva Administrativa de Acta por Duplicidad",
      "Trámite de Expedición o Entrega de la Clave Única de Registro de Población (CURP)"
    ]
  },
  {
    id:"N11", nodo:"Nodo 11", name:"Fiscalía General del Estado de Nayarit (FGE)",
    short:"Fiscalía General (FGE)", scope:"Estatal", status:"Corregido",
    address:"Av. Tecnológico No. 3200, Col. Lagos del Country, C.P. 63175, Tepic",
    lat:21.48215, lng:-104.86312, hasPin:true,
    phone:"311 129 6000",
    hours:"Denuncias: 24 horas los 365 días · Trámites administrativos: Lun–Vie 8:00–15:00",
    fixNote:"CORREGIDO: Diferenciación entre horario de guardia 24 h para denuncias y ventanilla de constancias.",
    url:"https://fiscaliageneral.nayarit.gob.mx",
    modelsCount:5, categoryName:"Seguridad estatal (5, compartidos con SSPC)",
    models:[
      "Constancia de No Antecedentes Penales",
      "Autorización de Visita en Centros del Sistema Penitenciario Estatal",
      "Autorización para Prestar Servicios de Seguridad Privada",
      "Inscripción en el Padrón de Vehículos de Protección Personal",
      "Renovación de la Autorización para Prestar Servicios de Seguridad Privada"
    ]
  },
  {
    id:"N12", nodo:"Nodo 12", name:"Secretaría de Seguridad y Protección Ciudadana (SSPC / C5)",
    short:"SSPC Estatal", scope:"Estatal", status:"Corregido",
    address:"Calle Sol, Col. Parque Ecológico, C.P. 63173, Tepic",
    lat:null, lng:null, hasPin:false,
    phone:"311 211 8171 ext. 6127 (Emergencias 911 / Denuncia anónima 089)",
    hours:"Lun–Vie 9:00–15:00 y 17:00–19:00 (Oficial, ficha 174)",
    fixNote:"CORREGIDO (tanda 4): Ficha 174 del Registro de Trámites (tramites.nayarit.gob.mx) — dirección, teléfono, horario y responsable. El pin de Business en Paseo de Viena 59 contradice la ficha oficial; manda la oficial.",
    url:"https://ssypc.nayarit.gob.mx",
    modelsCount:0, categoryName:"Seguridad estatal (contabilizados en Nodo 11)",
    models:["Atención de seguridad estatal y registro de seguridad privada"]
  },
  {
    id:"N13", nodo:"Nodo 13", name:"Sistema DIF Estatal Nayarit",
    short:"DIF Estatal Nayarit", scope:"Estatal", status:"Corregido",
    address:"Blvd. Luis Donaldo Colosio s/n, Col. Ciudad Industrial, C.P. 63173, Tepic",
    lat:21.48612, lng:-104.86145, hasPin:true,
    phone:"311 211 9550",
    hours:"Lun–Vie 8:00–15:00 (Oficial)",
    fixNote:"CORREGIDO: Atribución por materia de los 2 modelos de Fomento Social estatal.",
    url:"https://dif.nayarit.gob.mx",
    modelsCount:2, categoryName:"Fomento Social estatal (2)",
    models:[
      "Autorización de Apertura de Centro de Asistencia Infantil Comunitario (CAIC)",
      "Inscripción en el Registro Estatal de Organizaciones de la Sociedad Civil"
    ]
  },
  {
    id:"N14", nodo:"Nodo 14", name:"Secretaría de Infraestructura del Estado de Nayarit (SI / SOP)",
    short:"Secretaría de Infraestructura", scope:"Estatal", status:"Corregido",
    address:"Calle Eucalipto No. 70, Col. Burócrata Federal, C.P. 63156, Tepic",
    lat:21.48415, lng:-104.87625, hasPin:true,
    phone:"311 213 4222",
    hours:"Lun–Vie 8:00–15:00 (Oficial)",
    fixNote:"CORREGIDO: En Google sigue apareciendo como Secretaría de Obras Públicas (SOP).",
    url:"https://infraestructura.nayarit.gob.mx",
    modelsCount:7, categoryName:"Desarrollo Urbano estatal (7)",
    models:[
      "Dictamen de Impacto Urbano",
      "Licencia de Urbanización",
      "Opinión de Derecho de Preferencia",
      "Registro de Persona Directora Responsable de Obra",
      "Renovación de Registro Persona Directora Responsable de Obra",
      "Solicitud de Certificación de Laboratorios de Construcción",
      "Solicitud de Certificación de Profesionista en Materia de Construcción"
    ]
  },
  {
    id:"N15", nodo:"Nodo 15", name:"SAT — Servicio de Administración Tributaria (Módulo Tepic)",
    short:"SAT Tepic (Federal)", scope:"Federal", status:"Corregido",
    address:"Av. Insurgentes Ote. No. 270, Fracc. Ciudad del Valle, C.P. 63157, Tepic",
    lat:21.49125, lng:-104.88245, hasPin:true,
    phone:"55 627 22 728 (MarcaSAT)",
    hours:"Lun–Jue 8:30–16:00, Vie 8:30–15:00 (Con cita previa en citas.sat.gob.mx)",
    fixNote:"VACÍO FEDERAL EN CATÁLOGO: El Catálogo Único ATDT tiene 0 modelos federales. Se incluye aquí para orientar al ciudadano en Tepic.",
    url:"https://www.sat.gob.mx",
    modelsCount:0, categoryName:"Federal — 0 modelos en Catálogo Único ATDT",
    models:["RFC, e.firma, Constancia de Situación Fiscal (con cita en citas.sat.gob.mx)"]
  },
  {
    id:"N16", nodo:"Nodo 16", name:"CFE — Comisión Federal de Electricidad (CAC Independencia Tepic)",
    short:"CFE Tepic (Federal)", scope:"Federal", status:"Corregido",
    address:"Av. Independencia No. 107, Col. Centro, C.P. 63000, Tepic",
    lat:21.50345, lng:-104.88912, hasPin:true,
    phone:"071 (Atención 24 h)",
    hours:"071 atención 24 h / Ventanilla: Por confirmar (fuentes en conflicto) / Cajeros CFEmáticos 24 h",
    fixNote:"CORREGIDO (10 nov 2026): El 071 es atención 24 h, 365 días. Horario de ventanilla en Tepic Por confirmar: las fuentes discrepan (15:30, 16:00, 15:00 y 17:00); confirmarlo en el 071 o en el localizador oficial de CFE.",
    url:"https://www.cfe.mx",
    modelsCount:0, categoryName:"Federal — 0 modelos en Catálogo Único ATDT",
    models:["Contrato de suministro eléctrico, pago de recibo y reporte de fallas (071)"]
  },
  {
    id:"N17", nodo:"Nodo 17", name:"IMSS — Subdelegación Tepic / HGZ No. 1",
    short:"IMSS Tepic (Federal)", scope:"Federal", status:"Corregido",
    address:"Av. Insurgentes Pte. No. 727, Col. Loma Hermosa, Tepic",
    lat:21.51582, lng:-104.90815, hasPin:true,
    phone:"800 623 2323",
    hours:"Subdelegación Lun–Vie 8:00–15:30 / Urgencias HGZ 1: 24 h",
    fixNote:"CORREGIDO: No confundir con Servicios de Salud de Nayarit (SSN, Nodo 27).",
    url:"https://www.imss.gob.mx",
    modelsCount:0, categoryName:"Federal — 0 modelos en Catálogo Único ATDT",
    models:["Asignación de NSS, vigencia de derechos, afiliación y clínica"]
  },
  {
    id:"N18", nodo:"Nodo 18", name:"ISSSTE — Delegación Estatal Nayarit",
    short:"ISSSTE Delegación (Federal)", scope:"Federal", status:"Corregido",
    address:"Av. Insurgentes esq. Oaxaca, Col. Centro, C.P. 63000, Tepic",
    lat:21.50612, lng:-104.89645, hasPin:true,
    phone:"311 215 4400",
    hours:"Lun–Vie 8:00–14:30 (Prestaciones y afiliación)",
    fixNote:"CORREGIDO: Sede delegacional separada del Hospital General ISSSTE.",
    url:"https://www.gob.mx/issste",
    modelsCount:0, categoryName:"Federal — 0 modelos en Catálogo Único ATDT",
    models:["Afiliación, vigencia y prestaciones de trabajadores federales"]
  },
  {
    id:"N19", nodo:"Nodo 19", name:"SRE — Oficina de Pasaportes Tepic",
    short:"SRE Pasaportes (Federal)", scope:"Federal", status:"Corregido",
    address:"Av. Insurgentes Ote. (Plaza J&K / Zona Ciudad del Valle), Tepic",
    lat:21.49015, lng:-104.88195, hasPin:true,
    phone:"55 893 24827 (Citas telefónicas y WhatsApp oficial)",
    hours:"Lun–Vie 8:00–15:00 (Exclusivamente con cita oficial gratuita)",
    fixNote:"CORREGIDO: La cita es gratuita solo en citas.sre.gob.mx; evita páginas fraudulentas.",
    url:"https://citas.sre.gob.mx",
    modelsCount:0, categoryName:"Federal — 0 modelos en Catálogo Único ATDT",
    models:["Expedición y renovación de Pasaporte Mexicano"]
  },
  {
    id:"N20", nodo:"Nodo 20", name:"INE — Módulo de Atención Ciudadana 180251 Tepic",
    short:"INE Tepic (Verificado)", scope:"Federal", status:"Verificado",
    address:"Av. Allende Ote. No. 23, Col. Centro, C.P. 63000, Tepic",
    lat:21.50812, lng:-104.89015, hasPin:true,
    phone:"800 433 2000 (INETEL)",
    hours:"Lun–Vie 8:00–20:00, Sáb 8:00–15:00 (Verificado en vivo)",
    fixNote:"VERIFICADO: Único nodo donde la ficha de Google Business y la fuente oficial coinciden íntegramente.",
    url:"https://ubicatumodulo.ine.mx",
    modelsCount:0, categoryName:"Federal — 0 modelos en Catálogo Único ATDT",
    models:["Credencial para votar, cambio de domicilio y reposición"]
  },
  {
    id:"N21", nodo:"Nodo 21", name:"Registro Público de la Propiedad y de Comercio (RPPC)",
    short:"Registro Público (RPPC)", scope:"Estatal", status:"Corregido",
    address:"Av. Juárez No. 79-A, entre San Luis y Zacatecas, Zona Centro, C.P. 63000, Tepic",
    lat:null, lng:null, hasPin:false,
    phone:"311 212 1524 / 311 212 1525",
    hours:"Lun–Vie 9:00–15:00 (ficha 2395, tramites.nayarit.gob.mx, 8 nov 2026)",
    fixNote:"CORREGIDO (10 nov 2026): Sede Av. Juárez 79-A y teléfonos 311 212 1524/25 confirmados en hacienda-nayarit.gob.mx (oficinas distritales). Horario Lun–Vie 9:00–15:00 según ficha 2395 de tramites.nayarit.gob.mx (8 nov 2026); la verificación del 10 nov 2026 no lo reconfirmó en vivo — la única ficha de Business localizada era la de Compostela, otra oficina. Coordenadas No publicado (sin pin de Business localizado).",
    url:"https://tramites.nayarit.gob.mx",
    modelsCount:6, categoryName:"Registro Público de la Propiedad (6)",
    models:[
      "Aviso Preventivo Registral",
      "Certificación de los Asientos Registrales",
      "Solicitud de Anotación Registral",
      "Solicitud de Búsqueda ante el Registro Público de la Propiedad",
      "Solicitud de Copia Registral",
      "Solicitud de Inscripción Registral"
    ]
  },
  {
    id:"N22", nodo:"Nodo 22", name:"Secretaría de Desarrollo Sustentable (SDS Nayarit)",
    short:"Desarrollo Sustentable (SDS)", scope:"Estatal", status:"Corregido",
    address:"Av. de los Insurgentes esq. Av. Rey Nayar S/N, Col. Burócrata Federal, C.P. 63156, Tepic",
    lat:21.4854, lng:-104.877245, hasPin:true,
    phone:"(311) 211 9200 / Área Ambiental: 311 210 3570",
    hours:"Lun–Vie 8:00–16:00 (Oficial tramites.nayarit.gob.mx)",
    fixNote:"CORREGIDO GRAVE: En Google Business aún se llama 'Secretaria de Planeacion Nayarit' y dice abierto Lun–Dom hasta las 19:00 (domingos incluido, falso). El horario oficial es Lun–Vie 8:00–16:00.",
    url:"https://sds.nayarit.gob.mx/",
    modelsCount:30, categoryName:"Medio Ambiente y Ecología estatal (30 — la mayor del Catálogo)",
    models:[
      "Actualización del Registro de Persona Auditora en Materia Ambiental",
      "Autorización de Aprovechamiento de Recursos Naturales No Reservados a la Federación",
      "Autorización de Gestión Integral de Residuos de Manejo Especial",
      "Autorización de Modificación del Plan de Manejo Integral de Residuos de Manejo Especial",
      "Autorización del Plan de Manejo Integral de Residuos de Manejo Especial",
      "Autorización para Actividades en Zonas de Conservación Natural Estatales",
      "Autorización para Centro de Composta",
      "Autorización para Realizar Estudios o Investigación en Sitios de Conservación Estatal",
      "Certificación de Área Voluntaria para la Conservación",
      "Dictamen de Congruencia de Ordenamiento Ecológico",
      "+ 20 modelos adicionales de Impacto Ambiental y Vida Silvestre en Catálogo Único"
    ]
  },
  {
    id:"N23A", nodo:"Nodo 23a", name:"Secretaría de Educación del Estado de Nayarit (SE)",
    short:"Secretaría de Educación (SE)", scope:"Estatal", status:"Corregido",
    address:"Av. del Parque esq. España S/N, Fracc. Ciudad del Valle, C.P. 63157, Tepic",
    lat:21.485589, lng:-104.882003, hasPin:true,
    phone:"(311) 180 6782 (Oficial SE) / Organigrama: 311 213 5010",
    hours:"Lun–Vie 8:00–16:00 (Referencia Business; comparte complejo con SEPEN)",
    fixNote:"CORREGIDO: La ficha de Google Business muestra el teléfono de SEPEN (211 9100) en lugar del de la Secretaría (180 6782).",
    url:"https://educacion.nayarit.gob.mx/",
    modelsCount:19, categoryName:"Gestión educativa estatal (19)",
    models:[
      "Actualización de datos escolares",
      "Autorización del Reconocimiento de Validez Oficial de Estudios (RVOE)",
      "Autorización para el Nombramiento o Cambio de la Persona Titular de la Dirección",
      "Autorización para la Apertura de Plantel Educativo Público",
      "Autorización para la Modificación de Infraestructura Escolar",
      "Aviso de Modificación Administrativa o Académica",
      "Cancelación del Reconocimiento de Validez Oficial de Estudios (RVOE)",
      "Expedición de título profesional o de posgrado",
      "Inscripción a Nivel Educativo",
      "Modificación del Reconocimiento de Validez Oficial de Estudios (RVOE)",
      "+ 9 modelos adicionales de Gestión Educativa (Certificación de Estudios, etc.)"
    ]
  },
  {
    id:"N23B", nodo:"Nodo 23b", name:"SEPEN — Servicios de Educación Pública del Estado de Nayarit",
    short:"SEPEN (Educación Básica)", scope:"Estatal", status:"Corregido",
    address:"Av. del Parque esq. Av. de la Cultura S/N, Fracc. Ciudad del Valle, C.P. 63157, Tepic",
    lat:21.485111, lng:-104.881828, hasPin:true,
    phone:"(311) 211 9100 / Transparencia: (311) 218 6743",
    hours:"Lun–Vie 8:00–14:00 y 17:00–19:00 (Referencia Business)",
    fixNote:"CORREGIDO: Organismo descentralizado que administra planteles transferidos, en el mismo complejo que la SE.",
    url:"http://www.sepen.gob.mx/",
    modelsCount:0, categoryName:"Comparte los 19 modelos de Gestión educativa con el Nodo 23a",
    models:["Administración de planteles de educación básica y servicios al personal educativo"]
  },
  {
    id:"N24", nodo:"Nodo 24", name:"Dirección General de Desarrollo Urbano y Ecología (DGDUE)",
    short:"DGDUE — Desarrollo Urbano y Ecología", scope:"Municipal", status:"Por confirmar",
    address:"Xalisco 211, Tepic (pin activo de Business, sin respaldo oficial) — única candidata con pin; sede de Insurgentes cerrada permanentemente; Prol. P. Sánchez esq. Colombia sin respaldo nuevo",
    lat:21.468302, lng:-104.869447, hasPin:true,
    phone:"311 210 4278 (solo ligado a la ficha cerrada de Insurgentes y a agregador — número para verificar, no confirmado)",
    hours:"Lun–Vie 9:00–17:00 (Referencia Business, sin respaldo en tepic.gob.mx)",
    fixNote:"POR CONFIRMAR: Sede de Insurgentes cerrada permanentemente y su página oficial (tepic.gob.mx/?page_id=2345) ya no existe. Xalisco 211 es la única candidata con pin activo (21.468302, -104.869447). ¿La DGDUE sigue existiendo o sus funciones pasaron a la DGOTI (Práxedis Guerrero 210)? Pregunta sin confirmar — solo la llamada al 311 210 4278 o el campo lo resuelven. Cubre Ecología (12) y Anuncios (3).",
    url:"https://tepic.gob.mx",
    modelsCount:15, categoryName:"Ecología municipal (12) + Anuncios (3)",
    models:[
      "Aviso de Adecuación en el Manejo de Residuos Especiales",
      "Autorización de Apertura de Establecimiento Comercial (Ambiental)",
      "Autorización de Funcionamiento para el Manejo de Residuos",
      "Autorización de la Evaluación de Impacto Ambiental Municipal",
      "Autorización del Plan de Manejo de Residuos Sólidos Urbanos",
      "Constancia de Notificación de Cumplimiento",
      "Dictamen de Conveniencia de la Solicitud de Evaluación de Impacto Ambiental",
      "Licencia de Funcionamiento Ambiental",
      "Permiso Provisional de Regulación Ecológica",
      "Registro de Empresas de Recolección de Residuos de Manejo Especial",
      "Solicitud de Permiso a Particulares para la Recolección de Residuos Sólidos Urbanos",
      "Solicitud de Permiso para la Disposición Final de Residuos de Manejo Especial",
      "Aviso de Anuncios Publicitarios (ficha verificada: 5 días hábiles, 4 requisitos)",
      "Solicitud de Licencia de Anuncio Publicitario",
      "Solicitud de Permiso de Publicidad para Vehículos"
    ]
  },
  {
    id:"N25A", nodo:"Nodo 25a", name:"Dirección General de Protección Ciudadana y Bomberos del Estado",
    short:"Protección Civil Estatal", scope:"Estatal", status:"Corregido",
    address:"Av. Insurgentes S/N, Col. Ciudad del Valle / Burócrata Federal, C.P. 63157, Tepic",
    lat:21.486448, lng:-104.877433, hasPin:true,
    phone:"311 133 0369, 311 133 0381 y 311 213 1607 (Emergencias 911)",
    hours:"Recepción de documentos: Lun–Vie 9:00–15:00 y 18:00–20:00 · Emergencias: 24 h",
    fixNote:"CORREGIDO: En Google Business dice solo 'Abierto 24 horas' (que aplica a emergencias, no a ventanilla de trámites). Aquí se separa el horario de recepción de documentos.",
    url:"https://tramites.nayarit.gob.mx",
    modelsCount:9, categoryName:"Protección Civil estatal (9)",
    models:[
      "Aprobación de Programa Especial de Protección Civil",
      "Aprobación de Programa Interno de Protección Civil",
      "Dictamen de Evaluación de Riesgos y Daños",
      "Dictamen de Prevención de Riesgos",
      "Evaluación de Plan de Emergencia",
      "Evaluación del Estudio de Vulnerabilidad y Riesgos",
      "Inscripción en el Padrón de Personas Prestadoras de Servicios en Materia de Protección Civil",
      "Inscripción en el Padrón de Personas Voluntarias en Materia de Protección Civil",
      "Solicitud de Análisis de Riesgos"
    ]
  },
  {
    id:"N25B", nodo:"Nodo 25b", name:"Dirección de Protección Civil y Bomberos de Tepic (Municipal)",
    short:"Protección Civil Municipal", scope:"Municipal", status:"Corregido",
    address:"Av. Guadalupe Victoria No. 103 esq. San Luis, Col. Centro, C.P. 63000, Tepic",
    lat:21.513677, lng:-104.888171, hasPin:true,
    phone:"311 217 1017 (Emergencias 911)",
    hours:"Oficina: Lun–Vie 8:00–18:00 · Emergencias: 24 horas los 365 días",
    fixNote:"CORREGIDO: Se descartó un segundo pin duplicado/erróneo en Google Maps ubicado a 1.5 km del edificio real.",
    url:"https://tepic.gob.mx",
    modelsCount:10, categoryName:"Protección Civil municipal (10)",
    models:[
      "Aviso de Realización de Eventos Masivos",
      "Constancia de Conformidad y Cumplimiento",
      "Constancia de Protección Civil",
      "Evaluación de Riesgos en Materia de Protección Civil",
      "Programa Especial de Protección Civil",
      "Programa Interno de Protección Civil",
      "Solicitud de Dictamen de Riesgo",
      "Solicitud de Inspección en Materia de Protección Civil",
      "Solicitud de Opinión Técnica",
      "Visto Bueno en Materia de Protección Civil"
    ]
  },
  {
    id:"N26", nodo:"Nodo 26", name:"Dirección de Desarrollo Económico y Turismo Municipal (DIDECO)",
    short:"DIDECO (Licencias Municipales)", scope:"Municipal", status:"Corregido",
    address:"Amado Nervo Pte. 104, Tepic (mismo bloque del Palacio que Amado Nervo 18 y Peatonal Mérida)",
    lat:21.512912, lng:-104.893245, hasPin:true,
    phone:"311 216 5523 (conmutador compartido con la Secretaría del Ayuntamiento — pendiente confirmar por llamada)",
    hours:"Lun–Vie 9:00–15:00 (Ventanilla Única 2021, solo referencia — sin confirmación vigente)",
    fixNote:"CORREGIDO (tanda 4): Sede adoptada Amado Nervo Pte. 104; las tres direcciones en conflicto están en el mismo bloque del Palacio. Teléfono con reserva: mismo número publicado para la Secretaría del Ayuntamiento. No confundir con la Secretaría de Desarrollo Económico Estatal (Nodo 31, en Col. El Rodeo). Cubre 20 modelos de Desarrollo Económico + 1 Inversión + 2 Espectáculos.",
    url:"https://tepic.gob.mx",
    modelsCount:23, categoryName:"Desarrollo Económico municipal (20) + Inversión (1) + Espectáculos (2)",
    models:[
      "Licencia de Funcionamiento",
      "Aviso de Funcionamiento",
      "Aviso de Renovación de Funcionamiento",
      "Aviso de Cierre de Establecimiento Mercantil",
      "Autorización de Modificación o Ampliación de Giros de Licencia de Funcionamiento",
      "Licencia para Venta y Almacenamiento de Bebidas Alcohólicas",
      "Renovación de Licencia para Venta y Almacenamiento de Bebidas Alcohólicas",
      "Permiso para Puestos Fijos, Semifijos y Ambulantes en Vía Pública",
      "Solicitud de Renovación de Permiso para Puestos Fijos, Semifijos y Ambulantes",
      "Permiso para Realizar Actividades de Comercio por Temporada",
      "Autorización de Espacio en Tianguis Administrado por el Municipio",
      "Autorización de Local en Mercado Administrado por el Municipio",
      "Autorización de Tianguis en Vía Pública",
      "Actualización de Datos en el Padrón Municipal de Mercado Concesionado",
      "Registro al Padrón Municipal de Mercado Concesionado",
      "Reposición de Cédula de Registro en el Padrón Municipal de Mercados",
      "Solicitud de Reapertura Comercial en Mercados y Centrales de Abasto",
      "Aviso de Conclusión de Actividades en Tianguis o Mercado",
      "Aviso de No Ocupación Temporal de Espacios Cerrados y Locales en Tianguis",
      "Aviso de Uso Temporal de Local por Tercero en Mercados Concesionados",
      "Autorización Municipal de Proyecto de Inversión",
      "Permiso para Realizar Eventos Masivos",
      "Solicitud de Permiso para Fiesta y Baile en Vía Pública"
    ]
  },
  {
    id:"N27", nodo:"Nodo 27", name:"Servicios de Salud de Nayarit (SSN) / Secretaría de Salud Estatal",
    short:"Servicios de Salud (SSN)", scope:"Estatal", status:"Corregido",
    address:"Dr. Gustavo Baz No. 33 Sur, Fracc. Fray Junípero Serra, C.P. 63169, Tepic",
    lat:21.501111, lng:-104.898577, hasPin:true,
    phone:"311 213 2176 ext. 1301 y 1302 · Citas CIS: 311 129 4512",
    hours:"Lun–Vie 9:00–14:30 (Oficial en fichas tramites.nayarit.gob.mx)",
    fixNote:"CORREGIDO GRAVE: Google Business publica otro teléfono (311 211 9500) y dice que abren a las 8:00. El horario oficial de atención es de 9:00 a 14:30 con cita en el CIS.",
    url:"http://ssn.gob.mx",
    modelsCount:23, categoryName:"Salud (10) + Sanitario (13)",
    models:[
      "Solicitud de Afiliación al Servicio de Salud",
      "Actualización de Afiliación al Servicio de Salud",
      "Actualización de Afiliación en el Servicio de Salud para Trabajadores de la Entidad",
      "Alta de Personas Beneficiarias en el Servicio de Salud para Trabajadores",
      "Certificado Médico de Condición de Salud",
      "Alta de la Clave Única de Establecimientos de Salud (CLUES)",
      "Modificación de la Clave Única de Establecimientos de Salud (CLUES)",
      "Aviso de Cierre de Establecimiento de Salud (CLUES)",
      "Autorización para el uso de Recetarios Especiales",
      "Aviso de Pérdida o Robo de Recetarios Especiales",
      "Constancia de Cumplimiento de Condiciones Sanitarias de un Establecimiento",
      "Licencia Sanitaria para Centros de Atención y Cuidado Infantil",
      "Licencia Sanitaria para Establecimientos de Hospedaje",
      "Permiso Sanitario de Construcción",
      "Tarjeta de Control Sanitario (tatuadores, micropigmentadores y perforadores)",
      "Aviso de funcionamiento y responsable sanitario (DIGIPRIS/COFEPRIS)",
      "Aviso Sanitario de Alta de Vehículo para Traslado de Cadáveres",
      "Aviso Sanitario para Funcionamiento de Crematorio",
      "Aviso Sanitario para Funcionamiento de Funeraria",
      "Aviso Sanitario para Funcionamiento de Sala de Embalsamamiento",
      "+ 3 modelos sanitarios adicionales en Catálogo Único"
    ]
  },
  {
    id:"N28", nodo:"Nodo 28", name:"Secretaría de Desarrollo Rural del Estado de Nayarit (SEDER)",
    short:"Desarrollo Rural (SEDER)", scope:"Estatal", status:"Corregido",
    address:"Av. Jacarandas No. 371 Sur, Col. El Tecolote, C.P. 63135, Tepic",
    lat:null, lng:null, hasPin:false,
    phone:"(311) 216 2310 / Directos: 311 216 2263 y 216 2274 / Pesca: 311 258 0718",
    hours:"Lun–Vie 8:00–16:00 (Oficial Periódico Oficial y fichas; recepción 8:00–15:00)",
    fixNote:"CORREGIDO: Sin ficha ni pin en Google Business. Dirección y horarios rescatados del Periódico Oficial (10 jun 2026) y tramites.nayarit.gob.mx.",
    url:"https://seder.nayarit.gob.mx",
    modelsCount:8, categoryName:"Agricultura y Ganadería (8)",
    models:[
      "Registro de Mecanismo de Identificación de Ganado",
      "Cambio de Titularidad del Registro del Mecanismo de Identificación de Ganado",
      "Aviso de Cancelación de Mecanismo de Identificación de Ganado",
      "Solicitud de Constancia de Censo Ganadero",
      "Registro de Actividades Agropecuarias",
      "Registro de Comercializadoras de Productos y Subproductos Agropecuarios",
      "Permiso de Acuicultura",
      "Permiso de Pesca en Cuerpos de Agua Dulce"
    ]
  },
  {
    id:"N29", nodo:"Nodo 29", name:"Instituto Promotor de la Vivienda de Nayarit (IPROVINAY)",
    short:"IPROVINAY (Vivienda Estatal)", scope:"Estatal", status:"Corregido",
    address:"Calle Emiliano Zapata No. 146 Oriente, Col. Centro, C.P. 63000, Tepic",
    lat:null, lng:null, hasPin:false,
    phone:"311 212 6074 (Transparencia en Zapata 149 Ote.: 311 212 0073)",
    hours:"Lun–Vie 8:00–16:00 (Oficial en 9 fichas de tramites.nayarit.gob.mx)",
    fixNote:"CORREGIDO: Sin pin en Google Business; se descarta el horario viejo de 2008 (9:00–14:00) y se confirma 8:00–16:00.",
    url:"https://iprovinay.gob.mx",
    modelsCount:7, categoryName:"Vivienda y Propiedad (6) + Vivienda Social estatal (1)",
    models:[
      "Solicitud de Crédito de Vivienda",
      "Solicitud de Información sobre Estado de Cuenta",
      "Solicitud de Carta de Liberación de Crédito de Vivienda",
      "Solicitud de Emisión de Título de Propiedad",
      "Solicitud de Regularización de Título de Propiedad",
      "Aviso de Derecho de Preferencia",
      "Autorización Estatal para Proyectos de Vivienda Social"
    ]
  },
  {
    id:"N30", nodo:"Nodo 30", name:"Instituto Nayarita de Cultura Física y Deporte (INCUFID)",
    short:"INCUFID (Deporte Estatal)", scope:"Estatal", status:"Corregido",
    address:"Calle Emilio Carranza, Col. Aviación / Av. Rey Nayar 162, Antiguo Aeropuerto, C.P. 63190, Tepic",
    lat:21.479345, lng:-104.882568, hasPin:true,
    phone:"311 213 5860 y 311 210 0057 (Web oficial reporta también 311 214 5426)",
    hours:"Lun–Vie 9:00–19:00 (Oficial ficha 2318 tramites.nayarit.gob.mx)",
    fixNote:"CORREGIDO: Conflicto entre dos fuentes oficiales en dirección y teléfono dentro del mismo complejo (Macrogimnasio / Antiguo Aeropuerto).",
    url:"https://incufid.nayarit.gob.mx",
    modelsCount:6, categoryName:"Deporte y Recreación estatal (6)",
    models:[
      "Autorización para el Uso de Instalaciones Deportivas Públicas",
      "Inscripción a Institución Deportiva",
      "Inscripción al Registro de Asociaciones Deportivas",
      "Inscripción al Registro de Instalaciones Deportivas",
      "Inscripción al Registro de Personas Deportistas y Entrenadoras en la Entidad",
      "Solicitud de Aval Técnico para la Realización de Evento Deportivo"
    ]
  },
  {
    id:"N31", nodo:"Nodo 31", name:"Secretaría de Desarrollo Económico del Estado de Nayarit (SEDECO)",
    short:"Desarrollo Económico Estatal", scope:"Estatal", status:"Corregido",
    address:"Av. de los Insurgentes Pte. No. 854, Col. El Rodeo, C.P. 63060, Tepic",
    lat:21.517087, lng:-104.913675, hasPin:true,
    phone:"311 258 0929",
    hours:"Lun–Vie 8:00–15:00",
    fixNote:"CORREGIDO: La ficha de Google Business enlaza erróneamente a gob.mx/se (Secretaría de Economía Federal). El portal estatal real es economia.nayarit.gob.mx.",
    url:"https://economia.nayarit.gob.mx",
    modelsCount:6, categoryName:"Desarrollo Económico estatal (5) + Autorización Inmediata de Inversiones (1)",
    models:[
      "Certificación para Uso de Distintivo de Marca de la Entidad Federativa",
      "Inscripción al Registro Estatal de Empresas",
      "Inscripción al Registro Estatal de Organizaciones Artesanales",
      "Inscripción al Registro Estatal de Personas Artesanas",
      "Registro Estatal de Personas Productoras",
      "Autorización Estatal de Proyecto de Inversión"
    ]
  },
  {
    id:"N32", nodo:"Nodo 32", name:"Secretaría del Trabajo y Justicia Laboral del Estado de Nayarit",
    short:"Secretaría del Trabajo (STJL)", scope:"Estatal", status:"Corregido",
    address:"Calzada del Panteón No. 123, Col. Centro, C.P. 63000, Tepic",
    lat:21.502461, lng:-104.886241, hasPin:true,
    phone:"311 211 8400 / 311 689 0065 ext. 1002",
    hours:"Lun–Vie 8:00–16:00 (Oficial)",
    fixNote:"CORREGIDO: No confundir con la STPS Federal (Allende 110 Ote.) ni con la sede antigua cerrada en Zacatecas Sur 116.",
    url:"https://trabajoyjusticia.nayarit.gob.mx",
    modelsCount:6, categoryName:"Trabajo y Previsión Social (6 — con reserva sobre fondo de pensiones)",
    models:[
      "Solicitud de Pensión",
      "Solicitud de Préstamo para Personas Trabajadoras",
      "Solicitud de Ayuda Económica para Gastos Funerarios",
      "Solicitud de Reembolso por Gastos Médicos",
      "Solicitud de Calificación de Riesgo de Trabajo",
      "Solicitud de Devoluciones de Pago por Descuentos Improcedentes"
    ]
  },
  {
    id:"N33", nodo:"Nodo 33", name:"Consejo Estatal para la Cultura y las Artes de Nayarit (CECAN)",
    short:"CECAN (Cultura Estatal)", scope:"Estatal", status:"Corregido",
    address:"Av. México No. 115 Norte esq. Zapata, Col. Centro, C.P. 63000, Tepic",
    lat:null, lng:null, hasPin:false,
    phone:"311 217 9328",
    hours:"No publicado en fuente oficial (Referencia agregador: Lun–Vie 9:00–15:00)",
    fixNote:"CORREGIDO: Se descarta la dirección antigua de Allende 42 Ote. Sin pin en Google Business.",
    url:"https://cecan.nayarit.gob.mx",
    modelsCount:5, categoryName:"Cultura estatal (5)",
    models:[
      "Aviso de Filmación",
      "Inscripción al Registro de Espacios Culturales Independientes",
      "Inscripción al Registro de Personas Artistas",
      "Inscripción al Registro de Productoras Audiovisuales y Creadoras Artísticas",
      "Solicitud de Declaratoria de Patrimonio Cultural"
    ]
  },
  {
    id:"N34", nodo:"Nodo 34", name:"Secretaría para la Honestidad y Buena Gobernanza (Contraloría)",
    short:"Honestidad y Buena Gobernanza", scope:"Estatal", status:"Corregido",
    address:"Calle Zacatecas No. 30 Sur, Col. Centro, C.P. 63000, Tepic",
    lat:null, lng:null, hasPin:false,
    phone:"(311) 215 2176 (Sitio oficial) / 311 215 2174 (Ficha 2289)",
    hours:"Lun–Vie 8:00–16:00 (Oficial ficha 2289)",
    fixNote:"CORREGIDO: Conflicto de un dígito entre el portal oficial (215 2176) y la ficha de trámites (215 2174). Prevalece 215 2176.",
    url:"https://contraloria.nayarit.gob.mx",
    modelsCount:4, categoryName:"Función Pública estatal (4)",
    models:[
      "Solicitud de Constancia de No Sanción o Inhabilitación (presencial con cita)",
      "Solicitud de Constancia de Compatibilidad de Empleo",
      "Solicitud de Inscripción al Padrón de Despachos de Personas Auditoras externas",
      "Aviso de Actualización de Datos en el Padrón de Despachos de Personas Auditoras externas"
    ]
  },
  {
    id:"N35", nodo:"Nodo 35", name:"Comisión Estatal de Agua Potable y Alcantarillado (CEAPA)",
    short:"CEAPA (Agua Estatal)", scope:"Estatal", status:"Corregido",
    address:"Av. Insurgentes No. 1060 Oriente, Col. Centro / Menchaca, C.P. 63000, Tepic",
    lat:21.496106, lng:-104.884738, hasPin:true,
    phone:"311 213 5218 y 311 213 5532",
    hours:"Lun–Vie 9:00–19:00 (Solo en Business; sin horario en portal oficial)",
    fixNote:"CORREGIDO IMPORTANTE: CEAPA NO cobra recibos de agua domésticos en Tepic (eso corresponde a SIAPA Tepic, Nodo 3). CEAPA atiende factibilidad estatal y pipas.",
    url:"https://cea.nayarit.gob.mx",
    modelsCount:3, categoryName:"Agua estatal (3)",
    models:[
      "Factibilidad de Servicios Hidrosanitarios para Nuevos Desarrollos con Red Pública de Agua",
      "Permiso para el Suministro y Traslado de Agua en Pipas para la Población",
      "Solicitud de Servicios Hidrosanitarios para Vivienda / Proyectos de Alto Consumo"
    ]
  },
  {
    id:"N36", nodo:"Nodo 36", name:"Coordinación Estatal de Tecnologías de la Información (CTI)",
    short:"CTI Gobierno Digital", scope:"Estatal", status:"Por confirmar",
    address:"Calle Amado Nervo No. 11 Altos (entre Av. México y Zacatecas), Col. Centro, C.P. 63000, Tepic",
    lat:null, lng:null, hasPin:false,
    phone:"No publicado (candidatos sin confirmar: 311 212 4319 depto. / 311 212 4389 agregador)",
    hours:"No publicado",
    fixNote:"POR CONFIRMAR: Nombre oficial (sitio propio gobiernodigital.nayarit.gob.mx, 10 nov 2026): Coordinación Estatal de Tecnologías de la Información. Dirección Amado Nervo 11 Altos confirmada en directorio de Hacienda; sin teléfono ni horario publicados.",
    url:"https://gobiernodigital.nayarit.gob.mx",
    modelsCount:2, categoryName:"Conectividad estatal (2)",
    models:[
      "Permiso para el uso del derecho de vía en carreteras y caminos estatales para conectividad",
      "Permiso para uso de infraestructura estatal para conectividad"
    ]
  },
  {
    id:"N37", nodo:"Nodo 37", name:"Dirección General de Seguridad Pública y Vialidad de Tepic (DGSPV)",
    short:"Seguridad Pública y Vialidad Mun.", scope:"Municipal", status:"Corregido",
    address:"Blvd. Topacio No. 1037 (o 1055), Fracc. Olimpo / La Cantera, C.P. 63176, Tepic",
    lat:21.490129, lng:-104.833495, hasPin:true,
    phone:"311 378 9073 (Emergencias 911)",
    hours:"Lun–Vie 7:00–19:00 (Ventanilla multas desde 8:00), Sáb 8:00–13:00",
    fixNote:"CORREGIDO GRAVE: En directorios web sigue circulando la dirección antigua del Centro (Av. Guadalupe Victoria Ote. 109). La sede real vigente está en Blvd. Topacio, La Cantera.",
    url:"https://tepic.gob.mx",
    modelsCount:8, categoryName:"Seguridad Pública municipal (4) + Vialidad y Movilidad (4)",
    models:[
      "Autorización de Sistemas de Videovigilancia",
      "Constancia de Vecino y Moralidad",
      "Solicitud de Rondines",
      "Solicitud de Videovigilancia",
      "Autorización de Cierre de Vialidad",
      "Permiso de Circulación para Transporte Público",
      "Permiso de Estacionamiento",
      "Solicitud de Señalización Vial"
    ]
  },
  {
    id:"N38", nodo:"Nodo 38", name:"Dirección General de Servicios Públicos Municipales (DGSPM)",
    short:"Servicios Públicos Municipales", scope:"Municipal", status:"Corregido",
    address:"Av. Rey Nayar No. 26 (Zona Sur / Burócrata Federal), Tepic",
    lat:21.470011, lng:-104.880695, hasPin:true,
    phone:"311 214 0230",
    hours:"Lun–Vie 9:00–15:00 (Referencia Business)",
    fixNote:"CORREGIDO: El Catálogo agrupa aquí 7 modelos, pero 3 de ellos (matrimonios y legalización de firma) corresponden en realidad a Secretaría del Ayuntamiento / Registro Civil (Nodos 1 y 5).",
    url:"https://tepic.gob.mx",
    modelsCount:7, categoryName:"Servicios Públicos municipales (7)",
    models:[
      "Habilitación de Servicio de Panteones",
      "Solicitud de Trámite de Panteones",
      "Permiso para la Infraestructura de Telecomunicaciones",
      "Registro de Bienes Patrimoniales",
      "Legalización de Firma del Ayuntamiento (Atiende Secretaría del Ayuntamiento)",
      "Permiso para la Celebración de Matrimonios (Atiende Registro Civil)",
      "Solicitud de Captura del Registro del Acta de Matrimonio (Atiende Registro Civil)"
    ]
  },
  {
    id:"N39A", nodo:"Nodo 39a", name:"Instituto Municipal de Cultura Física y Deporte de Tepic (IMCUFIDE)",
    short:"IMCUFIDE (Deporte Municipal)", scope:"Municipal", status:"Corregido",
    address:"Unidad Deportiva Morelos, Calle Corregidora s/n, Col. Morelos, Tepic",
    lat:null, lng:null, hasPin:false,
    phone:"311 378 9756",
    hours:"Inscripciones: 9:00–20:00 (Horario general de oficina no publicado)",
    fixNote:"CORREGIDO: Se descarta la sede antigua de 2015 en Parque Alameda. Comparte los 6 modelos de Deporte y Cultura con el IMAC (Nodo 39b).",
    url:"https://tepic.gob.mx",
    modelsCount:6, categoryName:"Deporte, Cultura y Recreación municipal (6, compartidos con IMAC)",
    models:[
      "Aviso de Actividades y/o Uso de Elementos Audiovisuales en Espacios Públicos",
      "Inscripción a Escuelas Deportivas",
      "Inscripción al Registro Municipal del Deporte",
      "Licencia para Personas Oficiales de Eventos",
      "Permiso para Competencias Deportivas en Espacios Públicos",
      "Renovación de Licencia para Personas Oficiales de Eventos"
    ]
  },
  {
    id:"N39B", nodo:"Nodo 39b", name:"Instituto Municipal de Arte y Cultura de Tepic (IMAC)",
    short:"IMAC (Cultura Municipal)", scope:"Municipal", status:"Corregido",
    address:"Sede vigente 2026: Ciudad de las Artes Indígenas, 2º piso, Zacatecas y Gpe. Victoria, Centro (Pin de Business apunta a sede vieja en Los Sauces)",
    lat:21.469427, lng:-104.877216, hasPin:true,
    phone:"311 215 5536",
    hours:"No publicado",
    fixNote:"ALERTA DE PIN EN MAPA: El pin de Google Business (Paseo de las Palmas 166) lleva a la sede vieja de 2015. Las convocatorias oficiales 2026 reciben trámites en Ciudad de las Artes Indígenas, 2º piso (Centro).",
    url:"https://tepic.gob.mx",
    modelsCount:0, categoryName:"Comparte los 6 modelos de Deporte, Cultura y Recreación con IMCUFIDE (39a)",
    models:["Convocatorias culturales, talleres y permisos de actividades artísticas"]
  },
  {
    id:"N40", nodo:"Nodo 40", name:"Instituto Municipal de Vivienda de Tepic (IMUVIT)",
    short:"IMUVIT (Vivienda Municipal)", scope:"Municipal", status:"Por confirmar",
    address:"No publicado (Dependencia madre: Dirección General de Bienestar Social, Calle Revolución Social 303)",
    lat:21.495359, lng:-104.889447, hasPin:true,
    phone:"No publicado",
    hours:"No publicado (Bienestar Social: Lun–Vie 9:00–19:00)",
    fixNote:"POR CONFIRMAR: Existe en presupuesto 2026 (partida H80106) y reglamento, pero sin domicilio ni teléfono propio publicado (negativo verificado por 2ª vez, 10 nov 2026). El pin y las coordenadas son solo referencia de su dependencia madre, Bienestar Social (Revolución Social 303); no se afirma que el IMUVIT atienda ahí.",
    url:"https://tepic.gob.mx",
    modelsCount:2, categoryName:"Vivienda Social municipal (2)",
    models:[
      "Constancia de Inscripción en el Sistema de Vivienda",
      "Solicitud de Apoyo y Acompañamiento para la Regularización de Escrituras"
    ]
  }
];

const CATS={
 pothole:{label:"Bache",color:"#ff9a52",domain:"infraestructura_vial"},
 water_leak:{label:"Fuga de agua",color:"#50b9ff",domain:"agua"},
 streetlight:{label:"Luminaria",color:"#f7d75b",domain:"alumbrado"},
 garbage:{label:"Basura",color:"#55e995",domain:"limpieza"},
 drainage:{label:"Drenaje",color:"#a878ff",domain:"agua_saneamiento"},
 tree:{label:"Árbol / poda",color:"#79e1a0",domain:"medio_ambiente"},
 road_risk:{label:"Riesgo vial",color:"#ff6f73",domain:"riesgo"},
 mobility:{label:"Movilidad",color:"#e27eea",domain:"movilidad"},
 semaforo:{label:"Semáforo",color:"#ff8a5c",domain:"movilidad"},
 auto_abandonado:{label:"Auto abandonado",color:"#c9a0ff",domain:"riesgo"},
 escombro:{label:"Escombro en vía pública",color:"#b8b0a0",domain:"limpieza"},
 enjambre:{label:"Enjambre de abejas",color:"#ffd23f",domain:"riesgo"},
 pozo:{label:"Pozo abierto",color:"#7fd4ff",domain:"agua_saneamiento"},
 socavon:{label:"Socavón",color:"#ff6f73",domain:"riesgo"},
 invasion:{label:"Invasión en vía pública",color:"#ff9db1",domain:"riesgo"},
 falta_agua:{label:"Falta de agua",color:"#50b9ff",domain:"agua"},
 banqueta:{label:"Banqueta dañada",color:"#ff9a52",domain:"infraestructura_vial"},
 construccion_ilicita:{label:"Construcción sin licencia",color:"#e27eea",domain:"riesgo"},
 tala:{label:"Tala ilegal de árbol",color:"#79e1a0",domain:"medio_ambiente"},
 juegos:{label:"Juegos infantiles dañados",color:"#55e995",domain:"medio_ambiente"},
 ruido:{label:"Ruido excesivo (decibeles)",color:"#a878ff",domain:"riesgo"},
 rejilla:{label:"Rejilla pluvial dañada",color:"#a878ff",domain:"agua_saneamiento"}
};
/* Servicio del backend Tablero (netlify/functions) por categoría local. */
const CAT_SERVICE={pothole:"bache",water_leak:"agua",streetlight:"luminaria",garbage:"basura",drainage:"drenaje",tree:"parques",road_risk:"riesgo_vial",mobility:"riesgo_vial",semaforo:"riesgo_vial",auto_abandonado:"riesgo_vial",escombro:"basura",enjambre:"riesgo_vial",pozo:"drenaje",socavon:"riesgo_vial",invasion:"riesgo_vial",falta_agua:"agua",banqueta:"bache",construccion_ilicita:"riesgo_vial",tala:"parques",juegos:"parques",ruido:"riesgo_vial",rejilla:"drenaje"};
/* Dependencia destino orientativa por categoría (propuesta, no canal oficial). */
const ROUTING={pothole:"Obras Públicas — Vialidad (Ayuntamiento de Tepic)",water_leak:"SIAPA Tepic",streetlight:"Alumbrado Público — DGSPM",garbage:"Limpieza y Recolección — DGSPM",drainage:"Drenaje y Alcantarillado — SIAPA Tepic",tree:"Parques y Jardines — DGSPM",road_risk:"Protección Civil / Obras Públicas",mobility:"Movilidad — Dirección de Tránsito",semaforo:"Movilidad — Semáforos",auto_abandonado:"Tránsito Municipal",escombro:"Limpieza — DGSPM",enjambre:"Protección Civil",pozo:"SIAPA Tepic — Drenaje",socavon:"Obras Públicas",invasion:"Inspección — Ayuntamiento de Tepic",falta_agua:"SIAPA Tepic",banqueta:"Obras Públicas",construccion_ilicita:"Dirección de Desarrollo Urbano",tala:"Parques y Jardines / Medio Ambiente",juegos:"Parques y Jardines",ruido:"Inspección / Seguridad Pública",rejilla:"SIAPA Tepic — Drenaje"};
/* Ciclo de reporte de 6 estados (Sesión 21). Claves viejas se mapean en statusLabel. */
const ORBE_REPORT_STATES={recibido:"Recibido",derivado:"Derivado",en_proceso:"En proceso",atendido:"Atendido — pendiente de calificación",cerrado:"Cerrado",no_atendido:"No atendido / Reabierto"};
const REPORT_STATE_NEXT={recibido:["derivado","en_proceso","atendido"],derivado:["en_proceso","atendido"],en_proceso:["atendido","no_atendido"],atendido:["cerrado","no_atendido"],cerrado:[],no_atendido:["en_proceso","derivado","atendido"]};
const STATES=[
 ["idle","Listo","marIA está lista para recibir una necesidad sin obligarte a conocer dependencias o sistemas."],
 ["listening","Escuchando","La persona expresa su necesidad en voz o texto."],
 ["understanding","Comprendiendo","marIA interpreta tu necesidad y busca cómo ayudarte."],
 ["clarifying","Aclarando","Falta información o una confirmación antes de continuar."],
 ["consent","Consentimiento","La persona decide qué datos puede utilizar el sistema."],
 ["executing","En proceso","La capacidad autorizada prepara o ejecuta el siguiente paso permitido."],
 ["waiting","Esperando institución","El ciclo queda abierto mientras responde un sistema externo."],
 ["resolved","Resuelto","El resultado vuelve al contexto y queda disponible para seguimiento."],
 ["human_handoff","Atención humana","marIA prepara una derivación sin obligarte a continuar con IA."]
];

const KEY_REPORTS="orbe.v05.reports",KEY_CONTEXT="orbe.v05.context",KEY_PROFILE="orbe.v05.profile",KEY_EXPEDIENTE="orbe.v05.expediente";
let reports=load(KEY_REPORTS,[]);
/* Sesión 23 (U-5): sin reportes DEMO en la vista ciudadana. Los reportes
   viejos guardados en este teléfono con folio ORBE-DEMO-* se retiran al
   cargar: nunca fueron reportes reales. */
reports=(reports||[]).filter(r=>r&&r.folio&&String(r.folio).indexOf("ORBE-DEMO-")!==0);
reports.forEach((r,i)=>{if(!r.internalId)r.internalId="orbe-local-"+(i+1)});
saveReportsSafe();
let contextBlocks=load(KEY_CONTEXT,[]);
let map=null,sourceReady=false,activeCat=null,heat=false,depsVisible=true,reportsVisible=true,showResolved=true,selected={lat:null,lng:null},statusFilter="",depScopeFilter="",mapSearchQuery="",state="idle";
let currentMapStyle="sat"; // "light" | "sat" — la apertura es satélite (el oscuro CARTO se quitó: pide API KEY)
let locReady=false,locAddress="",reportMarker=null,profile=load(KEY_PROFILE,{});
let expediente=load(KEY_EXPEDIENTE,{});
let pendingEvidence=null,pendingEvidenceFile=null,closureTargetFolio=null,closureEvidence=null,closureEvidenceFile=null;
/* Sesión 23: códigos de autor SOLO en memoria (nunca en localStorage).
   Se entregan una vez al publicar y se piden en cada acción sensible. */
let authorCodes={};
let codeActionPending=null;
let unansweredQuestions=load("orbe.v05.unanswered",[]);
function recordUnanswered(q){const t=String(q||"").trim();if(!t)return;unansweredQuestions.unshift({q:t,at:new Date().toISOString()});unansweredQuestions=unansweredQuestions.slice(0,50);save("orbe.v05.unanswered",unansweredQuestions)}
let pickOnMap=false;
let catalogLevelFilter="all",catalogSearchQuery="";let catalogTopicFilter="all";
try{const _cl=localStorage.getItem("orbe.v05.catalogLevel");if(_cl){catalogLevelFilter=_cl;document.querySelectorAll("#catalogLevelPills .pill").forEach(x=>x.classList.toggle("active",x.dataset.level===_cl))}}catch(e){}

const EVIDENCE_MAX_BYTES=200000;
function downscalePhoto(file){
 return new Promise(resolve=>{
  if(!file||!file.type||file.type.indexOf("image/")!==0){resolve(null);return}
  const meta={name:file.name,type:file.type,size:file.size,originalSize:file.size,dataUrl:null,stored:"memory-only",note:"Foto guardada en este dispositivo, no en la nube."};
  let reader;
  try{reader=new FileReader()}catch(e){resolve(meta);return}
  reader.onerror=()=>resolve(meta);
  reader.onload=()=>{
   const original=reader.result;
   const useOriginal=()=>{ if(typeof original==="string"&&original.length<=EVIDENCE_MAX_BYTES){meta.dataUrl=original;meta.stored="local";meta.note="Foto guardada solo en este dispositivo, no en la nube."} resolve(meta) };
   setTimeout(()=>{try{useOriginal()}catch(e){}},3000);
   try{
    const img=new Image();
    img.onload=()=>{
     try{
      const maxDim=640,scale=Math.min(1,maxDim/Math.max(img.naturalWidth||img.width||1,img.naturalHeight||img.height||1));
      const w=Math.max(1,Math.round((img.naturalWidth||img.width)*scale)),h=Math.max(1,Math.round((img.naturalHeight||img.height)*scale));
      const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
      const ctx=canvas.getContext("2d");if(!ctx)throw new Error("sin canvas");
      ctx.drawImage(img,0,0,w,h);
      const url=canvas.toDataURL("image/jpeg",0.72);
      if(url&&url.length<=EVIDENCE_MAX_BYTES){meta.dataUrl=url;meta.stored="local";meta.note="Foto guardada solo en este dispositivo, no en la nube."}
      resolve(meta);
     }catch(e){useOriginal()}
    };
    img.onerror=()=>useOriginal();
    img.src=original;
   }catch(e){useOriginal()}
  };
  try{reader.readAsDataURL(file)}catch(e){resolve(meta)}
 });
}
function renderPhotoPreview(hostEl,ev,file){
 if(!hostEl)return;hostEl.textContent="";hostEl.classList.remove("show");
 if(!ev&&!file)return;
 const show=(src,label)=>{
  const img=document.createElement("img");img.src=src;img.alt=label;hostEl.appendChild(img);
  const n=document.createElement("p");n.className="evidence-note";n.textContent=(ev&&ev.note)||"Foto guardada en este dispositivo, no en la nube.";hostEl.appendChild(n);
  hostEl.classList.add("show");
 };
 if(ev&&ev.dataUrl){show(ev.dataUrl,"Vista previa de la foto de evidencia");return}
 if(file&&window.URL&&URL.createObjectURL){try{show(URL.createObjectURL(file),"Vista previa de la foto de evidencia");return}catch(e){}}
}
function saveReportsSafe(){
 try{save(KEY_REPORTS,reports);return true}
 catch(e){
  reports.forEach(r=>{if(r.evidence&&r.evidence.dataUrl){r.evidence={name:r.evidence.name,type:r.evidence.type,size:r.evidence.size,stored:"memory-only",note:"Foto guardada en este dispositivo."}}});
  try{save(KEY_REPORTS,reports);return false}catch(e2){return false}
 }
}

let handleToken=0,lastFocus=null;
let fallbackCount=0,lastMarIAText="";
function load(k,f){try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch{return f}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function toast(t){const el=$("toast");el.textContent=t;el.classList.add("show");clearTimeout(window.__tt);window.__tt=setTimeout(()=>el.classList.remove("show"),3400)}
function openModal(id){lastFocus=document.activeElement;$(id).classList.add("open");const dlg=$(id).querySelector(".dialog");if(dlg)dlg.setAttribute("tabindex","-1");const closeBtn=$(id).querySelector("[data-close]");if(closeBtn)closeBtn.focus()}
function closeModal(id){$(id).classList.remove("open");if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function trapFocus(e){if(e.key!=="Tab")return;const m=document.querySelector(".modal.open");if(!m)return;const els=[...m.querySelectorAll("button,[href],input,select,textarea,[tabindex]:not([tabindex='-1'])")].filter(x=>!x.disabled&&x.offsetParent!==null);if(!els.length)return;const first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){last.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault()}}
document.addEventListener("keydown",trapFocus);
function setState(id){
 state=id; const s=STATES.find(x=>x[0]===id)||STATES[0];
 $("stateTitle").textContent=s[1];$("stateText").textContent=s[2];
 $("statusPill").textContent=id==="waiting"?"Esperando respuesta":id==="resolved"?"Listo para continuar":id==="human_handoff"?"Atención humana":"Listo para ayudarte";
 renderStateFlow();
}
function renderStateFlow(){
 const host=$("stateFlow");host.textContent="";
 STATES.forEach(s=>{const d=document.createElement("div");d.className="state-chip"+(s[0]===state?" active":"");d.textContent=s[1];host.appendChild(d)})
}
function addContext(capability,intent,result){
 const b={id:(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now()),at:new Date().toISOString(),capability,intent,result};
 contextBlocks.unshift(b);contextBlocks=contextBlocks.slice(0,10);save(KEY_CONTEXT,contextBlocks);renderContext();
}
function renderContext(){
 const host=$("contextFeed");host.textContent="";
 const arr=contextBlocks.slice(0,4);
 if(!arr.length){const d=document.createElement("div");d.className="context-row";d.textContent="Aún no hay actividad. Cuando hagas algo, marIA lo recordará aquí para retomarlo.";host.appendChild(d);return}
 arr.forEach(b=>{const d=document.createElement("div");d.className="context-row";d.textContent=`${b.capability} · ${b.intent} → ${b.result}`;host.appendChild(d)})
}
/* ===== Context.OS — capa de decisión (ADR-0001/0003) =====
   Decide si una acción ciudadana se admite. ORBE orienta, nunca resuelve:
   la decisión nunca ejecuta una acción institucional; solo admite o pide
   lo que falta. Decisiones: ALLOW / DENY / REQUIRE_CLARIFICATION / REQUIRE_CONSENT. */
const ContextOS={
 decide(action,p){
  if(action!=="reporte")return{decision:"ALLOW",reason:"Acción sin reglas de admisión."};
  if(!CATS[p.cat])return{decision:"DENY",reason:"Categoría fuera del catálogo verificado."};
  if(!Number.isFinite(p.lat)||p.lat<-90||p.lat>90||!Number.isFinite(p.lng)||p.lng<-180||p.lng>180)return{decision:"REQUIRE_CLARIFICATION",reason:"Falta una ubicación válida para el reporte."};
  if(!p.quick&&p.desc.length<8)return{decision:"REQUIRE_CLARIFICATION",reason:"Describe el problema con un poco más de detalle."};
  if(!p.quick&&!p.consent)return{decision:"REQUIRE_CONSENT",reason:"Para continuar, autoriza el uso de tu ubicación y de la evidencia."};
  return{decision:"ALLOW",reason:"Admitido: categoría, ubicación, descripción y consentimiento verificados."};
 },
 record(action,dec){addContext("Context.OS",action,dec.decision+" — "+dec.reason)}
};
/* contextDecide — alias con el nombre de la especificación canónica (10 nov 2026).
   ContextOS.decide ya existía en este archivo y ya se usaba en saveReport();
   este alias solo le da el nombre de la especificación. Añadido 24 nov 2026. */
function contextDecide(action,p){return ContextOS.decide(action,p)}
ContextOS.contextDecide=ContextOS.decide;
/* ===== Evidence.OS — sello SHA-256 + cadena de custodia (ADR-0001) =====
   Cada reporte se sella con SHA-256 (Web Crypto API) sobre su contenido
   canónico + el hash del sello anterior. Si alguien borra o cambia un
   reporte, la cadena se rompe y la verificación lo muestra.
   Límite honesto: es sello y cadena en el dispositivo, no firma institucional
   (sin timbre NOM-151 ni e.firma). Local-first, cero APIs de pago. */
const EvidenceOS={
 async sha256Hex(text){
  try{
   if(!(window.crypto&&crypto.subtle))return null;
   const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
   return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
  }catch(e){return null}
 },
 canonical(r){
  const ev=r.evidence?{name:r.evidence.name||"",type:r.evidence.type||"",size:r.evidence.size||0}:null;
  return JSON.stringify({folio:r.folio,category:r.category,description:r.description,lat:r.lat,lng:r.lng,address:r.address||"",priority:r.priority,createdAt:r.createdAt,evidence:ev});
 },
 async lastHash(){
  try{const h=localStorage.getItem("orbe.v05.evidenceChainHead");if(h)return h}catch(e){}
  return "GENESIS";
 },
 async idbPut(seal){
  try{
   if(!window.indexedDB)return false;
   const db=await new Promise((res,rej)=>{const q=indexedDB.open("orbe-evidence",1);q.onupgradeneeded=()=>{q.result.createObjectStore("seals",{keyPath:"id"})};q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});
   await new Promise((res,rej)=>{const tx=db.transaction("seals","readwrite");tx.objectStore("seals").put(seal);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});
   return true;
  }catch(e){return false}
 },
 async idbAll(){
  try{
   if(!window.indexedDB)return null;
   const db=await new Promise((res,rej)=>{const q=indexedDB.open("orbe-evidence",1);q.onupgradeneeded=()=>{q.result.createObjectStore("seals",{keyPath:"id"})};q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});
   return await new Promise((res,rej)=>{const q=db.transaction("seals","readonly").objectStore("seals").getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>rej(q.error)});
  }catch(e){return null}
 },
 async sealReport(r){
  const prev=await this.lastHash();
  const at=new Date().toISOString();
  const hash=await this.sha256Hex(this.canonical(r)+"|"+prev);
  if(!hash)return{algo:"SHA-256",status:"NO_DISPONIBLE",note:"Este navegador no permite el sello criptográfico en este contexto.",at};
  const seal={id:r.folio+"@"+at,folio:r.folio,algo:"SHA-256",hash,prevHash:prev,at,chain:"orbe-evidence-v1"};
  await this.idbPut(seal);
  try{localStorage.setItem("orbe.v05.evidenceChainHead",hash)}catch(e){}
  return seal;
 },
 async verifyChain(){
  const seals=await this.idbAll();
  let list=(seals&&seals.length?seals.slice():reports.filter(r=>r.evidenceSeal&&r.evidenceSeal.hash).map(r=>r.evidenceSeal));
  list.sort((a,b)=>String(a.at||"").localeCompare(String(b.at||"")));
  let prev="GENESIS",checked=0;
  for(let i=0;i<list.length;i++){
   const s=list[i];
   const r=reports.find(x=>x.folio===s.folio);
   if(!r)continue;
   const expect=await this.sha256Hex(this.canonical(r)+"|"+(s.prevHash||"GENESIS"));
   checked++;
   if(expect!==s.hash||s.prevHash!==prev)return{ok:false,checked,brokenAt:i};
   prev=s.hash;
  }
  return{ok:true,checked,brokenAt:-1};
 }
};
window.orbeVerifyChain=function(){return EvidenceOS.verifyChain()};
/* ===== Lente ORBE (CodeLens) — motor determinista de verificación (Fase 0.2, EXPERIMENTAL) =====
/* Integrado en la v0.7. Solo reporta hallazgos con su evidencia; nunca decide ni corrige datos.
   8/8 pruebas con datos reales superadas en Node (codelens-pruebas-2026-11-10.js). */
// Lente ORBE — motor determinista de verificación técnica
// Alias histórico: CodeLens (el nombre "CodeLens" choca con la herramienta de
// Microsoft / VS Code; el nombre visible propuesto es "Lente ORBE").
// Estado: EXPERIMENTAL (Fase 0.2) — programado 2026-11-10, 8 pruebas con datos
// reales superadas en Node. No es IA ni modelo de lenguaje: no opina, no redacta,
// no interpreta, no decide. Solo reporta hallazgos con su evidencia. La decisión
// es humana (ADR-0002: sin firma humana no hay ejecución).
//
// Principios: determinista (misma entrada, misma salida), local y gratuito
// (cero APIs de pago), solo lee y reporta (nunca escribe ni corrige datos).
// Si un dato no existe, el hallazgo es "dato ausente", nunca un valor estimado.
//
// Uso en Node:  const codelens = require('./codelens-motor-2026-11-10.js');
// Uso en navegador: window.OrbeCodeLens (mismo objeto).
// Las fechas se pasan como ISO ("2026-11-10") o Date; "now" es inyectable para
// que las pruebas sean reproducibles.

(function (global) {
  'use strict';

  var VERSION = '0.2.0-experimental';
  var CATALOG_STALE_DAYS = 30;

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------

  function iso(d) {
    if (!d) return null;
    if (d instanceof Date) return d.toISOString().slice(0, 10);
    return String(d).slice(0, 10);
  }

  function toDate(d) {
    if (!d) return null;
    var t = d instanceof Date ? d : new Date(String(d));
    return isNaN(t.getTime()) ? null : t;
  }

  function daysBetween(a, b) {
    var da = toDate(a), db = toDate(b);
    if (!da || !db) return null;
    return Math.floor((db.getTime() - da.getTime()) / 86400000);
  }

  function round2(n) { return Math.round(n * 100) / 100; }

  function finding(rule, severity, entity, found, expected, evidence, suggestedAction, at) {
    return {
      rule: rule,
      severity: severity, // ERROR | WARNING | INFO
      entity: entity,
      found: found,
      expected: expected,
      evidence: evidence,
      suggestedAction: suggestedAction,
      at: at || iso(new Date())
    };
  }

  // ---------------------------------------------------------------------------
  // 1. calculateSovereigntyIndex(input)
  // ---------------------------------------------------------------------------
  // Mide qué tan verificable y propia es la información que ORBE presenta,
  // de 0 a 100. NO mide "qué tan bueno es el gobierno".
  //
  // Señales (pesos por defecto, explícitos y ajustables — no son hechos):
  //   fichasVerificadas 25 | nodosConfirmados 20 | reportesConSello 20 |
  //   catalogoVigente 15 | honestidadDemo 10 | licenciaPublicada 10
  //
  // Una señal sin datos se marca "sin datos": no se pone 0 ni se estima.
  // El puntaje se calcula sobre las señales con datos, con los pesos
  // renormalizados, y se reporta la cobertura (señales con datos / 6).

  var DEFAULT_WEIGHTS = {
    fichasVerificadas: 25,
    nodosConfirmados: 20,
    reportesConSello: 20,
    catalogoVigente: 15,
    honestidadDemo: 10,
    licenciaPublicada: 10
  };

  function signalValue(name, input) {
    // Devuelve { value: 0-100 | null, status: 'ok' | 'sin_datos', evidence }
    var s = input[name];
    if (s === undefined || s === null) {
      return { value: null, status: 'sin_datos', evidence: 'Señal no proporcionada; no se estima.' };
    }
    switch (name) {
      case 'fichasVerificadas': {
        if (s.total === 0 || s.total === undefined) return { value: null, status: 'sin_datos', evidence: 'Sin total de fichas.' };
        return {
          value: round2((s.verificadas / s.total) * 100),
          status: 'ok',
          evidence: (s.verificadas || 0) + ' de ' + s.total + ' fichas con fuente oficial y fecha.' + (s.nota ? ' ' + s.nota : '')
        };
      }
      case 'nodosConfirmados': {
        if (s.total === 0 || s.total === undefined) return { value: null, status: 'sin_datos', evidence: 'Sin total de nodos.' };
        return {
          value: round2((s.confirmados / s.total) * 100),
          status: 'ok',
          evidence: (s.confirmados || 0) + ' de ' + s.total + ' nodos con dirección, teléfono y horario confirmados.' + (s.nota ? ' ' + s.nota : '')
        };
      }
      case 'reportesConSello': {
        if (s.total === 0 || s.total === undefined) return { value: null, status: 'sin_datos', evidence: 'Sin reportes.' };
        return {
          value: round2((s.conSello / s.total) * 100),
          status: 'ok',
          evidence: (s.conSello || 0) + ' de ' + s.total + ' reportes con sello Evidence.OS válido.' + (s.nota ? ' ' + s.nota : '')
        };
      }
      case 'catalogoVigente': {
        if (s.bloqueado) {
          return { value: 0, status: 'ok', evidence: 'Catálogo Único bloqueado (403); la extracción está congelada y no se puede refrescar.' + (s.extraccion ? ' Extracción del ' + iso(s.extraccion) + '.' : '') };
        }
        if (!s.extraccion) return { value: null, status: 'sin_datos', evidence: 'Sin fecha de extracción del catálogo.' };
        var age = daysBetween(s.extraccion, input.now || new Date());
        if (age === null) return { value: null, status: 'sin_datos', evidence: 'Fecha de extracción no válida.' };
        if (age < CATALOG_STALE_DAYS) {
          return { value: 100, status: 'ok', evidence: 'Extracción del ' + iso(s.extraccion) + ' (' + age + ' días, vigente).' };
        }
        return { value: 0, status: 'ok', evidence: 'Extracción del ' + iso(s.extraccion) + ' (' + age + ' días, desactualizada).' };
      }
      case 'honestidadDemo': {
        if (s.todoSimuladoMarcado === true) return { value: 100, status: 'ok', evidence: 'Todo lo simulado está marcado como simulación.' };
        if (s.todoSimuladoMarcado === false) return { value: 0, status: 'ok', evidence: 'Algo se presenta como real sin serlo.' + (s.detalle ? ' ' + s.detalle : '') };
        return { value: null, status: 'sin_datos', evidence: 'Sin verificación de marcado de simulación.' };
      }
      case 'licenciaPublicada': {
        if (s.publicada === true) return { value: 100, status: 'ok', evidence: 'LICENSE (AGPL-3.0) y LICENSE-CONTENT (CC BY 4.0) existen en la fuente canónica.' };
        if (s.publicada === false) return { value: 0, status: 'ok', evidence: 'LICENSE o LICENSE-CONTENT no están en la fuente canónica.' };
        return { value: null, status: 'sin_datos', evidence: 'Sin verificación de la licencia en la fuente canónica.' };
      }
      default:
        return { value: null, status: 'sin_datos', evidence: 'Señal desconocida.' };
    }
  }

  function calculateSovereigntyIndex(input) {
    input = input || {};
    var weights = input.weights || DEFAULT_WEIGHTS;
    var breakdown = [];
    var weightedSum = 0, weightSum = 0, withData = 0;
    var names = ['fichasVerificadas', 'nodosConfirmados', 'reportesConSello', 'catalogoVigente', 'honestidadDemo', 'licenciaPublicada'];
    for (var i = 0; i < names.length; i++) {
      var name = names[i];
      var r = signalValue(name, input);
      var w = weights[name] || 0;
      breakdown.push({ signal: name, value: r.value, weight: w, status: r.status, evidence: r.evidence });
      if (r.status === 'ok') {
        weightedSum += r.value * w;
        weightSum += w;
        withData++;
      }
    }
    var score = weightSum > 0 ? round2(weightedSum / weightSum) : null;
    return {
      score: score,
      coverage: withData + '/' + names.length,
      breakdown: breakdown,
      at: iso(input.now || new Date())
    };
  }

  // ---------------------------------------------------------------------------
  // 2. detectTemporalAnomalies(records, now)
  // ---------------------------------------------------------------------------
  // records: [{ kind: 'reporte'|'ficha'|'catalogo'|'licencia'|'dato',
  //   id, createdAt, resolvedAt, validUntil, extractionDate, updatedAt,
  //   bloqueado }]
  // Reglas:
  //   - resolución anterior a creación: ERROR (dato imposible)
  //   - vigencia vencida: WARNING
  //   - catálogo bloqueado o extracción con más de 30 días: WARNING
  //   - fecha en el futuro: WARNING
  //   - "última actualización" ausente: WARNING (un dato sin fecha no se
  //     puede verificar; se marca, no se asume vigente)

  function detectTemporalAnomalies(records, now) {
    now = toDate(now || new Date());
    var out = [];
    var at = iso(now);
    (records || []).forEach(function (rec) {
      var entity = (rec.kind || 'dato') + ' ' + (rec.id || 'sin id');
      var created = toDate(rec.createdAt);
      var resolved = toDate(rec.resolvedAt);
      var validUntil = toDate(rec.validUntil);
      var extraction = toDate(rec.extractionDate);

      if (created && resolved && resolved.getTime() < created.getTime()) {
        out.push(finding('resolucion_antes_de_creacion', 'ERROR', entity,
          'resuelto el ' + iso(resolved) + ', creado el ' + iso(created),
          'la resolución debe ser posterior a la creación',
          'Fechas del registro: creación ' + iso(created) + ', resolución ' + iso(resolved) + '.',
          'Revisar el registro: una de las dos fechas es errónea.', at));
      }
      if (validUntil && validUntil.getTime() < now.getTime()) {
        out.push(finding('vigencia_vencida', 'WARNING', entity,
          'vigencia hasta el ' + iso(validUntil),
          'vigencia vigente a la fecha de revisión (' + at + ')',
          'La vigencia venció el ' + iso(validUntil) + '.',
          'Confirmar si hubo refrendo o renovación; si no, marcar el trámite como no vigente.', at));
      }
      if (rec.kind === 'catalogo') {
        if (rec.bloqueado) {
          out.push(finding('catalogo_bloqueado', 'WARNING', entity,
            'sitio oficial con 403; extracción del ' + (extraction ? iso(extraction) : 'fecha desconocida'),
            'catálogo accesible y actualizable',
            'catalogounico.gob.mx devuelve 403 (Akamai Access Denied); la extracción está congelada.',
            'No presentar el conteo como actual; fechar la extracción y reintentar el acceso.', at));
        } else if (extraction) {
          var age = daysBetween(extraction, now);
          if (age !== null && age >= CATALOG_STALE_DAYS) {
            out.push(finding('catalogo_desactualizado', 'WARNING', entity,
              'extracción del ' + iso(extraction) + ' (' + age + ' días)',
              'extracción con menos de ' + CATALOG_STALE_DAYS + ' días',
              'La extracción tiene ' + age + ' días.',
              'Refrescar la extracción desde la fuente oficial.', at));
          }
        }
      }
      // Fecha en el futuro (cualquier fecha del registro posterior a hoy).
      [['createdAt', created], ['resolvedAt', resolved], ['validUntil', validUntil], ['extractionDate', extraction]].forEach(function (pair) {
        var field = pair[0], d = pair[1];
        if (d && d.getTime() > now.getTime()) {
          out.push(finding('fecha_en_el_futuro', 'WARNING', entity,
            field + ' = ' + iso(d),
            'fecha no posterior a hoy (' + at + ')',
            'El campo ' + field + ' está fechado después de hoy.',
            'Verificar la fecha; puede ser un error de captura.', at));
        }
      });
      if (!rec.updatedAt) {
        out.push(finding('ultima_actualizacion_ausente', 'WARNING', entity,
          'sin fecha de última actualización',
          'toda ficha o dato lleva su fecha de verificación',
          'El registro no tiene fecha de actualización; no se puede saber si sigue vigente.',
          'Asignar fecha de verificación o marcar el dato como por confirmar.', at));
      }
    });
    return out;
  }

  // ---------------------------------------------------------------------------
  // 3. validateCatalogCompliance(catalog)
  // ---------------------------------------------------------------------------
  // catalog: { total, nodes: [{ id, name, modelsCount, models: [strings],
  //   address, phone, hours, links: [{ url, status }], pin }] }
  //
  // Regla conteo vs. lista (CORRECCIÓN verificada en el archivo v0.6,
  // 2026-11-10): las listas usan marcadores "+ N modelos adicionales en
  // Catálogo Único". El conteo es consistente cuando se suman los modelos
  // nombrados MÁS los que el marcador reclama (N08: 13 + 7 = 20; N09:
  // 10 + 6 = 16; N22: 10 + 20 = 30; N27: 20 + 3 = 23). El hallazgo real no
  // es un descuadre, es que el conteo DEPENDE del marcador y no se puede
  // verificar por la lista nombrada. Solo se reporta descuadre cuando el
  // total efectivo (nombrados + marcadores) no coincide con modelsCount.

  var PLACEHOLDER_RE = /^\+\s*(\d+)\s+modelos?\b/i;

  function parseModels(models) {
    var named = [];
    var placeholderClaim = 0;
    var placeholders = [];
    (models || []).forEach(function (m) {
      var s = String(m).trim();
      if (!s) return;
      var ph = s.match(PLACEHOLDER_RE);
      if (ph) {
        placeholderClaim += parseInt(ph[1], 10);
        placeholders.push(s);
      } else {
        named.push(s);
      }
    });
    return { named: named, namedCount: named.length, placeholderClaim: placeholderClaim, placeholders: placeholders };
  }

  function validateCatalogCompliance(catalog) {
    catalog = catalog || {};
    var out = [];
    var at = iso(new Date());
    var nodes = catalog.nodes || [];
    var sum = 0;

    nodes.forEach(function (node) {
      var entity = 'nodo ' + (node.id || 'sin id') + ' (' + (node.name || 'sin nombre') + ')';
      var count = node.modelsCount;
      sum += (typeof count === 'number' ? count : 0);

      // Conteo por nodo vs. lista de modelos.
      if (typeof count === 'number' && Array.isArray(node.models)) {
        var parsed = parseModels(node.models);
        var effective = parsed.namedCount + parsed.placeholderClaim;
        if (effective !== count) {
          out.push(finding('conteo_vs_lista', count === 0 && parsed.namedCount > 0 ? 'WARNING' : 'ERROR', entity,
            'conteo ' + count + ', lista efectiva ' + effective + ' (' + parsed.namedCount + ' nombrados' + (parsed.placeholderClaim ? ' + ' + parsed.placeholderClaim + ' del marcador' : '') + ')',
            'conteo igual al total efectivo de la lista',
            'modelsCount=' + count + '; la lista trae ' + parsed.namedCount + ' modelos nombrados' + (parsed.placeholders.length ? ' y el marcador "' + parsed.placeholders.join('; ') + '"' : '') + '.',
            count === 0
              ? 'No cambiar el conteo: la suma del catálogo es la asignación oficial. Revisar si el modelo listado pertenece a otra categoría.'
              : 'Revisar el conteo o completar la lista con los modelos faltantes.', at));
        } else if (parsed.placeholders.length > 0) {
          out.push(finding('conteo_depende_de_marcador', 'WARNING', entity,
            'conteo ' + count + ' = ' + parsed.namedCount + ' nombrados + ' + parsed.placeholderClaim + ' del marcador',
            'conteo verificable por la lista nombrada',
            'La lista trae ' + parsed.namedCount + ' modelos nombrados y el marcador "' + parsed.placeholders.join('; ') + '". El conteo cuadra solo si se confía en el marcador.',
            'Nombrar los modelos del marcador en el Catálogo Único o marcar la ficha como "conteo no verificable por lista".', at));
        }
      }

      // Campos obligatorios.
      ['address', 'phone', 'hours'].forEach(function (field) {
        if (!node[field]) {
          out.push(finding('campo_obligatorio_ausente', 'WARNING', entity,
            'sin ' + field,
            'dirección, teléfono y horario publicados',
            'El nodo no publica ' + field + '.',
            'Verificar el dato en campo o marcar el nodo como por confirmar.', at));
        }
      });

      // Enlaces rotos o no oficiales.
      (node.links || []).forEach(function (link) {
        var url = String(link.url || '');
        var official = /\.gob\.mx(\/|$)/i.test(url);
        if (!official) {
          out.push(finding('enlace_no_oficial', 'WARNING', entity,
            url, 'enlace oficial .gob.mx',
            'El enlace no es un dominio .gob.mx.',
            'Sustituir por el enlace oficial correspondiente.', at));
        } else if (link.status && (link.status === 403 || link.status === 404)) {
          out.push(finding('enlace_roto', 'WARNING', entity,
            url + ' devuelve ' + link.status,
            'enlace oficial accesible',
            'El enlace oficial devuelve ' + link.status + '.',
            'Fechar el dato como extraído antes del bloqueo y reintentar el acceso.', at));
        }
      });
    });

    // Suma de conteos vs. total del catálogo.
    if (typeof catalog.total === 'number') {
      if (sum !== catalog.total) {
        out.push(finding('suma_vs_total', 'ERROR', 'catálogo',
          'suma de conteos = ' + sum, 'total del catálogo = ' + catalog.total,
          'La suma de los ' + nodes.length + ' valores modelsCount es ' + sum + ', no ' + catalog.total + '.',
          'Revisar qué conteo cambió; no ajustar el total para que cuadre.', at));
      }
    }

    // Nodos duplicados (mismo nombre o mismo pin).
    var byName = {}, byPin = {};
    nodes.forEach(function (node) {
      var name = (node.name || '').trim().toLowerCase();
      var pin = node.pin ? String(node.pin) : null;
      if (name) {
        if (byName[name]) {
          out.push(finding('nodo_duplicado', 'ERROR', 'nodo ' + (node.id || '?'),
            'nombre "' + node.name + '" repetido en ' + byName[name] + ' y ' + (node.id || '?'),
            'un nombre por dependencia',
            'Dos nodos comparten el nombre "' + node.name + '".',
            'Fusionar o distinguir los nodos duplicados.', at));
        } else { byName[name] = node.id; }
      }
      if (pin) {
        if (byPin[pin]) {
          out.push(finding('nodo_duplicado', 'ERROR', 'nodo ' + (node.id || '?'),
            'pin "' + pin + '" repetido en ' + byPin[pin] + ' y ' + (node.id || '?'),
            'un pin por dependencia',
            'Dos nodos comparten el pin "' + pin + '".',
            'Corregir el pin duplicado.', at));
        } else { byPin[pin] = node.id; }
      }
    });

    return out;
  }

  // ---------------------------------------------------------------------------
  // 4. validateExtraRules(input) — reglas adicionales del registro
  // ---------------------------------------------------------------------------
  // input: {
  //   coordinate: { lat, lon, entity },
  //   obra: { pagadoPct, avancePct, entity },
  //   conflictoLegal: { tramite, normaA: { texto, cita }, normaB: { texto, cita } },
  //   cadenaEvidencia: { ok, eslabonRoto, entity },
  //   sello: { presente, conRespaldoHash, entity },
  //   afirmaciones: [{ texto, fuente, entity }]
  // }
  // Cada sección ausente simplemente no se revisa.

  // Costa de Nayarit (aproximación gruesa por tramos; el hallazgo es un
  // candidato que confirma un humano, no una medición topográfica).
  var COAST = [
    [20.75, -105.35], // Bahía de Banderas
    [21.55, -105.28], // San Blas
    [22.00, -105.65],
    [22.50, -105.95],
    [22.90, -106.05]  // límite norte con Sinaloa
  ];
  var NAYARIT_BBOX = { latMin: 20.6, latMax: 23.2, lonMin: -106.9, lonMax: -103.6 };

  function coastLon(lat) {
    if (lat <= COAST[0][0]) return COAST[0][1];
    for (var i = 1; i < COAST.length; i++) {
      if (lat <= COAST[i][0]) {
        var t = (lat - COAST[i - 1][0]) / (COAST[i][0] - COAST[i - 1][0]);
        return COAST[i - 1][1] + t * (COAST[i][1] - COAST[i - 1][1]);
      }
    }
    return COAST[COAST.length - 1][1];
  }

  function validateExtraRules(input) {
    input = input || {};
    var out = [];
    var at = iso(new Date());

    // Coordenada fuera de Nayarit o en el mar.
    if (input.coordinate) {
      var c = input.coordinate;
      var entity = c.entity || ('coordenada ' + c.lat + ', ' + c.lon);
      if (typeof c.lat !== 'number' || typeof c.lon !== 'number') {
        out.push(finding('coordenada_invalida', 'ERROR', entity, 'lat/lon no numéricos', 'coordenada numérica válida', 'La coordenada no es numérica.', 'Corregir la coordenada.', at));
      } else if (c.lat < NAYARIT_BBOX.latMin || c.lat > NAYARIT_BBOX.latMax || c.lon < NAYARIT_BBOX.lonMin || c.lon > NAYARIT_BBOX.lonMax) {
        out.push(finding('coordenada_fuera_de_nayarit', 'ERROR', entity,
          c.lat + ', ' + c.lon, 'coordenada dentro de Nayarit (lat 20.6–23.2, lon -106.9–-103.6)',
          'La coordenada cae fuera del cuadro de Nayarit.',
          'Verificar la coordenada en el mapa.', at));
      } else if (c.lon < coastLon(c.lat) - 0.02) {
        out.push(finding('coordenada_en_el_mar', 'ERROR', entity,
          c.lat + ', ' + c.lon + ' (costa aproximada en lon ' + round2(coastLon(c.lat)) + ' a esa latitud)',
          'coordenada en tierra',
          'La coordenada cae al oeste de la costa aproximada de Nayarit (aproximación por tramos; confirmar en mapa).',
          'Corregir la coordenada del pin.', at));
      }
    }

    // Avance físico vs. bitácora (obra pagada vs. avance real).
    if (input.obra) {
      var o = input.obra;
      var gap = o.pagadoPct - o.avancePct;
      if (gap > 20) {
        out.push(finding('avance_vs_pago', 'WARNING', o.entity || 'obra',
          'pagado ' + o.pagadoPct + '%, avance físico ' + o.avancePct + '% (brecha ' + gap + ' puntos)',
          'pago acorde al avance físico',
          'La obra registra ' + o.pagadoPct + '% pagado contra ' + o.avancePct + '% de avance físico.',
          'Auditar línea por línea: la brecha por sí sola no prueba sobrecosto.', at));
      }
    }

    // Cobro contrario a la ley.
    if (input.conflictoLegal) {
      var cl = input.conflictoLegal;
      out.push(finding('conflicto_normativo', 'WARNING', cl.tramite || 'trámite',
        'norma A: ' + cl.normaA.texto + ' — norma B: ' + cl.normaB.texto,
        'una sola regla vigente y coherente',
        'A: "' + cl.normaA.texto + '" (' + cl.normaA.cita + '). B: "' + cl.normaB.texto + '" (' + cl.normaB.cita + ').',
        'El vigilante jurídico cita el conflicto; la interpretación es del área jurídica. No publicar un costo sin resolver cuál norma rige.', at));
    }

    // Cadena de evidencia rota (lo que devuelve verifyChain()).
    if (input.cadenaEvidencia && input.cadenaEvidencia.ok === false) {
      out.push(finding('cadena_evidencia_rota', 'ERROR', input.cadenaEvidencia.entity || 'cadena de evidencia',
        'eslabón roto en la posición ' + input.cadenaEvidencia.eslabonRoto,
        'cadena íntegra (cada sello enlaza al anterior)',
        'Evidence.OS verifyChain() reporta la cadena rota en el eslabón ' + input.cadenaEvidencia.eslabonRoto + '.',
        'No reparar en silencio: registrar la manipulación y re-sellar desde el eslabón anterior válido.', at));
    }

    // "Verde falso": sello o constancia sin respaldo de hash.
    if (input.sello && input.sello.presente && !input.sello.conRespaldoHash) {
      out.push(finding('verde_falso', 'ERROR', input.sello.entity || 'sello',
        'sello presente sin respaldo de hash',
        'todo sello respaldado por hash verificable',
        'El sello existe pero no hay hash que lo respalde; no se puede verificar.',
        'Retirar el sello hasta tener el respaldo, o generar el sello con Evidence.OS.', at));
    }

    // Dato sin fuente.
    (input.afirmaciones || []).forEach(function (a) {
      if (!a.fuente) {
        out.push(finding('dato_sin_fuente', 'WARNING', a.entity || 'afirmación',
          '"' + a.texto + '" sin cita oficial',
          'toda afirmación con su cita oficial',
          'La afirmación "' + a.texto + '" no trae fuente.',
          'Marcar como "sin verificar"; nunca completar con una invención.', at));
      }
    });

    return out;
  }

  // ---------------------------------------------------------------------------
  // runAll(input) — comodidad: corre los cuatro motores sobre una entrada
  // combinada y devuelve hallazgos + índice.
  // ---------------------------------------------------------------------------

  function runAll(input) {
    input = input || {};
    var findings = [];
    findings = findings.concat(detectTemporalAnomalies(input.records || [], input.now));
    findings = findings.concat(validateCatalogCompliance(input.catalog || {}));
    findings = findings.concat(validateExtraRules(input.extra || {}));
    var index = calculateSovereigntyIndex(input.index || {});
    return { findings: findings, index: index, at: iso(input.now || new Date()) };
  }

  var api = {
    version: VERSION,
    calculateSovereigntyIndex: calculateSovereigntyIndex,
    detectTemporalAnomalies: detectTemporalAnomalies,
    validateCatalogCompliance: validateCatalogCompliance,
    validateExtraRules: validateExtraRules,
    runAll: runAll,
    _parseModels: parseModels, // expuesto para pruebas
    _coastLon: coastLon
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.OrbeCodeLens = api;
})(typeof window !== 'undefined' ? window : globalThis);

let mapViewParent=null;
function dockMap(name){
 const wrap=document.querySelector(".map-wrap");if(!wrap)return;
 const slot=$("homeMapSlot");
 if(!mapViewParent)mapViewParent=document.querySelector(".map-view");
 if(name==="home"&&slot){slot.appendChild(wrap);}
 else if(mapViewParent){const panel=$("mapPanel");if(panel)mapViewParent.insertBefore(wrap,panel);else mapViewParent.appendChild(wrap);}
}
function showView(name){
 document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));$("view-"+name).classList.add("active");
 document.querySelectorAll(".nav-btn").forEach(b=>{const on=b.dataset.view===name;b.classList.toggle("active",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 dockMap(name);if(name==="home"||name==="map"){setTimeout(()=>{if(map)map.resize();},80)}else if(map){try{map.stop()}catch(e){}}
 if(name==="tracking")renderTracking();if(name==="board")loadBoard();if(name==="doubts")renderDudas();
}
function capabilityResult(target,title,text){
 if(target==="homeResult"){if(text===lastMarIAText){text=text+" — Si esto no es lo que pediste, prueba con «Reportar un bache», «Mi NSS» o «Ver el mapa»."}lastMarIAText=text}
 const host=$(target);host.textContent="";const d=document.createElement("div");d.className="capability-result";
 const h=document.createElement("h4");h.textContent=title;const p=document.createElement("p");p.textContent=text;d.append(h,p);host.appendChild(d);
}

/* ============================================================================
   MOTOR INTELIGENTE DE BÚSQUEDA DE DEPENDENCIAS Y 322 MODELOS DESDE EL CHAT
   ============================================================================ */
function normStr(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
function findMatchingDependencia(query){
 const q=normStr(query);
 if(q.includes("siapa")&&q.includes("ceapa")){
   return DEPENDENCIAS_TEPIC.find(d=>d.id==="N03");
 }
 for(const d of DEPENDENCIAS_TEPIC){
   if(normStr(d.name).includes(q)||normStr(d.short).includes(q))return d;
 }
 const keywords=[
   [/\b(salud|ssn|clues|sanitario|recetario|cofepris)\b/,"N27"],
   [/\b(licencia de conducir|placas|movilidad|semovi|transito estatal)\b/,"N08"],
   [/\b(acta de nacimiento|matrimonio|defuncion|curp|registro civil)\b/,"N10"],
   [/\b(seder|ganado|pesca|acuicultura|agropecuario|desarrollo rural)\b/,"N28"],
   [/\b(iprovinay|credito de vivienda|titulo de propiedad)\b/,"N29"],
   [/\b(incufid|deporte estatal|deportistas)\b/,"N30"],
   [/\b(cecan|cultura estatal|artistas|filmacion)\b/,"N33"],
   [/\b(honestidad|no sancion|inhabilitacion|contraloria)\b/,"N34"],
   [/\b(ceapa|pipas de agua|factibilidad hidrosanitaria)\b/,"N35"],
   [/\b(siapa|recibo de agua|pagar el agua)\b/,"N03"],
   [/\b(catastro|avaluo|clave catastral)\b/,"N07"],
   [/\b(rvoe|educacion|sepen|titulo profesional)\b/,"N23A"],
   [/\b(impacto ambiental|residuos|sustentable|sds)\b/,"N22"],
   [/\b(licencia de funcionamiento|tianguis|mercado|alcohol|dideco)\b/,"N26"],
   [/\b(uso de suelo|licencia de construccion|obras publicas)\b/,"N04"],
   [/\b(multa vial|seguridad publica municipal|vialidad municipal|topacio)\b/,"N37"],
   [/\b(panteon|servicios publicos municipales)\b/,"N38"]
 ];
 for(const [re,id] of keywords){
   if(re.test(q))return DEPENDENCIAS_TEPIC.find(x=>x.id===id);
 }
 return null;
}

function findCatalogMatch(text){
 /* Sesión 23 (U-25): ¿la pregunta nombra algo real del Catálogo o de las
    fichas? Las palabras genéricas (permiso, trámite, licencia...) no bastan:
    hace falta una palabra distintiva que aparezca en un modelo, ficha o
    dependencia. Así "permiso inventado de globos aerostáticos" no salta al
    Catálogo en silencio. */
 const q=normStr(text||"");
 if(findMatchingDependencia(text))return true;
 const genericas=new Set(["tramite","tramites","permiso","permisos","licencia","licencias","acta","actas","constancia","constancias","pago","pagos","servicio","servicios","registro","certificado","solicitud","donde","tepic","quiero","necesito","saber","hacer"]);
 const words=q.split(/[^a-z0-9]+/).filter(w=>w.length>=4&&!genericas.has(w));
 if(!words.length)return false;
 const hay=[];
 (DEPENDENCIAS_TEPIC||[]).forEach(d=>{(d.models||[]).forEach(m=>hay.push(m));hay.push(d.name||"",d.short||"")});
 (ORBE_FICHAS_30||[]).forEach(f=>hay.push(f.nombre||""));
 return hay.some(h=>{const n=normStr(h);return words.some(w=>n.indexOf(w)!==-1)});
}
function infer(text){
 const n=normStr(text);
 if(/\b(estoy aqui|aqui estoy)\b/.test(n))return{cap:"here"};
 if(/\b(catalogo|322|modelos|dependencias con horarios)\b/.test(n))return{cap:"catalog"};
 if(/\b(pasaporte|sre|relaciones exteriores)\b/.test(n))return{cap:"passport"};
 if(/\b(nss|numero de seguro social|seguro social|imss)\b/.test(n))return{cap:"nss"};
 if(/\bluz\b/.test(n)&&!/\b(pagar|pago|contratar|recibo)\b/.test(n))return{cap:"luz_ask"};
 if(/\b(contratar|contratacion|dar de alta)\b/.test(n)&&/\b(luz|electricidad|cfe)\b/.test(n))return{cap:"contratar_luz"};
 const depMatch=findMatchingDependencia(text);
 if(depMatch&&!/\b(bache|fuga|luminaria|basura)\b/.test(n))return{cap:"dep_info",dep:depMatch};
 if(/\b(mis reportes|ver mis reportes|seguimiento de mis reportes)\b/.test(n))return{cap:"tracking"};
 if(/\b(mapa vivo|ver el mapa|mostrar el mapa)\b/.test(n))return{cap:"map"};
 let cat=null;if(/\b(bache|hoyo|pavimento)\b/.test(n))cat="pothole";else if(/\b(fuga|tuberia|agua tirandose)\b/.test(n))cat="water_leak";else if(/\b(luminaria|lampara|alumbrado)\b/.test(n))cat="streetlight";else if(/\b(basura|residuos|escombro)\b/.test(n))cat="garbage";else if(/\b(drenaje|alcantarilla|inundacion)\b/.test(n))cat="drainage";else if(/\b(arbol|rama|poda)\b/.test(n))cat="tree";else if(/\b(socavon|hundimiento|cable caido|riesgo vial)\b/.test(n))cat="road_risk";
 else if(/\b(semaforo)\b/.test(n))cat="semaforo";else if(/\b(auto abandonado|carro abandonado)\b/.test(n))cat="auto_abandonado";else if(/\b(enjambre|abejas)\b/.test(n))cat="enjambre";else if(/\b(pozo abierto)\b/.test(n))cat="pozo";else if(/\b(falta de agua|no hay agua|sin agua)\b/.test(n))cat="falta_agua";else if(/\b(banqueta)\b/.test(n))cat="banqueta";else if(/\b(tala|talar)\b/.test(n))cat="tala";else if(/\b(ruido|decibeles|escandalo)\b/.test(n))cat="ruido";else if(/\b(rejilla)\b/.test(n))cat="rejilla";
 if(cat||/\b(reportar|reporte|problema en la calle)\b/.test(n))return{cap:"territory",cat};
 if(/\b(pagar|pago|predial|recibo|agua|servicio)\b/.test(n))return{cap:"payments"};
 if(/\b(beca|estudiar|apoyo escolar|universidad|escuela)\b/.test(n))return{cap:"support"};
 if(/\b(tramite|licencia|permiso|acta|constancia)\b/.test(n))return{cap:"procedures"};
 if(/\b(salud|doctor|medico|sintoma|consulta)\b/.test(n))return{cap:"health"};
 if(/\b(hablar con alguien|persona|asesor|humano|atencion humana)\b/.test(n))return{cap:"human"};
 return{cap:"unknown"};
}

function handleOrbe(text){
 if(!text.trim()){toast("Escribe o dicta tu necesidad para continuar.");return}
 const token=++handleToken;setState("listening");
 setTimeout(()=>{if(token===handleToken)setState("understanding")},220);
 setTimeout(()=>{if(token!==handleToken)return;const r=infer(text);routeCapability(r.cap,{utterance:text,cat:r.cat,dep:r.dep});},520);
}

function routeCapability(cap,payload={}){
 const _rt=handleToken;if(cap!=="unknown")fallbackCount=0;
 if(cap==="here"){setState("clarifying");locateUser({openReport:true});addContext("Territorio","voz: estoy aquí","ubicación por voz");return}
 if(cap==="catalog"){setState("resolved");showView("services");setTimeout(()=>{const el=$("catalogExplorerSection");if(el)el.scrollIntoView({behavior:"smooth"})},120);addContext("Catálogo 322","consulta","explorador de 322 modelos abierto");return}
 if(cap==="dep_info"&&payload.dep){
   const d=payload.dep;
   setState("resolved");
   capabilityResult("homeResult",`${d.short} (${d.nodo} · ${d.status})`,`Dirección: ${d.address} · Horario oficial: ${d.hours} · Tel: ${d.phone}. ${d.fixNote} (${(d.modelsCount||d.models.length)} modelos en el Catálogo Único).`);
   if(d.hasPin)focusDepOnMap(d.id,false);
   addContext("Directorio Tepic",d.short,d.hours);
   return;
 }
 if(cap==="tracking"){setState("resolved");showView("tracking");addContext("Territorio","voz: seguimiento","reportes mostrados");return}
 if(cap==="map"){setState("resolved");showView("map");addContext("Territorio","voz: mapa","Mapa Vivo abierto");return}
 if(cap==="territory"){setState("clarifying");openReport({category:payload.cat,description:payload.utterance});addContext("Territorio","solicitud territorial","requiere ubicación/consentimiento");return}
 if(cap==="payments"){setState("understanding");setTimeout(()=>{if(_rt!==handleToken)return;setState("resolved");showCapability("payments");addContext("Pagos","consulta/pago","capacidad abierta en demo")},350);return}
 if(cap==="support"){setState("understanding");setTimeout(()=>{if(_rt!==handleToken)return;setState("resolved");showCapability("support");addContext("Apoyos","orientación","programas demostrativos mostrados")},350);return}
 if(cap==="procedures"){const q=payload.utterance||"";if(q&&!findCatalogMatch(q)){setState("clarifying");capabilityResult("homeResult","No encontré ese trámite en el Catálogo","No encontré «"+q+"» en el Catálogo Único ni en las fichas de ORBE. Tu pregunta quedó registrada para alimentar el Catálogo. Puedes buscarlo en el explorador o preguntar por una dependencia de Tepic.");recordUnanswered(q);addContext("marIA","sin respuesta","pregunta registrada: "+q);return}setState("understanding");setTimeout(()=>{if(_rt!==handleToken)return;setState("resolved");showView("services");setTimeout(()=>{const el=$("catalogExplorerSection");if(el)el.scrollIntoView({behavior:"smooth"})},120);addContext("Trámites","Catálogo 322","explorador de 322 trámites abierto")},350);return}
 if(cap==="health"){setState("clarifying");showCapability("health");addContext("Salud","orientación","sin diagnóstico autónomo");return}
 if(cap==="human"){setState("human_handoff");showCapability("human");addContext("Atención humana","handoff","solicitud preparada en demo");return}
 if(cap==="passport"){setState("resolved");capabilityResult("homeResult","Pasaporte — SRE (Ficha F5 · POR CONFIRMAR)","La oficina de pasaportes en Tepic es de la Secretaría de Relaciones Exteriores. La ficha F5 de ORBE está POR CONFIRMAR: requisitos, costo y plazo no están verificados, así que marIA no los afirma. No se te pide CURP ni datos personales.");const sre=DEPENDENCIAS_TEPIC.find(d=>/relaciones exteriores|sre/i.test(d.name||""));if(sre&&sre.hasPin)focusDepOnMap(sre.id,false);addContext("Pasaporte","SRE","ficha F5 por confirmar");return}
 if(cap==="nss"){setState("resolved");capabilityResult("homeResult","Tu NSS — Ficha F4 (verificada 15 nov 2026)","Número de Seguridad Social (IMSS-02-008): gratuito y en línea 24/7. Teléfono IMSS: 800 623 2323. Requisitos y plazo: POR CONFIRMAR en la ficha — marIA ya no los afirma como verificados. marIA no te pide CURP.");showView("services");setTimeout(()=>{const el=$("fichas30Grid");if(el)el.scrollIntoView({behavior:"smooth"})},120);addContext("NSS","F4","ficha verificada 15 nov 2026");return}
 if(cap==="luz_ask"){setState("clarifying");const host=$("homeResult");host.textContent="";const d=document.createElement("div");d.className="capability-result";const h=document.createElement("h4");h.textContent="Luz — ¿qué quieres hacer?";const p=document.createElement("p");p.textContent="«Luz» puede ser pagar tu recibo o contratar el servicio. Elige una opción:";d.append(h,p);const b1=document.createElement("button");b1.className="primary";b1.type="button";b1.textContent="Pagar mi recibo";b1.style.margin="4px 6px 0 0";b1.onclick=()=>routeCapability("payments");const b2=document.createElement("button");b2.className="ghost";b2.type="button";b2.textContent="Contratar el servicio";b2.onclick=()=>routeCapability("contratar_luz");d.append(b1,b2);host.appendChild(d);addContext("Luz","desambiguación","pagar vs contratar");return}
 if(cap==="contratar_luz"){setState("resolved");capabilityResult("homeResult","Contratar luz — CFE (POR CONFIRMAR)","La contratación del servicio eléctrico es con CFE (Nodo 16): ventanilla Lun–Vie 8:00–15:30, teléfono 071. Requisitos y costo: POR CONFIRMAR — no verificados en ORBE. Pagar el recibo es otra cosa y se hace en la capacidad Pagos.");addContext("Luz","contratar","CFE por confirmar");return}
 fallbackCount++;
 if(fallbackCount>=3){setState("human_handoff");capabilityResult("homeResult","Te paso con una persona","No logré entender tu necesidad después de tres intentos. Puedes reportar un problema en el mapa o llamar a Atención Ciudadana: 311 265 2791 (Lun–Vie 9:00–15:00) o a la línea 079. marIA no guarda lo que dijiste.");fallbackCount=0;addContext("marIA","salida segura","3 intentos sin entender");return}
 if(fallbackCount===2){setState("clarifying");capabilityResult("homeResult","¿Me ayudas con una palabra más?","Puedes decirme, por ejemplo: «Reportar un bache», «Mi NSS» o «Ver el mapa».");addContext("marIA","intención ambigua","segundo intento");return}
 /* Sesión 23 (U-25): a pregunta libre sin respuesta, marIA responde POR
    ESCRITO que no lo encontró — nunca salta al Catálogo en silencio — y la
    pregunta queda registrada en una lista local para alimentar el Catálogo. */
 setState("clarifying");capabilityResult("homeResult","No encontré ese trámite en el Catálogo","No encontré eso en el Catálogo Único ni en las fichas de ORBE. Tu pregunta quedó registrada para alimentar el Catálogo. Puedes preguntarme por una dependencia de Tepic (ej. SSN, SEMOVI, SIAPA, SEDER, IPROVINAY) o reportar un problema en el mapa.");
 recordUnanswered(payload.utterance||"");
 addContext("marIA","sin respuesta","pregunta registrada");
}

function showCapability(cap){
 $("capBody").textContent="";
 const cfg={
 payments:{ey:"Pagos y servicios · Enlaces externos",title:"Pagar fuera de ORBE, en el portal oficial",items:[
  ["💧 Agua — SIAPA Tepic (Nodo 3)","Gustavo Baz No. 68, Fray Junípero Serra · Lun–Vie 8:00–15:30, Sáb 8:00–13:00 · Tel. 311 213 5580. Nota: CEAPA (Nodo 35) NO cobra recibos domésticos."],
  ["⚡ Luz — CFE (Nodo 16)","Av. Independencia No. 107, Centro · Ventanilla Lun–Vie 8:00–15:30 · Teléfono CFE: 071. Pago en línea: sin pago en línea verificado — usa el portal oficial de CFE o llama al 071."],
  ["🏠 Predial — Tesorería Tepic (Nodo 2)","Palacio Municipal, Puebla esq. Amado Nervo · Cajas Lun–Vie 8:00–15:00. Pago en línea: sin pago en línea verificado."]
 ],note:"marIA no procesa dinero: los pagos se hacen en el portal oficial de cada dependencia.",links:[["SIAPA Tepic — pago en línea","https://www.siapa.tepic.gob.mx/pago-en-linea/"]]},
 support:{ey:"Apoyos, Educación, Cultura y Deporte",title:"Dependencias verificadas en Tepic",items:[
  ["🎓 Secretaría de Educación (Nodo 23a — 19 modelos)","Av. del Parque esq. España S/N, Ciudad del Valle · Tel. oficial (311) 180 6782 (en Business aparece por error el de SEPEN)."],
  ["🎭 Cultura: CECAN (Nodo 33 — 5 modelos) e IMAC (Nodo 39b)","CECAN: Av. México 115 Nte. (Tel. 311 217 9328). IMAC: Ciudad de las Artes Indígenas, 2º piso (no usar el pin viejo de Los Sauces)."],
  ["🏅 Deporte: INCUFID (Nodo 30 — 6 modelos) e IMCUFIDE (Nodo 39a)","INCUFID: Col. Aviación, Lun–Vie 9:00–19:00 (Tel. 311 213 5860). IMCUFIDE: Unidad Deportiva Morelos."]
 ],note:"Consulta todos los trámites en la pestaña Catálogo 322."},
 procedures:{ey:"Trámites · Catálogo Único 322",title:"ORBE vincula el Catálogo Único con su ventanilla en Tepic",items:[
  ["📄 214 Modelos Estatales + 108 Municipales","El Catálogo Único dice solo 'Autoridad competente'. marIA te muestra qué dependencia lo atiende en Tepic, su dirección y su horario corregido."],
  ["🏛 43 sedes mapeadas en Tepic (42 nodos del censo)","39 sedes tuvieron correcciones de horario, teléfono o dirección frente a Google Business."]
 ],note:"Abre la pestaña Catálogo 322 para buscar cualquier trámite."},
 health:{ey:"Salud · SSN + Triaje de orientación",title:"Servicios de Salud de Nayarit (Nodo 27) y orientación",items:[
  ["🏥 Servicios de Salud de Nayarit (SSN — 23 modelos)","Dr. Gustavo Baz No. 33 Sur, Fray Junípero Serra · Horario oficial corregido: Lun–Vie 9:00–14:30 (Business dice erróneamente 8:00) · Tel. oficial: 311 213 2176 ext. 1301/1302 · Citas CIS: 311 129 4512."],
  ["🩺 Triaje de orientación (sin diagnóstico)","Primero triaje médico de orientación, luego Trabajo Social. Emergencias al 911."]
 ],note:"marIA no realiza diagnóstico, prescripción ni triaje clínico autónomo."},
 human:{ey:"Atención humana",title:"Hablar con una persona",items:[
  ["💬 Atención Ciudadana — Ayuntamiento de Tepic","311 265 2791 · Lun–Vie 9:00–15:00. Es el canal oficial para reportes y trámites municipales."],
  ["📞 Línea 24 h — 079","Línea de atención 24 horas. Emergencias: 911."],
 ],note:"En esta demostración no se inicia una llamada real."}
 }[cap];
 if(!cfg)return;
 $("capEyebrow").textContent=cfg.ey;$("capTitle").textContent=cfg.title;
 cfg.items.forEach(([t,desc])=>{const d=document.createElement("div");d.className="capability-result";const h=document.createElement("h4");h.textContent=t;const p=document.createElement("p");p.textContent=desc;d.append(h,p);$("capBody").appendChild(d)});
 if(cfg.links){cfg.links.forEach(([t,href])=>{const a=document.createElement("a");a.href=href;a.target="_blank";a.rel="noopener noreferrer";a.className="ghost";a.style.cssText="display:inline-block;margin:4px 6px 0 0";a.textContent=t+" ↗";$("capBody").appendChild(a)})}
 const note=document.createElement("p");note.className="capability-note";note.textContent=cfg.note;$("capBody").appendChild(note);
 openModal("capabilityModal");
}

/* ============================================================================
   RENDERIZADO DEL CATÁLOGO 322 Y DIRECTORIO DE DEPENDENCIAS DE TEPIC
   ============================================================================ */
function renderCatalogExplorer(){
 const grid=$("depCatalogGrid");if(!grid)return;
 grid.textContent="";
 const q=normStr(catalogSearchQuery);
 const list=DEPENDENCIAS_TEPIC.filter(d=>{
   if(catalogLevelFilter==="Estatal"&&d.scope!=="Estatal")return false;
   if(catalogLevelFilter==="Municipal"&&d.scope!=="Municipal")return false;
   if(catalogLevelFilter==="Federal"&&d.scope!=="Federal")return false;
   if(catalogLevelFilter==="Corregido"&&d.status!=="Corregido")return false;
   if(catalogTopicFilter==="health"&&!/salud|ssn|imss|issste|\bdif\b|hospital|clinica|nutricion|adiccion|salud mental/i.test((d.name||"")+" "+(d.short||"")+" "+(d.categoryName||"")+" "+(d.models||[]).join(" ")))return false;
   if(!q)return true;
   const hay=`${d.nodo} ${d.name} ${d.short} ${d.address} ${d.phone} ${d.hours} ${d.fixNote} ${d.categoryName} ${(d.models||[]).join(" ")}`;
   return normStr(hay).includes(q);
 });

 const totalModelsShown=list.reduce((acc,d)=>acc+(d.modelsCount||0),0);
 const lbl=$("catalogCountLabel");
 const totalModelsCatalogo=DEPENDENCIAS_TEPIC.reduce((acc,d)=>acc+(d.modelsCount||0),0);
 const totalModelsNombrados=DEPENDENCIAS_TEPIC.reduce((acc,d)=>acc+(d.models||[]).length,0);
 if(lbl)lbl.textContent=`Mostrando ${list.length} dependencias / nodos en Tepic · ${totalModelsShown} modelos del Catálogo Único vinculados (${totalModelsNombrados} con nombre en la lista; ${totalModelsCatalogo} en los conteos del catálogo)`;

 if(!list.length){
   const emp=document.createElement("div");emp.className="card empty";emp.style.gridColumn="1/-1";
   emp.textContent="No se encontraron dependencias ni trámites con ese término.";
   grid.appendChild(emp);return;
 }

 list.forEach(d=>{
   const card=document.createElement("article");card.className="dep-card";
   const head=document.createElement("div");head.className="dep-head";
   const titleWrap=document.createElement("div");
   const ey=document.createElement("div");ey.className="eyebrow";ey.textContent=`${d.nodo} · ${d.scope}`;
   const h4=document.createElement("h4");h4.textContent=d.name;
   titleWrap.append(ey,h4);

   const stBadge=document.createElement("span");
   stBadge.className="badge "+(d.status==="Verificado"?"badge--verificado":d.status==="Corregido"?"badge--corregido":"badge--confirmar");
   stBadge.textContent=d.status;
   head.append(titleWrap,stBadge);

   const meta=document.createElement("div");meta.className="dep-meta";
   const rowAddr=document.createElement("div");rowAddr.innerHTML=`<strong>📍 Sede:</strong><span>${esc(d.address)}</span>`;
   const rowHours=document.createElement("div");rowHours.innerHTML=`<strong>🕒 Horario:</strong><span style="color:#a7f6c8;font-weight:600">${esc(d.hours)}</span>`;
   const rowPhone=document.createElement("div");rowPhone.innerHTML=`<strong>📞 Teléfono:</strong><span>${esc(d.phone)}</span>`;
   const rowCat=document.createElement("div");rowCat.innerHTML=`<strong>📚 Catálogo:</strong><span>${esc(d.categoryName)} (${modelosLinea(d)} modelos)</span>`;
   meta.append(rowAddr,rowHours,rowPhone,rowCat);

   const fix=document.createElement("div");
   fix.className="dep-fix-box"+(d.status==="Por confirmar"?" warn":"");
   fix.textContent=d.fixNote;

   const details=document.createElement("details");details.className="dep-tramites";
   if(q&&d.models&&d.models.some(m=>normStr(m).includes(q)))details.open=true;
   const sum=document.createElement("summary");
   sum.textContent=`Ver trámites y modelos asignados (${d.models.length} de ${depModelsCatalogo(d)} con nombre)`;
   const ul=document.createElement("ul");
   d.models.forEach(m=>{
     const li=document.createElement("li");li.textContent=m;
     if(q&&normStr(m).includes(q))li.style.color="#ffc700";
     ul.appendChild(li);
   });
   details.append(sum,ul);

   const actions=document.createElement("div");actions.className="dep-actions";
   if(d.hasPin){
     const btnMap=document.createElement("button");btnMap.className="primary";btnMap.type="button";
     btnMap.textContent="🗺 Ver ubicación en Mapa Vivo";
     btnMap.onclick=()=>focusDepOnMap(d.id,true);
     actions.appendChild(btnMap);
   }else{
     const noPin=document.createElement("span");noPin.className="badge badge--confirmar";
     noPin.textContent="Sin ubicación en Google Business (dirección en la ficha)";
     actions.appendChild(noPin);
   }
   if(d.url){
     const a=document.createElement("a");a.href=d.url;a.target="_blank";a.rel="noopener noreferrer";a.className="ghost";
     a.textContent="Portal oficial ↗";
     actions.appendChild(a);
   }

   card.append(head,meta,fix,details,actions);
   grid.appendChild(card);
 });
}

/* ============================================================================
   MAPA VIVO OPEN SOURCE (MAPLIBRE GL JS + OPENSTREETMAP / CARTO)
   Incluye capa vectorial de Dependencias Verificadas + Reportes Ciudadanos
   ============================================================================ */
function depsGeoJSON(){
 const q=normStr(mapSearchQuery);
 const list=DEPENDENCIAS_TEPIC.filter(d=>{
   if(!d.hasPin||!Number.isFinite(d.lat)||!Number.isFinite(d.lng))return false;
   if(depScopeFilter&&d.scope!==depScopeFilter)return false;
   if(!q)return true;
   const hay=`${d.nodo} ${d.name} ${d.short} ${d.address} ${d.hours} ${d.categoryName} ${(d.models||[]).join(" ")}`;
   return normStr(hay).includes(q);
 });
 return {
   type:"FeatureCollection",
   features:list.map(d=>({
     type:"Feature",
     geometry:{type:"Point",coordinates:[d.lng,d.lat]},
     properties:{
       id:d.id,
       nodo:d.nodo,
       name:d.name,
       short:d.short,
       scope:d.scope,
       status:d.status,
       address:d.address,
       phone:d.phone,
       hours:d.hours,
       fixNote:d.fixNote,
       modelsCount:d.modelsCount,
       categoryName:d.categoryName,
       color:d.scope==="Estatal"?"#00e5c7":d.scope==="Municipal"?"#55e995":"#a878ff"
     }
   }))
 };
}

function geo(){
 return{
   type:"FeatureCollection",
   features:reports.filter(r=>Number.isFinite(r.lat)&&Number.isFinite(r.lng)).map(r=>({
     type:"Feature",
     geometry:{type:"Point",coordinates:[r.lng,r.lat]},
     properties:{
       folio:r.folio,
       category:r.category,
       label:CATS[r.category]?.label||r.category,
       color:CATS[r.category]?.color||"#fff",
       priority:r.priority,
       status:r.status,
       statusGroup:statusGroup(r.status)
     }
   }))
 };
}

const TEPIC_CENTER=[-104.8935,21.5089];
const MEXICO_CENTER=[-102.5,23.6]; // Centro geográfico de México: la apertura del mapa
let activePopup=null;

function showDepPopup(dep,lngLat){
 if(!map||!window.maplibregl)return;
 if(activePopup)activePopup.remove();
 const sampleModels=(dep.models||[]).slice(0,4).map(m=>`<li>${esc(m)}</li>`).join("");
 const html=`
   <div style="font-size:0.75rem;line-height:1.45">
     <div style="color:#59efe0;font-size:0.625rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase">${esc(dep.nodo)} · ${esc(dep.scope)} · ${esc(dep.status)}</div>
     <strong style="font-size:0.875rem;display:block;margin:2px 0 6px">${esc(dep.name)}</strong>
     <div><b>📍 Dirección:</b> ${esc(dep.address)}</div>
     <div style="margin-top:4px;color:#a7f6c8"><b>🕒 Horario oficial corregido:</b> ${esc(dep.hours)}</div>
     <div style="margin-top:4px"><b>📞 Teléfono:</b> ${esc(dep.phone)}</div>
     <div style="margin-top:6px;padding:6px 8px;background:rgba(255,199,0,.12);border-left:3px solid #ffc700;border-radius:4px;color:#ffea9f;font-size:0.6875rem">${esc(dep.fixNote)}</div>
     <div style="margin-top:6px"><b>📚 Catálogo Único (${(dep.modelsCount||dep.models.length)} modelos):</b> ${esc(dep.categoryName)}</div>
     ${sampleModels?`<ul style="margin:4px 0 0;padding-left:16px;font-size:0.6875rem;color:#d7e4ea">${sampleModels}</ul>`:""}
     <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
       <button type="button" data-open-catalog-dep="${esc(dep.id)}" style="padding:6px 10px;border-radius:8px;border:1px solid #59efe0;background:rgba(89,239,224,.12);color:#fff;font-size:0.6875rem;font-weight:700;cursor:pointer">Ver todos sus trámites</button>
       ${dep.url?`<a href="${esc(dep.url)}" target="_blank" rel="noopener noreferrer" style="padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.25);color:#fff;text-decoration:none;font-size:0.6875rem">Sitio oficial ↗</a>`:""}
     </div>
   </div>`;
 activePopup=new maplibregl.Popup({maxWidth:"340px"}).setLngLat(lngLat||[dep.lng,dep.lat]).setHTML(html).addTo(map);
}

// Delegación en vez de onclick="…": la CSP no permite código en atributos.
document.addEventListener("click",e=>{
 const b=e.target.closest&&e.target.closest("[data-open-catalog-dep],[data-scroll-to]");
 if(!b)return;
 if(b.dataset.openCatalogDep)window.orbeOpenCatalogForDep(b.dataset.openCatalogDep);
 else{const d=document.getElementById(b.dataset.scrollTo);if(d)d.scrollIntoView({behavior:"smooth"});}
});
document.getElementById("triageForm").addEventListener("submit",e=>e.preventDefault());

window.orbeOpenCatalogForDep=function(depId){
 const d=DEPENDENCIAS_TEPIC.find(x=>x.id===depId);
 if(!d)return;
 catalogLevelFilter="all";
 catalogSearchQuery=d.short;
 const inp=$("catalogSearchInput");if(inp)inp.value=d.short;
 renderCatalogExplorer();
 showView("services");
 setTimeout(()=>{const el=$("catalogExplorerSection");if(el)el.scrollIntoView({behavior:"smooth"})},120);
};

function focusDepOnMap(depId,switchView=true){
 const d=DEPENDENCIAS_TEPIC.find(x=>x.id===depId);
 if(!d)return;
 if(!d.hasPin){
   toast(`${d.short} no tiene ubicación en Google Business. Dirección oficial: ${d.address}`);
   return;
 }
 if(switchView)showView("map");
 if(!depsVisible){depsVisible=true;const ld=$("layerDeps");if(ld)ld.checked=true;updateDepsBtnUI();renderMapData()}
 setTimeout(()=>{
   if(map){
     map.resize();
     map.flyTo({center:[d.lng,d.lat],zoom:15.8,speed:1.3});
     showDepPopup(d,[d.lng,d.lat]);
   }
 },switchView?160:60);
}

function initMap(){
 if(!window.maplibregl){$("mapFallback").classList.add("show");renderPanel();return}
 try{
  map=new maplibregl.Map({
   container:"map",
   center:MEXICO_CENTER,
   zoom:5,
   style:{
    version:8,
    sources:{
     osm_light:{
      type:"raster",
      tiles:["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
      tileSize:256,
      attribution:"© OpenStreetMap contributors"
     },
     sat:{
      type:"raster",
      tiles:["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
      tileSize:256,
      attribution:"Esri, Maxar, Earthstar Geographics"
     }
    },
    layers:[
     {id:"osm_light",type:"raster",source:"osm_light",layout:{visibility:"none"},paint:{"raster-opacity":1}},
     {id:"sat",type:"raster",source:"sat",paint:{"raster-opacity":1}}
    ]
   }
  });

  map.addControl(new maplibregl.NavigationControl({showCompass:true}),"top-right");
  map.addControl(new maplibregl.ScaleControl({maxWidth:110,unit:"metric"}),"bottom-right");

  map.on("load",()=>{
   /* Fuente 1: Reportes ciudadanos */
   map.addSource("incidents",{type:"geojson",data:geo(),cluster:true,clusterRadius:42,clusterMaxZoom:14});
   map.addLayer({id:"clusters",type:"circle",source:"incidents",filter:["has","point_count"],paint:{"circle-color":"#163b4f","circle-radius":["step",["get","point_count"],16,10,22,25,28],"circle-stroke-color":"#57efe0","circle-stroke-width":1.2}});
   map.addLayer({id:"cluster-count",type:"symbol",source:"incidents",filter:["has","point_count"],layout:{"text-field":["get","point_count_abbreviated"],"text-size":11},paint:{"text-color":"#eaffff"}});
   map.addLayer({id:"points",type:"circle",source:"incidents",filter:["!",["has","point_count"]],paint:{"circle-color":["get","color"],"circle-radius":["case",["==",["get","priority"],"CRITICAL"],9,["==",["get","priority"],"HIGH"],8,6.5],"circle-stroke-width":2,"circle-stroke-color":"#04101b","circle-opacity":["case",["==",["get","status"],"resolved"],.45,.95]}});
   map.addLayer({id:"heat",type:"heatmap",source:"incidents",maxzoom:16,layout:{visibility:"none"},paint:{"heatmap-weight":1,"heatmap-intensity":2,"heatmap-radius":28,"heatmap-opacity":.75}});

   /* Fuente 2: Dependencias públicas de Tepic (42 nodos, 34 con coordenadas) */
   map.addSource("dependencias",{type:"geojson",data:depsGeoJSON()});
   map.addLayer({
    id:"deps-halo",
    type:"circle",
    source:"dependencias",
    paint:{
     "circle-color":["get","color"],
     "circle-radius":14,
     "circle-opacity":0.22,
     "circle-stroke-width":1.5,
     "circle-stroke-color":["get","color"]
    }
   });
   map.addLayer({
    id:"deps-points",
    type:"circle",
    source:"dependencias",
    paint:{
     "circle-color":["get","color"],
     "circle-radius":8.5,
     "circle-stroke-width":2.5,
     "circle-stroke-color":"#ffffff"
    }
   });

   sourceReady=true;
   renderMapData();

   /* Clic en una Dependencia */
   map.on("click","deps-points",e=>{
     e.originalEvent.stopPropagation();
     const props=e.features[0].properties;
     const dep=DEPENDENCIAS_TEPIC.find(x=>x.id===props.id);
     if(dep)showDepPopup(dep,e.lngLat);
   });
   map.on("mouseenter","deps-points",()=>{map.getCanvas().style.cursor="pointer"});
   map.on("mouseleave","deps-points",()=>{map.getCanvas().style.cursor=""});

   /* Clic en un Reporte Ciudadano */
   map.on("click","points",e=>{
     e.originalEvent.stopPropagation();
     const p=e.features[0].properties;
     const r=reports.find(x=>x.folio===p.folio);
     const st=r?reportStep(r):2;
     const rating=r&&r.rating?("★".repeat(r.rating.stars)+"☆".repeat(5-r.rating.stars)+" ("+r.rating.stars+" de 5)"):"Sin calificación todavía";
     if(activePopup)activePopup.remove();
     activePopup=new maplibregl.Popup({maxWidth:"320px"}).setLngLat(e.lngLat).setHTML("<div><b>"+esc(p.label)+" · "+esc(p.folio)+"</b><br><small>Servicio: "+esc(p.label)+" · Estado: "+esc(statusLabel(p.status))+" · Paso "+st+" de 7</small><br><small>Calificación ciudadana: "+esc(rating)+"</small><br><button type=\"button\" onclick=\"window.orbeOpenReport('"+esc(p.folio)+"')\" style=\"margin-top:8px;padding:8px 12px;border-radius:10px;border:1px solid #57efe0;background:transparent;color:#fff;cursor:pointer\">Ver seguimiento y evidencia</button></div>").addTo(map);
   });

   map.on("click","clusters",e=>{
     const f=e.features[0];
     map.getSource("incidents").getClusterExpansionZoom(f.properties.cluster_id,(err,zoom)=>{if(!err)map.easeTo({center:f.geometry.coordinates,zoom})});
   });

   map.on("click",e=>{
     const feats=map.queryRenderedFeatures(e.point,{layers:["deps-points","points","clusters"]});
     if(feats&&feats.length)return;
     selected={lat:+e.lngLat.lat.toFixed(6),lng:+e.lngLat.lng.toFixed(6)};
     locReady=true;syncLocationUI();
     setLocStatus("<strong>Ubicación elegida en el mapa:</strong> "+selected.lat+", "+selected.lng);
     reverseGeocode(selected.lat,selected.lng);
     if(pickOnMap){pickOnMap=false;openReport()}
   });
  });
 }catch(e){$("mapFallback").classList.add("show");renderPanel()}
}

function cycleMapStyle(){
 if(!map)return;
 if(currentMapStyle==="light")currentMapStyle="sat";
 else currentMapStyle="light";

 const btn=$("styleCycleBtn");
 if(currentMapStyle==="light"){
   if(map.getLayer("osm"))map.setLayoutProperty("osm","visibility","none");
   if(map.getLayer("osm_light"))map.setLayoutProperty("osm_light","visibility","visible");
   if(map.getLayer("sat"))map.setLayoutProperty("sat","visibility","none");
   if(btn)btn.textContent="🗺 Estilo: Claro (OSM)";
 }else{
   if(map.getLayer("osm"))map.setLayoutProperty("osm","visibility","none");
   if(map.getLayer("osm_light"))map.setLayoutProperty("osm_light","visibility","none");
   if(map.getLayer("sat"))map.setLayoutProperty("sat","visibility","visible");
   if(btn)btn.textContent="🛰 Estilo: Satélite";
 }
}

function updateDepsBtnUI(){
 const b=$("toggleDepsBtn");
 if(!b)return;
 b.classList.toggle("active",depsVisible);
 b.setAttribute("aria-pressed",String(depsVisible));
 b.textContent=depsVisible?"🏛 Dependencias visibles":"🏛 Dependencias ocultas";
}

function renderMapData(){
 if(sourceReady){
  map.getSource("incidents").setData(geo());
  map.getSource("dependencias").setData(depsGeoJSON());

  const depVis=depsVisible?"visible":"none";
  ["deps-halo","deps-points"].forEach(id=>{if(map.getLayer(id))map.setLayoutProperty(id,"visibility",depVis)});

  const conds=[["!",["has","point_count"]]];
  if(activeCat)conds.push(["==",["get","category"],activeCat]);
  if(!showResolved)conds.push(["!=",["get","status"],"resolved"]);
  if(statusFilter)conds.push(["==",["get","statusGroup"],statusFilter]);
  const pointFilter=conds.length===1?conds[0]:["all",...conds];
  const clusterConds=[["has","point_count"]];
  if(activeCat)clusterConds.push(["==",["get","category"],activeCat]);
  if(!showResolved)clusterConds.push(["!=",["get","status"],"resolved"]);
  if(statusFilter)clusterConds.push(["==",["get","statusGroup"],statusFilter]);
  const clusterFilter=clusterConds.length===1?clusterConds[0]:["all",...clusterConds];
  const vis=reportsVisible?"visible":"none";
  ["points","clusters","cluster-count"].forEach(id=>{if(map.getLayer(id))map.setLayoutProperty(id,"visibility",vis)});
  map.setFilter("points",pointFilter);
  if(map.getLayer("clusters"))map.setFilter("clusters",clusterFilter);
  if(map.getLayer("cluster-count"))map.setFilter("cluster-count",clusterFilter);
  if(map.getLayer("heat")){map.setFilter("heat",activeCat?["==",["get","category"],activeCat]:null);if(!reportsVisible)map.setLayoutProperty("heat","visibility","none");else map.setLayoutProperty("heat","visibility",heat?"visible":"none")}
 }
 renderPanel();
 renderMapDepsPanel();
}

function setHeat(on){heat=on;$("heatBtn").classList.toggle("active",on);$("heatBtn").setAttribute("aria-pressed",String(on));const lh=$("layerHeat");if(lh)lh.checked=on;if(map&&map.getLayer("heat"))map.setLayoutProperty("heat","visibility",on?"visible":"none")}

function renderMapDepsPanel(){
 const host=$("mapDepList");if(!host)return;
 host.textContent="";
 const q=normStr(mapSearchQuery);
 const list=DEPENDENCIAS_TEPIC.filter(d=>{
   if(depScopeFilter&&d.scope!==depScopeFilter)return false;
   if(!q)return true;
   const hay=`${d.nodo} ${d.name} ${d.short} ${d.address} ${d.hours} ${d.categoryName} ${(d.models||[]).join(" ")}`;
   return normStr(hay).includes(q);
 });

 list.forEach(d=>{
   const btn=document.createElement("button");btn.className="incident";btn.type="button";
   const bar=document.createElement("div");bar.className="bar";
   bar.style.background=d.scope==="Estatal"?"#00e5c7":d.scope==="Municipal"?"#55e995":"#a878ff";
   const mid=document.createElement("div");
   const h=document.createElement("h4");h.textContent=`${d.short} (${d.nodo})`;
   const p1=document.createElement("p");p1.innerHTML=`<strong style="color:#a7f6c8">🕒 ${esc(d.hours)}</strong> · 📞 ${esc(d.phone)}`;
   const p2=document.createElement("p");p2.textContent=`📍 ${d.address} · 📚 ${(d.modelsCount||d.models.length)} modelos`;
   mid.append(h,p1,p2);
   const badge=document.createElement("span");
   badge.className="badge "+(d.status==="Verificado"?"badge--verificado":d.status==="Corregido"?"badge--corregido":"badge--confirmar");
   badge.textContent=d.hasPin?d.status:"Sin ubicación";
   btn.append(bar,mid,badge);
   btn.onclick=()=>focusDepOnMap(d.id,false);
   host.appendChild(btn);
 });
}

function renderPanel(){
 let list=activeCat?reports.filter(r=>r.category===activeCat):reports.slice();
 if(!showResolved)list=list.filter(r=>!["resolved","closed"].includes(r.status));
 if(statusFilter)list=list.filter(r=>statusGroup(r.status)===statusFilter);
 $("statTotal").textContent=reports.filter(r=>!["atendido","cerrado","resolved","closed"].includes(r.status)).length;$("statHigh").textContent=reports.filter(r=>["HIGH","CRITICAL"].includes(r.priority)&&r.status!=="atendido"&&r.status!=="cerrado").length;$("statResolved").textContent=reports.filter(r=>["atendido","cerrado","resolved","closed"].includes(r.status)).length;
 const host=$("incidentList");host.textContent="";
 if(!list.length){const d=document.createElement("div");d.className="empty";d.style.padding="16px";d.textContent="No hay reportes para este filtro.";host.appendChild(d);return}
 list.forEach(r=>{const d=document.createElement("button");d.className="incident";d.type="button";
 const bar=document.createElement("div");bar.className="bar";bar.style.background=CATS[r.category]?.color||"#fff";
 const mid=document.createElement("div"),h=document.createElement("h4");h.textContent=`${CATS[r.category]?.label||r.category} · ${r.folio}`;const p=document.createElement("p");p.textContent=`${r.description} · ${statusLabel(r.status)}`;mid.append(h,p);
 const badge=document.createElement("span");badge.className=badgeClass(r.priority);badge.textContent=r.priority;
 d.append(bar,mid,badge);
 d.onclick=()=>{selected={lat:r.lat,lng:r.lng};if(map)map.easeTo({center:[r.lng,r.lat],zoom:15})};
 host.appendChild(d)})
}

/* --- Ubicación, Reportes y Seguimiento --- */
function saveProfileData(){try{localStorage.setItem(KEY_PROFILE,JSON.stringify(profile))}catch(e){}}
function fillProfileFields(){const src=profile;const n=$("reporterName"),c=$("reporterContact");if(n)n.value=src.name||"";if(c)c.value=src.contact||"";const chk=$("saveProfileCheck");if(chk)chk.checked=!!(src.name||src.contact);updateProfileUI();const note=$("expedienteNote");if(note)note.hidden=true}
function updateProfileUI(){const has=!!(profile.name||profile.contact);const hb=$("clearProfileHomeBtn");if(hb)hb.hidden=!has;const cb=$("clearProfileBtn");if(cb)cb.disabled=!has}
function clearProfile(){profile={};try{localStorage.removeItem(KEY_PROFILE)}catch(e){}fillProfileFields();toast("Tus datos guardados se borraron de este dispositivo.")}
function setLocStatus(html){const el=$("locStatus");if(el)el.innerHTML=html;const h=$("homeLocStatus");if(h)h.textContent=el?el.textContent:""}
function syncLocationUI(){const la=$("latInput"),lo=$("lngInput");if(la){la.value=selected.lat==null?"":selected.lat;la.disabled=!locReady}if(lo){lo.value=selected.lng==null?"":selected.lng;lo.disabled=!locReady}const q=$("quickSaveBtn");if(q)q.disabled=!locReady;const qh=$("quickHint");if(qh)qh.textContent=locReady?"Ubicación lista: puedes confirmar el reporte rápido.":"Toca «Usar mi ubicación» para activar el reporte rápido.";updateReportMarker()}
function updateReportMarker(){if(!map||!window.maplibregl)return;if(selected.lat==null||selected.lng==null)return;try{if(!reportMarker){reportMarker=new maplibregl.Marker({color:"#ff2e88",draggable:true});reportMarker.setLngLat([selected.lng,selected.lat]).addTo(map);reportMarker.on("dragend",()=>{const ll=reportMarker.getLngLat();selected={lat:+ll.lat.toFixed(6),lng:+ll.lng.toFixed(6)};locReady=true;syncLocationUI();reverseGeocode(selected.lat,selected.lng)})}else{reportMarker.setLngLat([selected.lng,selected.lat])}}catch(e){}}
function reverseGeocode(lat,lng){const addr=$("addressInput");if(!addr)return;const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),6000);fetch("https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat="+encodeURIComponent(lat)+"&lon="+encodeURIComponent(lng)+"&zoom=16&addressdetails=1",{signal:ctrl.signal,headers:{Accept:"application/json"}}).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}).then(d=>{clearTimeout(t);if(d&&d.address){const a=d.address;/* Sesión 23: solo calle + colonia, NUNCA el número de casa. */locAddress=[a.road,a.suburb||a.neighbourhood||a.quarter,a.city||a.town||a.village||a.municipality].filter(Boolean).join(", ");if(!addr.value&&locAddress)addr.value=locAddress;setLocStatus("<strong>Ubicación detectada:</strong> "+esc(locAddress||("coordenadas "+lat+", "+lng))+" · "+lat+", "+lng)}}).catch(()=>{clearTimeout(t);setLocStatus("<strong>Ubicación detectada:</strong> "+lat+", "+lng)})}
function locateUser(opts={}){
 if(!navigator.geolocation){setLocStatus("<span class=\"warn\">Geolocalización no disponible en este navegador.</span>");toast("Geolocalización no disponible.");return Promise.resolve(false)}
 setLocStatus("Buscando tu ubicación…");
 return new Promise(resolve=>{navigator.geolocation.getCurrentPosition(p=>{selected={lat:+p.coords.latitude.toFixed(6),lng:+p.coords.longitude.toFixed(6)};locReady=true;if(map)map.flyTo({center:[selected.lng,selected.lat],zoom:15,speed:1.1});syncLocationUI();setLocStatus("<strong>Ubicación detectada:</strong> "+selected.lat+", "+selected.lng);reverseGeocode(selected.lat,selected.lng);if(opts.openReport){if(map){let __op=false;const __openOnce=()=>{if(!__op){__op=true;openReport({});}};map.once("moveend",__openOnce);setTimeout(__openOnce,2600);}else{openReport({});}}resolve(true)},err=>{locReady=false;syncLocationUI();toast("No se pudo obtener tu ubicación automáticamente.");resolve(false)},{timeout:15000,maximumAge:30000})});
}

function saveExpedienteData(){try{localStorage.setItem(KEY_EXPEDIENTE,JSON.stringify(expediente))}catch(e){}}
function renderExpediente(){
 const st=$("expedienteStatus"),hist=$("expedienteHistory");
 if(!st)return;
 if(expediente&&(expediente.name||expediente.dob)){delete expediente.name;delete expediente.dob;saveExpedienteData()}
 if($("expContact")&&document.activeElement!==$("expContact"))$("expContact").value=expediente.contact||"";
 const _n=(expediente.history||[]).length;
 st.textContent=_n?("Expediente con "+_n+" folio"+(_n===1?"":"s")+" guardado en este dispositivo. Sin nombre ni fecha de nacimiento."):("Sin expediente en este dispositivo. Se guarda solo con folios.");
 hist.textContent="";
 const h=expediente.history||[];
 if(!h.length){const li=document.createElement("li");li.textContent="Sin folios en tu expediente todavía.";hist.appendChild(li)}
 else h.slice(0,10).forEach(f=>{const li=document.createElement("li");li.textContent="Folio "+f;hist.appendChild(li)});
}
function saveExpediente(){
 const ct=($("expContact").value||"").trim();
 expediente={contact:ct,history:expediente.history||[],updatedAt:new Date().toISOString()};
 reports.forEach(r=>{if(r.folio&&!expediente.history.includes(r.folio))expediente.history.push(r.folio)});
 saveExpedienteData();renderExpediente();
 toast("Expediente guardado solo en este dispositivo, solo con folios.");
}
function clearExpediente(){expediente={};try{localStorage.removeItem(KEY_EXPEDIENTE)}catch(e){}profile={};try{localStorage.removeItem(KEY_PROFILE)}catch(e){}renderExpediente();fillProfileFields();toast("Tu expediente se borró de este dispositivo.")}
function addFolioToExpediente(folio){expediente.history=[folio,...(expediente.history||[]).filter(f=>f!==folio)].slice(0,20);saveExpedienteData();renderExpediente()}

function openReport(pref={}){
 $("catSelect").value=pref.category||"pothole";$("descInput").value=pref.description||"";$("latInput").value=selected.lat==null?"":selected.lat;$("lngInput").value=selected.lng==null?"":selected.lng;$("addressInput").value=pref.address||locAddress||"";$("evidenceInput").value="";pendingEvidence=null;pendingEvidenceFile=null;renderPhotoPreview($("evidencePreview"),null,null);$("consentCheck").checked=false;const _pc=$("consentContactCheck");if(_pc)_pc.checked=false;const _rp=$("reportPhone");if(_rp)_rp.value="";const _ps=$("publishShared");if(_ps)_ps.checked=false;
 fillProfileFields();
 const q=$("quickSaveBtn");if(q)q.disabled=!locReady;
 updateRuco();openModal("reportModal");syncLocationUI();
}
function rucoFor(cat,priority){
 const base={risk:2,urgency:2,competence:"Municipal (DGSPM / Obras Públicas)",operability:2};
 if(cat==="water_leak"){base.risk=4;base.urgency=4;base.competence="SIAPA Tepic (Nodo 3)";base.operability=3}
 if(cat==="road_risk"){base.risk=5;base.urgency=5;base.competence="Protección Civil / Obras Públicas";base.operability=4}
 if(cat==="pothole"){base.risk=3;base.urgency=3;base.competence="Obras Públicas (Nodo 4)";base.operability=3}
 if(cat==="streetlight"||cat==="garbage"){base.competence="Servicios Públicos DGSPM (Nodo 38)"}
 if(cat==="falta_agua"){base.risk=4;base.urgency=4;base.competence="SIAPA Tepic (Nodo 3)";base.operability=3}
 if(cat==="tree"||cat==="tala"||cat==="juegos"){base.competence="Parques y Jardines — DGSPM"}
 if(cat==="semaforo"){base.competence="Movilidad — Semáforos (Ayuntamiento)"}
 if(priority==="CRITICAL"){base.risk=Math.max(base.risk,5);base.urgency=Math.max(base.urgency,5)}
 if(priority==="HIGH"){base.risk=Math.max(base.risk,4);base.urgency=Math.max(base.urgency,4)}
 return base;
}
function updateRuco(){const r=rucoFor($("catSelect").value,$("prioritySelect").value);$("rucoR").textContent=r.risk;$("rucoU").textContent=r.urgency;$("rucoC").textContent=r.competence;$("rucoO").textContent=r.operability}
function hav(a,b,c,d){const R=6371,rad=x=>x*Math.PI/180,dl=rad(c-a),dn=rad(d-b);const h=Math.sin(dl/2)**2+Math.cos(rad(a))*Math.cos(rad(c))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
function folioTimestamp(d){const p=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Mazatlan",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});const parts={};p.formatToParts(d).forEach(x=>parts[x.type]=x.value);return parts.year+parts.month+parts.day+"-"+parts.hour+parts.minute+parts.second}
function nextFolio(){const stamp=folioTimestamp(new Date());const uniq=(window.crypto&&crypto.randomUUID)?crypto.randomUUID().slice(0,8):String(Date.now()%100000000).padStart(8,"0");return{folio:"ORBE-"+stamp,internalId:"orbe-"+stamp+"-"+uniq}}
async function saveReport(quick=false){
 const cat=$("catSelect").value;
 let desc=$("descInput").value.trim();
 if(quick){if(!locReady){toast("Primero toca «Usar mi ubicación» para el reporte rápido.");return}if(desc.length<8)desc=(CATS[cat]?.label||cat)+" — reporte rápido desde mi ubicación."}
 const lat=parseFloat($("latInput").value),lng=parseFloat($("lngInput").value);
 const consent=quick?true:!!$("consentCheck").checked;
 /* Context.OS admite la acción antes de crear el reporte. */
 const dec=ContextOS.decide("reporte",{cat,desc,lat,lng,consent,quick});
 ContextOS.record("reporte",dec);
 if(dec.decision!=="ALLOW"){
  if(dec.decision==="REQUIRE_CONSENT")setState("consent");
  else if(dec.decision==="REQUIRE_CLARIFICATION")setState("clarifying");
  toast(dec.reason);
  if(dec.decision==="REQUIRE_CLARIFICATION"&&desc.length<8)$("descInput").focus();
  return;
 }
 const nm=($("reporterName")?.value||"").trim(),ct=($("reporterContact")?.value||"").trim();
 const consentPublish=!!$("publishShared")?.checked,consentContact=!!$("consentContactCheck")?.checked;
 const phoneInput=($("reportPhone")?.value||"").trim();
 if($("saveProfileCheck")?.checked&&(nm||ct)){profile={name:nm,contact:ct};saveProfileData();updateProfileUI()}
 setState("executing");
 const near=reports.find(r=>r.category===cat&&r.status!=="atendido"&&r.status!=="cerrado"&&hav(lat,lng,r.lat,r.lng)<.18);
 if(near){near.updatedAt=new Date().toISOString();if(pendingEvidence&&!near.evidence)near.evidence=pendingEvidence;near.evidenceSeal=await EvidenceOS.sealReport(near);saveReportsSafe();addFolioToExpediente(near.folio);closeModal("reportModal");renderMapData();renderTracking();setState("resolved");toast(`Tu reporte se sumó al folio ${near.folio}.`);return}
 const _f=nextFolio();const folio=_f.folio;
 const rr=rucoFor(cat,$("prioritySelect").value);
 const r={folio,internalId:_f.internalId,category:cat,description:desc,lat,lng,address:$("addressInput").value.trim(),priority:$("prioritySelect").value,status:"recibido",createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),ruco:rr,quick:!!quick,reporterName:nm||"",reporterContact:ct||"",phone:consentContact?phoneInput:"",consent:{location:true,quick:!!quick,evidence:!!pendingEvidence,publish:consentPublish,contact:consentContact,at:new Date().toISOString(),version:"2026-11-26"},evidence:pendingEvidence||null,closure:null};
 r.evidenceSeal=await EvidenceOS.sealReport(r);
 reports.unshift(r);saveReportsSafe();addFolioToExpediente(folio);if($("publishShared")?.checked)shareToBoard(r);closeModal("reportModal");renderMapData();renderTracking();setState("resolved");addContext("Territorio","reporte",folio);toast(`Reporte ${folio} creado.`);showView("tracking");
}

function evidenceFigure(ev,label){
 const fig=document.createElement("figure");
 const cap=document.createElement("figcaption");
 const strong=document.createElement("strong");strong.textContent=label;cap.appendChild(strong);
 const note=document.createElement("span");note.textContent=ev?(ev.note||"Foto guardada en este dispositivo."):"Sin foto.";cap.appendChild(note);
 if(ev&&ev.dataUrl){const img=document.createElement("img");img.src=ev.dataUrl;img.alt=label;fig.appendChild(img)}
 else{const d=document.createElement("div");d.className="no-photo";d.textContent="Sin foto.";fig.appendChild(d)}
 fig.appendChild(cap);return fig;
}
function openClosure(folio){
 const r=reports.find(x=>x.folio===folio);if(!r)return;
 closureTargetFolio=folio;closureEvidence=null;closureEvidenceFile=null;
 const inp=$("closureEvidenceInput");if(inp)inp.value="";
 renderPhotoPreview($("closureEvidencePreview"),null,null);
 const note=$("closureNoteInput");if(note)note.value=(r.closure&&r.closure.note)||"";
 const line=$("closureFolioLine");if(line)line.textContent="Reporte "+folio+" — "+(CATS[r.category]?.label||r.category);
 openModal("closureModal");
}
function confirmClosure(){
 const r=reports.find(x=>x.folio===closureTargetFolio);if(!r){closeModal("closureModal");return}
 const note=($("closureNoteInput").value||"").trim();
 r.closure={photo:closureEvidence||null,note:note,simulated:true,at:new Date().toISOString()};
 r.status="atendido";r.updatedAt=new Date().toISOString();/* Sesión 23 (M-2/U-6): la app ciudadana NUNCA llama a add-evidence. Este cierre queda SOLO local, con etiqueta SIMULADO; la evidencia real la sube la dependencia con su código. */
 saveReportsSafe();closeModal("closureModal");renderMapData();renderTracking();setState("resolved");
 toast("Cierre guardado solo en este teléfono (SIMULADO): la dependencia aún no ha confirmado el trabajo en el tablero.");
 openRating(r.folio);
}

/* ===== Sesión 21 — flujo reporte → folio → mapa → seguimiento + Tablero + Dudas ===== */
let trackingSearchQuery="",boardReports=[],boardLoaded=false;
function fechaHoraCorta(iso){try{const d=new Date(iso);if(isNaN(d))return"";return d.toLocaleDateString("es-MX",{day:"2-digit",month:"short",year:"numeric"})+" "+d.toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"})}catch(e){return""}}
function normFolio(s){return String(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"")}
function folioMatches(folio,q){const f=normFolio(folio),n=normFolio(q);return !!n&&f.includes(n)}
function modelosLinea(d){const n=(d.models||[]).length,c=d.modelsCount||n;return c===n?String(c):c+" en catálogo · "+n+" con nombre"}
function depModelsCatalogo(d){return d.modelsCount||(d.models||[]).length}
/* Sesión 23 (U-21): UNA sola fuente de verdad. Los conteos se calculan
   desde DEPENDENCIAS_TEPIC / ORBE_FICHAS_30, nunca escritos a mano en dos
   sitios (el héroe decía 39 corregidas y el Catálogo 38: el dato real es 39). */
function computeConteos(){
 const nodos=DEPENDENCIAS_TEPIC||[];
 const ver=nodos.filter(d=>d.status==="Verificado").length;
 const corr=nodos.filter(d=>d.status==="Corregido").length;
 const por=nodos.filter(d=>d.status==="Por confirmar").length;
 const modelos=nodos.reduce((a,d)=>a+(d.modelsCount||0),0);
 const nombrados=nodos.reduce((a,d)=>a+(d.models||[]).length,0);
 return{sedes:nodos.length,verificadas:ver,corregidas:corr,porConfirmar:por,modelos,nombrados};
}
function renderConteos(){
 const c=computeConteos();
 const e=$("conteoSedes");if(e)e.textContent=String(c.sedes);
 const n=$("conteoSedesNota");if(n)n.textContent="sedes listadas · "+c.verificadas+" verificada"+(c.verificadas===1?"":"s")+", "+c.corregidas+" corregidas, "+c.porConfirmar+" por confirmar · censo 42 nodos (el 39 se lista en dos sedes)";
 const m=$("conteoModelosNota");if(m)m.textContent="trámites del Catálogo Único vinculados ("+c.nombrados+" con nombre en la lista; "+c.modelos+" en los conteos del catálogo) · extracción 7 nov 2026";
 const cn=$("conteoNodos");if(cn)cn.textContent=String(c.sedes);
 const cnn=$("conteoNodosNota");if(cnn)cnn.textContent="Nodos en Tepic ("+c.verificadas+" Verificado · "+c.corregidas+" Corregidos · "+c.porConfirmar+" Por confirmar)";
}
function renderFichasConteos(){
 /* Sesión 23 (U-21): conteos de fichas calculados desde ORBE_FICHAS_30.
    M2 y E2 pasan a "por confirmar" mientras su nota diga "no publicable":
    ya no se muestran como verificadas (verificadas: 0 de 30). */
 const f=ORBE_FICHAS_30||[];
 const ver=f.filter(x=>x.estado==="verificada").length;
 const par=f.filter(x=>x.estado==="parcial").length;
 const por=f.filter(x=>x.estado==="por confirmar").length;
 const set=(id,v)=>{const el=$(id);if(el)el.textContent=String(v)};
 set("fichasVerificadasCount",ver);set("fichasParcialCount",par);set("fichasPorConfirmarCount",por);
}
function focusReportOnMap(r){showView("map");if(r.lat&&r.lng){selected={lat:r.lat,lng:r.lng};renderMapData()}if(map)setTimeout(()=>{try{map.easeTo({center:[r.lng,r.lat],zoom:15})}catch(e){}},150);toast("Reporte "+r.folio+" en el mapa.")}
function wireFolioSearch(){
 const inp=$("folioSearchInput");if(!inp)return;
 inp.addEventListener("input",()=>{trackingSearchQuery=inp.value;renderTracking()});
 const btn=$("folioSearchBtn");if(btn)btn.addEventListener("click",async()=>{
  const q=(trackingSearchQuery||"").trim();if(!q)return;
  const local=reports.find(r=>folioMatches(r.folio,q));
  if(local){const el=document.getElementById("track-"+local.folio);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});return}
  const shared=await fetchSharedByFolio(q);
  if(shared){cacheSharedReport(shared);renderTracking();toast("Reporte "+shared.folio+" encontrado en el tablero compartido.")}
  else toast("No hay un reporte con ese folio en este teléfono ni en el tablero compartido.");
 });
}
async function fetchSharedByFolio(q){try{const folio=String(q||"").trim().toUpperCase();if(!folio)return null;const res=await fetch("/.netlify/functions/get-report?folio="+encodeURIComponent(folio));if(!res.ok)return null;const j=await res.json();return j&&j.report?j.report:null}catch(e){return null}}
function cacheSharedReport(sr){
 if(!sr||!sr.folio)return null;
 let r=reports.find(x=>x.folio===sr.folio);if(r)return r;
 const SERVICE_TO_CAT={bache:"pothole",agua:"water_leak",luminaria:"streetlight",basura:"garbage",drenaje:"drainage",riesgo_vial:"road_risk",parques:"tree"};
 r={folio:sr.folio,internalId:sr.id||("shared-"+sr.folio),category:SERVICE_TO_CAT[sr.service]||"road_risk",description:sr.description||"",lat:sr.lat,lng:sr.lng,address:sr.address||"",priority:"MEDIUM",status:sr.status||"recibido",sealValid:sr.sealValid,createdAt:sr.createdAt||new Date().toISOString(),updatedAt:sr.updatedAt||sr.createdAt||new Date().toISOString(),ruco:{risk:2,urgency:2,competence:sr.dependencia||"Por definir",operability:2},shared:true,sharedId:sr.id||null,evidence:sr.photoUrl?{dataUrl:sr.photoUrl,note:"Foto del tablero compartido.",stored:"shared"}:null,closure:null,rating:sr.rating?{stars:sr.rating.stars,comment:sr.rating.comment||"",at:sr.rating.at||""}:null};
 reports.unshift(r);saveReportsSafe();return r;
}
async function shareToBoard(r){
 /* Sesión 23 (M-2/U-6, P-1): el servidor responde {ok, report, authorCode}.
    El folio COMPARTIDO lo manda el servidor: el folio local de nextFolio()
    solo vale para borradores nunca compartidos. Sin 200 no se cambia nada. */
 const consentPublish=!!(r.consent&&r.consent.publish);
 const consentContact=!!(r.consent&&r.consent.contact);
 try{
  const res=await fetch("/.netlify/functions/create-report",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({service:CAT_SERVICE[r.category]||"riesgo_vial",description:r.description,lat:r.lat,lng:r.lng,address:r.address,reporterName:consentPublish?(r.reporterName||""):"",photoDataUrl:r.evidence&&r.evidence.dataUrl?r.evidence.dataUrl:null,consentPublish,consentContact,phone:consentContact?(r.phone||""):null})});
  if(!res.ok){let msg="HTTP "+res.status;try{const ej=await res.json();if(ej&&ej.error)msg=ej.error}catch(e){}throw new Error(msg)}
  const j=await res.json();
  if(!j||!j.report||!j.report.id||!j.report.folio)throw new Error("El tablero no devolvió folio del servidor.");
  const folioLocal=r.folio;
  r.sharedId=j.report.id;r.folio=j.report.folio;
  if(j.report.status)r.status=j.report.status;
  r.shared=true;r.updatedAt=new Date().toISOString();
  if(folioLocal!==r.folio){expediente.history=(expediente.history||[]).filter(f=>f!==folioLocal);addFolioToExpediente(r.folio)}
  saveReportsSafe();renderTracking();
  if(j.authorCode){authorCodes[r.folio]=j.authorCode;showAuthorCodeConstancia(r)}
  else toast("Publicado en el tablero compartido: "+r.folio+".");
 }catch(e){toast("No se pudo publicar en el tablero compartido ("+(e&&e.message?e.message:"sin conexión")+"): tu reporte quedó guardado solo en este teléfono con el folio "+r.folio+".")}
}
function showAuthorCodeConstancia(r){
 const code=authorCodes[r.folio];if(!code)return;
 const fl=$("authorCodeFolioLine");if(fl)fl.textContent="Folio del tablero: "+r.folio+" · Estado: "+statusLabel(r.status);
 const cv=$("authorCodeValue");if(cv)cv.textContent=code;
 openModal("authorCodeModal");
}
async function postRatingToBoard(r,authorCode){
 /* Sesión 23 (M-2/U-6): camino A de add-rating. Manda afterPhotoDataUrl
    (la foto del después = foto de cierre) + Authorization Bearer con el
    código de autor. Devuelve true solo con 200; el estado local NO cambia
    hasta entonces (lo hace quien llama). */
 if(!r.sharedId||!r.rating)return false;
 const afterPhoto=r.closure&&r.closure.photo&&r.closure.photo.dataUrl?r.closure.photo.dataUrl:null;
 if(!afterPhoto){toast("Para calificar un reporte publicado necesitas la foto del después: primero marca el cierre con su foto.");return false}
 try{
  const res=await fetch("/.netlify/functions/add-rating",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+authorCode},body:JSON.stringify({id:r.sharedId,stars:r.rating.stars,comment:r.rating.comment||"",afterPhotoDataUrl:afterPhoto})});
  if(!res.ok){let msg="HTTP "+res.status;try{const ej=await res.json();if(ej&&ej.error)msg=ej.error}catch(e){}toast("El tablero no aceptó la calificación ("+msg+"). Tu calificación quedó guardada solo en este teléfono.");return false}
  return true;
 }catch(e){toast("Sin conexión al tablero: tu calificación quedó guardada solo en este teléfono.");return false}
}
function openCodeAction(action,folio){
 const r=reports.find(x=>x.folio===folio);if(!r)return;
 codeActionPending={action,folio};
 const t=$("codeActionTitle");
 if(t)t.textContent=action==="delete"?"Borrar mi reporte":"Marcar como no atendido";
 const fl=$("codeActionFolioLine");if(fl)fl.textContent="Reporte "+folio+" — "+(CATS[r.category]?.label||r.category);
 const d=$("codeActionDesc");
 if(d)d.textContent=action==="delete"?"Se borra tu reporte publicado del tablero (fotos incluidas). Esta acción no se puede deshacer.":"Se avisa al tablero que el trabajo no se hizo. Solo puedes hacerlo antes de calificar y con tu código de autor.";
 const inp=$("codeActionInput");if(inp){inp.value=authorCodes[folio]||"";setTimeout(()=>inp.focus(),50)}
 openModal("codeActionModal");
}
async function confirmCodeAction(){
 if(!codeActionPending)return;
 const folio=codeActionPending.folio,action=codeActionPending.action;
 const r=reports.find(x=>x.folio===folio);if(!r){closeModal("codeActionModal");return}
 const code=($("codeActionInput").value||"").trim();
 if(!code){toast("Escribe tu código de autor.");return}
 if(action==="no_atendido"){
  if(r.rating){toast("Este reporte ya fue calificado: ya no se puede marcar como no atendido.");return}
  /* Camino B de add-rating, solo antes de calificar. Sin 200 no cambia nada. */
  try{
   const res=await fetch("/.netlify/functions/add-rating",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+code},body:JSON.stringify({id:r.sharedId,folio:r.folio,noAtendido:true})});
   if(!res.ok){let msg="HTTP "+res.status;try{const ej=await res.json();if(ej&&ej.error)msg=ej.error}catch(e){}toast("El tablero no aceptó el marcaje ("+msg+").");return}
  }catch(e){toast("Sin conexión al tablero: el marcaje no se envió.");return}
  r.status="no_atendido";r.updatedAt=new Date().toISOString();saveReportsSafe();closeModal("codeActionModal");renderTracking();renderMapData();
  toast("Reporte "+folio+" marcado como No atendido en el tablero.");
  return;
 }
 if(action==="delete"){
  try{
   const res=await fetch("/.netlify/functions/delete-report",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+code},body:JSON.stringify({folio:r.folio})});
   if(!res.ok){let msg="HTTP "+res.status;try{const ej=await res.json();if(ej&&ej.error)msg=ej.error}catch(e){}toast("El tablero no aceptó el borrado ("+msg+").");return}
  }catch(e){toast("Sin conexión al tablero: el borrado no se envió.");return}
  delete authorCodes[folio];
  reports=reports.filter(x=>x.folio!==folio);saveReportsSafe();closeModal("codeActionModal");renderTracking();renderMapData();
  toast("Reporte "+folio+" borrado del tablero.");
 }
}
function markNoAtendido(folio,btn){
 const r=reports.find(x=>x.folio===folio);if(!r)return;
 if(r.rating){toast("Este reporte ya fue calificado: ya no se puede marcar como no atendido.");return}
 if(!r.sharedId){
  /* Solo en este teléfono: marcaje local con doble toque. */
  if(!btn.dataset.armed){btn.dataset.armed="1";btn.textContent="Toca de nuevo para confirmar: no se hizo";setTimeout(()=>{if(btn){btn.dataset.armed="";btn.textContent="No se hizo el trabajo"}},4000);return}
  r.status="no_atendido";r.updatedAt=new Date().toISOString();saveReportsSafe();renderTracking();renderMapData();
  toast("Reporte "+folio+" marcado como No atendido en este teléfono.");
  return;
 }
 openCodeAction("no_atendido",folio);
}
function deleteOwnReport(folio,btn){
 const r=reports.find(x=>x.folio===folio);if(!r)return;
 if(!r.sharedId){
  if(!btn||!btn.dataset.armed){if(btn){btn.dataset.armed="1";btn.textContent="Toca de nuevo para borrar de este teléfono";setTimeout(()=>{if(btn){btn.dataset.armed="";btn.textContent="Borrar mi reporte"}},4000)}return}
  reports=reports.filter(x=>x.folio!==folio);saveReportsSafe();renderTracking();renderMapData();toast("Reporte "+folio+" borrado de este teléfono.");return;
 }
 openCodeAction("delete",folio);
}
function wireBoardFilters(){
 const sf=$("boardServiceFilter"),tf=$("boardStatusFilter");
 if(sf)sf.addEventListener("change",renderBoard);
 if(tf)tf.addEventListener("change",renderBoard);
 const rb=$("boardRefreshBtn");if(rb)rb.addEventListener("click",()=>loadBoard(true));
}
function wireExtraButtons(){
 const gd=$("goDoubtsBtn");if(gd)gd.addEventListener("click",()=>showView("doubts"));
}
async function loadBoard(force){
 const host=$("boardList");if(!host)return;
 if(boardLoaded&&!force){renderBoard();return}
 host.textContent="";
 const loading=document.createElement("div");loading.className="card empty";loading.textContent="Cargando tablero compartido…";host.appendChild(loading);
 try{
  const res=await fetch("/.netlify/functions/list-reports?limit=50");
  if(!res.ok)throw new Error("HTTP "+res.status);
  const j=await res.json();boardReports=(j&&j.reports)||[];boardLoaded=true;renderBoard();
 }catch(e){
  host.textContent="";
  const d=document.createElement("div");d.className="card empty";
  d.textContent="No se pudo cargar el tablero compartido (sin conexión o funciones no desplegadas). Los reportes de este teléfono siguen en Seguimiento.";
  host.appendChild(d);
 }
}
function sealText(sealValid){if(sealValid===true)return"Sello del servidor: Verificado.";if(sealValid===false)return"Sello del servidor: No verificado (el sello no coincide).";return"Sello: No verificado (sin sello)."}
async function reportAbuse(sr){
 const reason=window.prompt("¿Por qué reportas este contenido? (opcional)","")||"";
 try{await fetch("/.netlify/functions/report-abuse",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({folio:sr.folio,reason})})}catch(e){}
 toast("Gracias: tu reporte de contenido quedó registrado para revisión.");
}
function renderBoard(){
 const host=$("boardList");if(!host)return;host.textContent="";
 const sf=($("boardServiceFilter")&&$("boardServiceFilter").value)||"";
 const tf=($("boardStatusFilter")&&$("boardStatusFilter").value)||"";
 const list=boardReports.filter(r=>(!sf||r.service===sf)&&(!tf||r.status===tf));
 if(!list.length){const d=document.createElement("div");d.className="card empty";d.textContent="No hay reportes en el tablero compartido con esos filtros.";host.appendChild(d);return}
 list.forEach(sr=>{
  const d=document.createElement("article");d.className="card track-card";
  const a=document.createElement("div"),b=document.createElement("div");
  const h=document.createElement("h3");h.textContent=((CATS[{bache:"pothole",agua:"water_leak",luminaria:"streetlight",basura:"garbage",drenaje:"drainage",riesgo_vial:"road_risk",parques:"tree"}[sr.service]]||{}).label||sr.service)+" · "+(sr.folio||sr.id);a.appendChild(h);
  const p=document.createElement("p");p.textContent=sr.description||"";a.appendChild(p);
  const p2=document.createElement("p");p2.textContent=(sr.address||"Ubicación georreferenciada")+" · "+fechaHoraCorta(sr.createdAt)+" · Estado: "+statusLabel(sr.status)+" · Destino: "+(sr.dependencia||"Por definir");a.appendChild(p2);
  const origin=document.createElement("p");origin.textContent="Origen: En el tablero compartido";a.appendChild(origin);
  const seal=document.createElement("p");seal.textContent=sealText(sr.sealValid);a.appendChild(seal);
  if(sr.photoUrl){const img=document.createElement("img");img.src=sr.photoUrl;img.alt="Evidencia del reporte "+(sr.folio||"");img.style.cssText="max-width:100%;border-radius:10px;margin-top:8px";a.appendChild(img)}
  if(sr.rating&&sr.rating.stars){const rl=document.createElement("p");rl.className="rating-line";rl.textContent="★".repeat(sr.rating.stars)+"☆".repeat(5-sr.rating.stars)+" Calificación ciudadana: "+sr.rating.stars+" de 5.";a.appendChild(rl)}
  const btn=document.createElement("button");btn.className="ghost";btn.type="button";btn.textContent="Ver en mapa";btn.onclick=()=>{const r=cacheSharedReport(sr);if(r)focusReportOnMap(r)};b.appendChild(btn);
  const det=document.createElement("button");det.className="ghost";det.type="button";det.style.marginTop="8px";det.textContent="Ver detalle";det.onclick=()=>openBoardDetail(sr);b.appendChild(det);
  const abuse=document.createElement("button");abuse.className="ghost";abuse.type="button";abuse.style.marginTop="8px";abuse.textContent="Reportar contenido inapropiado";abuse.onclick=()=>reportAbuse(sr);b.appendChild(abuse);
  d.append(a,b);host.appendChild(d);
 });
}
function openBoardDetail(sr,opts){
 const r=cacheSharedReport(sr);if(!r)return;
 $("capEyebrow").textContent="Tablero compartido · "+(sr.folio||sr.id);
 $("capTitle").textContent=(CATS[r.category]?.label||sr.service)+" — "+statusLabel(sr.status);
 const body=$("capBody");body.textContent="";
 const d=document.createElement("div");d.className="capability-result";
 const p=document.createElement("p");p.textContent=(sr.description||"")+" — "+(sr.address||"Ubicación georreferenciada")+" · "+fechaHoraCorta(sr.createdAt)+" · Destino: "+(sr.dependencia||"Por definir");
 d.appendChild(p);body.appendChild(d);
 if(sr.photoUrl){const img=document.createElement("img");img.src=sr.photoUrl;img.alt="Evidencia";img.style.cssText="max-width:100%;border-radius:10px";body.appendChild(img)}
 const seal=document.createElement("p");seal.className="capability-note";seal.textContent=sealText(sr.sealValid);body.appendChild(seal);
 if(sr.history&&sr.history.length){const hh=document.createElement("h4");hh.textContent="Historial público";hh.style.marginTop="12px";body.appendChild(hh);sr.history.forEach(h=>{const hp=document.createElement("p");hp.className="capability-note";hp.textContent=fechaHoraCorta(h.at)+" · "+(h.from||"")+" → "+(h.to||"")+" ("+(h.actor||"")+")";body.appendChild(hp)})}
 const note=document.createElement("p");note.className="capability-note";note.textContent="Prototipo independiente: este reporte es ciudadano y no es un canal oficial de gobierno. La calificación cierra el reporte como Cerrado.";body.appendChild(note);
 if(!opts||!opts.readOnly){const cal=document.createElement("button");cal.className="primary";cal.type="button";cal.textContent="Calificar el trabajo";cal.style.marginTop="8px";cal.onclick=()=>{closeModal("capabilityModal");openRating(r.folio)};body.appendChild(cal)}
 else{const ro=document.createElement("p");ro.className="capability-note";ro.textContent="Vista de solo lectura por folio compartido.";body.appendChild(ro)}
 try{history.replaceState(null,"","#reporte="+encodeURIComponent(sr.folio))}catch(e){}
 openModal("capabilityModal");
}
async function renderDudas(){
 const host=$("dudasList");if(!host)return;host.textContent="";
 let data=null;
 try{const res=await fetch("dudas-ciudadanas.json");if(res.ok)data=await res.json()}catch(e){} if(!data)data=window.DUDAS_SEED||null;
 const dudas=(data&&data.dudas)||[];
 const cnt=$("dudasCount");if(cnt)cnt.textContent=dudas.length+" duda"+(dudas.length===1?"":"s")+" registrada"+(dudas.length===1?"":"s")+" · "+dudas.filter(x=>x.estado==="verificada").length+" verificada"+(dudas.filter(x=>x.estado==="verificada").length===1?"":"s")+".";
 if(!dudas.length){
  const d=document.createElement("div");d.className="card empty";
  d.textContent="Todavía no hay dudas registradas. Cuando se recojan comentarios de Facebook (SIAPA Tepic y otras dependencias), aparecerán aquí con su frase exacta, su enlace y su fecha. Nada se responde en nombre de ORBE sin voto de Miguel.";
  host.appendChild(d);return;
 }
 dudas.forEach(du=>{
  const card=document.createElement("article");card.className="card track-card";
  const a=document.createElement("div");
  const q=document.createElement("blockquote");q.style.cssText="margin:0 0 8px;font-size:1rem;line-height:1.5";q.textContent="«"+du.frase+"»";a.appendChild(q);
  const meta=document.createElement("p");meta.textContent="Fuente: ";const link=document.createElement("a");link.href=du.fuente_url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Comentario en Facebook";meta.appendChild(link);meta.appendChild(document.createTextNode(" · "+fechaHoraCorta(du.fecha)+" · "+(du.fuente_pagina||"Facebook")));a.appendChild(meta);
  const st=document.createElement("p");st.innerHTML="";const badge=document.createElement("span");badge.className="badge "+(du.estado==="verificada"?"badge--verificado":"badge--confirmar");badge.textContent=du.estado==="verificada"?"VERIFICADA":"POR CONFIRMAR";st.appendChild(badge);a.appendChild(st);
  if(du.estado==="verificada"&&du.respuesta){const rp=document.createElement("p");rp.textContent="Respuesta: "+du.respuesta;a.appendChild(rp);const rf=document.createElement("p");rf.className="hint";rf.textContent="Fuente oficial: "+(du.respuesta_fuente||"")+(du.respuesta_fecha?" · "+du.respuesta_fecha:"");a.appendChild(rf)}
  else{const rp=document.createElement("p");rp.textContent="Sin respuesta verificada todavía. No se inventa la respuesta: se marca POR CONFIRMAR hasta verificarla con fuente oficial.";a.appendChild(rp)}
  card.appendChild(a);host.appendChild(card);
 });
}

function renderTracking(){
 const host=$("trackingList");if(!host)return;host.textContent="";
 const _q=normFolio(trackingSearchQuery);
 const list=_q?reports.filter(r=>folioMatches(r.folio,_q)):reports;
 if(!list.length){const d=document.createElement("div");d.className="card empty";d.textContent=_q?("No hay un reporte con ese folio en este teléfono. Prueba el botón «Buscar folio» para buscarlo en el tablero compartido."):("Todavía no hay reportes.");host.appendChild(d);
  if(_q){const vb=document.createElement("button");vb.className="ghost";vb.type="button";vb.textContent="Ver todos";vb.style.marginTop="10px";vb.onclick=()=>{trackingSearchQuery="";const inp=$("folioSearchInput");if(inp)inp.value="";renderTracking()};host.appendChild(vb)}
  return}
 const vb=document.createElement("button");vb.className="ghost";vb.type="button";vb.textContent="Verificar cadena de evidencia";vb.style.marginBottom="12px";vb.onclick=async()=>{const v=await EvidenceOS.verifyChain();if(!v.ok){toast("Cadena rota en el eslabón "+(v.brokenAt+1)+" de "+v.checked+".");return}toast(v.checked?("Cadena verificada: "+v.checked+" sellos locales."):("No verificado: no hay sellos en este dispositivo."))};host.appendChild(vb);
 list.forEach(r=>{const d=document.createElement("article");d.className="card track-card";d.id="track-"+r.folio;const a=document.createElement("div"),b=document.createElement("div");
 const h=document.createElement("h3");h.textContent=`${CATS[r.category]?.label||r.category} · ${r.folio}`;a.appendChild(h);
 const p=document.createElement("p");p.textContent=r.description;a.appendChild(p);
 const p2=document.createElement("p");p2.textContent=`${r.address||"Ubicación georreferenciada"} · ${fechaHoraCorta(r.createdAt)} · Estado: ${statusLabel(r.status)} · Destino: ${ROUTING[r.category]||((r.ruco&&r.ruco.competence)||"Municipal")}`;a.appendChild(p2);
 const origin=document.createElement("p");origin.textContent=r.sharedId?"Origen: En el tablero compartido":"Origen: Solo en este teléfono";a.appendChild(origin);
 const stp=document.createElement("p");stp.textContent="Paso "+reportStep(r)+" de 6: "+REPORT_STEPS[reportStep(r)-1][1];a.appendChild(stp);
 const seal=document.createElement("p");seal.className="seal-line";
 if(r.sharedId&&r.sealValid!==undefined){seal.textContent=sealText(r.sealValid)}
 else seal.textContent=r.evidenceSeal&&r.evidenceSeal.hash?("Sello local Evidence.OS: "+r.evidenceSeal.hash.slice(0,12)+"… · SHA-256 · solo en este dispositivo, no es verificación del servidor."):("Sello: No verificado (sin sello en este dispositivo).");
 a.appendChild(seal);
 if(r.evidence||r.closure){
  const pair=document.createElement("div");pair.className="evidence-pair";
  pair.appendChild(evidenceFigure(r.evidence||null,"Antes — evidencia del ciudadano"));
  pair.appendChild(evidenceFigure(r.closure?r.closure.photo:null,"Después — evidencia de cierre (simulación)"));
  a.appendChild(pair);
 }
 if(r.closure&&r.closure.simulated){const sim=document.createElement("p");const sb=document.createElement("span");sb.className="sim-badge";sb.textContent="SIMULADO — solo en este teléfono, ninguna dependencia hizo este trabajo";sim.appendChild(sb);a.appendChild(sim)}
 if(r.rating){const rl=document.createElement("p");rl.className="rating-line";const rs=document.createElement("span");rs.className="stars";rs.textContent="★".repeat(r.rating.stars)+"☆".repeat(5-r.rating.stars);rl.appendChild(rs);rl.appendChild(document.createTextNode(" Calificación ciudadana: "+r.rating.stars+" de 5."));a.appendChild(rl)}
 const pr=document.createElement("div");pr.className="progress";const i=document.createElement("i");i.style.width=progress(r.status)+"%";pr.appendChild(i);a.appendChild(pr);
 const btn=document.createElement("button");btn.className="ghost";btn.type="button";btn.textContent="Ver en mapa";btn.onclick=()=>focusReportOnMap(r);b.appendChild(btn);
 const closeBtn=document.createElement("button");closeBtn.className="gold";closeBtn.type="button";closeBtn.style.marginTop="8px";closeBtn.textContent=r.closure?"Editar cierre (simulación)":"Simular cierre por dependencia";closeBtn.onclick=()=>openClosure(r.folio);b.appendChild(closeBtn);
 if(r.status==="atendido"||r.status==="cerrado"||r.status==="resolved"||r.status==="closed"){const rateBtn=document.createElement("button");rateBtn.className="primary";rateBtn.type="button";rateBtn.style.marginTop="8px";rateBtn.textContent=r.rating?"⭐ Editar calificación":"⭐ Calificar el trabajo";rateBtn.onclick=()=>openRating(r.folio);b.appendChild(rateBtn)}
 const naBtn=document.createElement("button");naBtn.className="ghost";naBtn.type="button";naBtn.style.marginTop="8px";naBtn.textContent="No se hizo el trabajo";naBtn.onclick=()=>markNoAtendido(r.folio,naBtn);b.appendChild(naBtn);
 const delBtn=document.createElement("button");delBtn.className="ghost";delBtn.type="button";delBtn.style.marginTop="8px";delBtn.textContent="Borrar mi reporte";delBtn.onclick=()=>deleteOwnReport(r.folio,delBtn);b.appendChild(delBtn);
 d.append(a,b);host.appendChild(d);
 })
}
function statusLabel(s){return ORBE_REPORT_STATES[s]||({received:"Recibido",validating:"Recibido",assigned:"Derivado",in_progress:"En proceso",waiting:"En proceso",resolved:"Atendido — pendiente de calificación",closed:"Cerrado"})[s]||s}
const REPORT_STEPS=[["Recibido","Recibido — tu reporte tiene folio"],["Derivado","Derivado a la dependencia que le toca"],["En proceso","En proceso por la dependencia"],["Atendido","Atendido — pendiente de tu calificación"],["Cerrado","Cerrado — calificado por el ciudadano"],["No atendido","No atendido — la dependencia no hizo el trabajo"]];
function reportStep(r){if(r.status==="no_atendido")return 6;if(r.rating||r.status==="cerrado"||r.status==="closed")return 5;if(r.closure||r.status==="atendido"||r.status==="resolved")return 4;if(r.status==="en_proceso"||r.status==="in_progress"||r.status==="waiting")return 3;if(r.status==="derivado"||r.status==="assigned")return 2;return 1}
function statusGroup(s){if(["atendido","cerrado","resolved","closed"].includes(s))return "resolved";if(["en_proceso","derivado","in_progress","waiting","assigned"].includes(s))return "progress";return "pending"}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
window.orbeOpenReport=function(folio){showView("tracking");setTimeout(()=>{const el=document.getElementById("track-"+folio);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})},150)};
function progress(s){return({recibido:15,derivado:35,en_proceso:60,atendido:85,cerrado:100,no_atendido:100,received:15,validating:30,assigned:35,in_progress:60,waiting:70,resolved:85,closed:100})[s]||10}
function badgeClass(p){return p==="CRITICAL"?"badge badge--critical":p==="HIGH"?"badge badge--high":p==="MEDIUM"?"badge badge--medium":"badge badge--low"}

function buildInteropPayload(r){
 const cat=CATS[r.category]||{};
 /* Sesión 23 (U-26): sin sello válido, sin GPS real o sin dependencia
    confirmada por el servidor, el paquete es "borrador no probatorio".
    Nunca se exporta "sin sello" como valor válido ni señales locales. */
 const conSello=!!(r.evidenceSeal&&r.evidenceSeal.hash);
 const conGps=Number.isFinite(r.lat)&&Number.isFinite(r.lng);
 const probatorio=conSello&&conGps&&!!r.sharedId;
 return {
  formato:probatorio?"ATDT / Open311 — intercambio":"ATDT / Open311 — borrador no probatorio",
  folio:r.folio,
  categoria:cat.label||r.category,
  dominio:cat.domain||"",
  descripcion:r.description||"",
  coordenadas:{latitud:r.lat,longitud:r.lng},
  direccion:r.address||"",
  fecha_hora_iso:r.createdAt||new Date().toISOString(),
  estado:statusLabel(r.status),
  prioridad:r.priority||"",
  dependencia_destino_propuesta:(r.ruco&&r.ruco.competence)||"Por definir",
  sello_evidence_os:conSello?r.evidenceSeal.hash:null,
  nota_probatoria:probatorio?"":"Borrador no probatorio: falta sello válido, GPS real o publicación en el tablero compartido."
 };
}
function renderInterop(){
 const sel=$("interopSelect");const r=reports.find(x=>x.folio===(sel&&sel.value))||reports[0];
 if(!r){$("interopJson").textContent="No hay reportes todavía.";return}
 $("interopJson").textContent=JSON.stringify(buildInteropPayload(r),null,2);
}
function openInterop(){
 const sel=$("interopSelect");sel.textContent="";
 reports.forEach(r=>{const o=document.createElement("option");o.value=r.folio;o.textContent=r.folio+" — "+(CATS[r.category]?.label||r.category);sel.appendChild(o)});
 sel.onchange=renderInterop;renderInterop();openModal("interopModal");
}

function initFilters(){
 const fh=$("filters");fh.textContent="";Object.entries(CATS).forEach(([k,v])=>{const b=document.createElement("button");b.className="filter";b.type="button";b.textContent=v.label;b.onclick=()=>{activeCat=activeCat===k?null:k;document.querySelectorAll("#filters .filter").forEach(x=>x.classList.toggle("active",x===b&&activeCat===k));renderMapData()};fh.appendChild(b)});
 const cs=$("catSelect");cs.textContent="";Object.entries(CATS).forEach(([k,v])=>{const o=document.createElement("option");o.value=k;o.textContent=v.label;cs.appendChild(o)});
 document.querySelectorAll("#statusFilters .filter").forEach(b=>{b.addEventListener("click",()=>{statusFilter=b.dataset.status;document.querySelectorAll("#statusFilters .filter").forEach(x=>x.classList.toggle("active",x===b));renderMapData()})});
 document.querySelectorAll("#depScopeFilters .filter").forEach(b=>{b.addEventListener("click",()=>{depScopeFilter=b.dataset.depScope;document.querySelectorAll("#depScopeFilters .filter").forEach(x=>x.classList.toggle("active",x===b));renderMapData()})});
}

let ratingTargetFolio=null,ratingStars=0;
function starsText(n){return n?("★".repeat(n)+"☆".repeat(5-n)+" — "+n+" de 5 estrellas"):"Sin calificación todavía."}
function renderStars(){document.querySelectorAll("#ratingStars .star-btn").forEach(b=>{const n=+b.dataset.stars;b.setAttribute("aria-pressed",n<=ratingStars?"true":"false");b.style.color=n<=ratingStars?"#ffc700":"#8a9aa5"});const t=$("ratingStarsText");if(t)t.textContent=starsText(ratingStars)}
function openRating(folio){const r=reports.find(x=>x.folio===folio);if(!r)return;ratingTargetFolio=folio;ratingStars=(r.rating&&r.rating.stars)||0;const c=$("ratingComment");if(c)c.value=(r.rating&&r.rating.comment)||"";const rc=$("ratingAuthorCode");if(rc)rc.value=authorCodes[folio]||"";const line=$("ratingFolioLine");if(line)line.textContent="Reporte "+folio;renderStars();openModal("ratingModal")}
async function saveRating(){
 const r=reports.find(x=>x.folio===ratingTargetFolio);if(!r){closeModal("ratingModal");return}
 if(!ratingStars){toast("Elige de 1 a 5 estrellas.");return}
 const comment=($("ratingComment").value||"").trim();
 if(r.sharedId){
  /* Reporte publicado: la calificación exige el código de autor y la foto
     del después, y solo se marca cerrado con el 200 del servidor. */
  const code=($("ratingAuthorCode")?$("ratingAuthorCode").value:"").trim();
  if(!code){toast("Escribe tu código de autor (el que recibiste al publicar) para calificar este reporte.");return}
  if(!r.closure||!r.closure.photo||!r.closure.photo.dataUrl){toast("Para calificar un reporte publicado necesitas la foto del después: primero marca el cierre con su foto.");return}
  const pending={stars:ratingStars,comment,at:new Date().toISOString()};
  const ok=await postRatingToBoard(Object.assign({},r,{rating:pending}),code);
  if(!ok)return;
  r.rating=pending;r.status="cerrado";r.updatedAt=new Date().toISOString();
  saveReportsSafe();closeModal("ratingModal");renderTracking();
  toast("Calificación enviada al tablero: "+ratingStars+" de 5 estrellas. Reporte cerrado.");
  return;
 }
 r.rating={stars:ratingStars,comment,at:new Date().toISOString()};r.status="cerrado";saveReportsSafe();closeModal("ratingModal");renderTracking();toast("Calificación guardada: "+ratingStars+" de 5 estrellas.");
}

function speak(text){try{if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="es-MX";window.speechSynthesis.speak(u)}catch(e){}}
function voiceAvailable(){return !!(window.SpeechRecognition||window.webkitSpeechRecognition)}
let voiceNoticeShown=false;
function startVoice(target){
 if(!voiceAvailable()){toast("La voz no está disponible en este navegador o dispositivo (por ejemplo, en iPhone o Safari). Puedes escribir arriba.");const inp=$("orbeInput");if(inp)inp.focus();return}
 /* Sesión 23 (B-6): aviso visible ANTES de usar la voz: qué se manda y a
    quién. La primera vez solo se muestra el aviso; el segundo toque escucha. */
 if(!voiceNoticeShown){
  voiceNoticeShown=true;
  const vs=$("voiceStatus");
  if(vs)vs.textContent="Aviso de voz: al tocar el micrófono, tu audio se envía al reconocimiento de voz de tu navegador o dispositivo (según el navegador, a Google o a Apple) para convertirlo en texto. ORBE no guarda el audio. Toca de nuevo el micrófono para hablar.";
  toast("Aviso de voz: tu audio se envía al reconocimiento de voz de tu navegador o dispositivo para convertirlo en texto. ORBE no guarda el audio. Toca de nuevo para hablar.");
  return;
 }
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 const rec=new SR();rec.lang="es-MX";rec.interimResults=false;
 rec.onstart=()=>{setState("listening");const b=$("voiceHeroBtn");if(b)b.setAttribute("aria-pressed","true")};
 rec.onerror=()=>{setState("idle");const b=$("voiceHeroBtn");if(b)b.setAttribute("aria-pressed","false");toast("No se pudo escuchar tu voz. Inténtalo de nuevo o escribe tu mensaje.")};
 rec.onend=()=>{if(state==="listening")setState("idle");const b=$("voiceHeroBtn");if(b)b.setAttribute("aria-pressed","false")};
 rec.onresult=e=>{const text=e.results[0][0].transcript;
  if(target==="desc"){const d=$("descInput");if(d){d.value=(d.value?d.value+" ":"")+text;d.focus()}return}
  $("orbeInput").value=text;handleOrbe(text)};
 try{rec.start()}catch(e){}
}
function initVoice(){
 $("micBtn").onclick=()=>startVoice("orbe");
 const hero=$("voiceHeroBtn");if(hero)hero.onclick=()=>{startVoice("orbe");speak("Hola, soy marIA. Pregúntame por una dependencia, su horario, un trámite del Catálogo (extracción 7 nov 2026) o reporta un problema.")};
 const inc=$("inclusionVoiceBtn");if(inc)inc.onclick=()=>startVoice("orbe");
 const spk=$("inclusionSpeakBtn");if(spk)spk.onclick=()=>speak("Hola, soy marIA, tu asistente de Nayarit Digital. Aquí están las dependencias de Tepic con sus horarios corregidos y los 322 trámites del Catálogo Único (extracción del 7 de noviembre de 2026, desactualizada).");
 const dict=$("dictDescBtn");if(dict)dict.onclick=()=>startVoice("desc");
 if(!voiceAvailable()){const vs=$("voiceStatus");if(vs)vs.textContent="La voz no está disponible en este navegador o dispositivo (por ejemplo, en iPhone o Safari). Escribe tu mensaje arriba o toca los botones grandes."}
}

function updateOfflineNote(){const n=$("mapOfflineNote");if(n)n.hidden=navigator.onLine!==false}
window.addEventListener("online",updateOfflineNote);window.addEventListener("offline",updateOfflineNote);
window.addEventListener("hashchange",()=>{if((location.hash||"").indexOf("#reporte=")===0)openSharedReportRoute()});

/* Eventos UI */
document.querySelectorAll(".nav-btn").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-cap]").forEach(b=>b.addEventListener("click",()=>routeCapability(b.dataset.cap)));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModal(m.id)}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){document.querySelectorAll(".modal.open").forEach(m=>closeModal(m.id));$("mapPanel").classList.remove("open");$("panelBtn").setAttribute("aria-expanded","false")}});
$("sendBtn").addEventListener("click",()=>handleOrbe($("orbeInput").value));
$("orbeInput").addEventListener("keydown",e=>{if(e.key==="Enter")handleOrbe($("orbeInput").value)});
$("saveReport").addEventListener("click",()=>saveReport(false));
$("catSelect").addEventListener("change",updateRuco);$("prioritySelect").addEventListener("change",updateRuco);

$("evidenceInput").addEventListener("change",()=>{
 const f=$("evidenceInput").files&&$("evidenceInput").files[0];
 if(!f){pendingEvidence=null;pendingEvidenceFile=null;renderPhotoPreview($("evidencePreview"),null,null);return}
 pendingEvidenceFile=f;downscalePhoto(f).then(ev=>{pendingEvidence=ev;renderPhotoPreview($("evidencePreview"),ev,f)});
});
$("closureEvidenceInput").addEventListener("change",()=>{
 const f=$("closureEvidenceInput").files&&$("closureEvidenceInput").files[0];
 if(!f){closureEvidence=null;closureEvidenceFile=null;renderPhotoPreview($("closureEvidencePreview"),null,null);return}
 closureEvidenceFile=f;downscalePhoto(f).then(ev=>{closureEvidence=ev;renderPhotoPreview($("closureEvidencePreview"),ev,f)});
});
$("confirmClosureBtn").addEventListener("click",confirmClosure);
$("locateBtn").addEventListener("click",()=>locateUser());
$("fitTepicBtn").addEventListener("click",()=>{if(map)map.flyTo({center:TEPIC_CENTER,zoom:12.6})});
$("fitMexicoBtn").addEventListener("click",()=>{if(map)map.flyTo({center:MEXICO_CENTER,zoom:5,speed:1.1})});
$("toggleDepsBtn").addEventListener("click",()=>{depsVisible=!depsVisible;const ld=$("layerDeps");if(ld)ld.checked=depsVisible;updateDepsBtnUI();renderMapData()});
$("styleCycleBtn").addEventListener("click",cycleMapStyle);
$("reportHereBtn").addEventListener("click",()=>openReport());
$("useLocationBtn").addEventListener("click",()=>locateUser());
$("pickOnMapBtn").addEventListener("click",()=>{pickOnMap=true;closeModal("reportModal");showView("map");toast("Toca el punto exacto en el mapa.")});
$("quickSaveBtn").addEventListener("click",()=>saveReport(true));
$("hereBtnHome").addEventListener("click",()=>{locateUser({openReport:true})});
$("showDepsOnHomeMapBtn").addEventListener("click",()=>{depsVisible=true;updateDepsBtnUI();renderMapData();if(map)map.flyTo({center:TEPIC_CENTER,zoom:13});toast("Dependencias activas en el mapa. Toca cualquier punto para ver su horario corregido.")});
$("featuredDepBtn").addEventListener("click",()=>focusDepOnMap("N27",false));
$("goCatalogQuickBtn").addEventListener("click",()=>routeCapability("catalog"));
$("openCatalogFromCenterBtn").addEventListener("click",()=>routeCapability("catalog"));
$("cardGoCatalogBtn").addEventListener("click",()=>routeCapability("catalog"));

$("clearProfileBtn").addEventListener("click",clearProfile);
$("clearProfileHomeBtn").addEventListener("click",clearProfile);
$("saveExpedienteBtn").addEventListener("click",saveExpediente);
$("clearExpedienteBtn").addEventListener("click",clearExpediente);
$("fallbackReport").addEventListener("click",()=>openReport());
$("panelBtn").addEventListener("click",()=>{const open=$("mapPanel").classList.toggle("open");$("panelBtn").setAttribute("aria-expanded",String(open))});
$("closePanel").addEventListener("click",()=>{$("mapPanel").classList.remove("open");$("panelBtn").setAttribute("aria-expanded","false")});
$("heatBtn").addEventListener("click",()=>setHeat(!heat));
$("interopBtn").addEventListener("click",openInterop);
$("interopCopyBtn").addEventListener("click",()=>{const t=$("interopJson").textContent;try{const ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand("copy");document.body.removeChild(ta);toast("Formato de intercambio copiado.")}catch(e){}});
$("interopDownloadBtn").addEventListener("click",()=>{const r=reports.find(x=>x.folio===$("interopSelect").value)||reports[0];if(!r)return;const blob=new Blob([JSON.stringify(buildInteropPayload(r),null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=(r.folio||"orbe")+"-interop.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)});

$("layerDeps").addEventListener("change",e=>{depsVisible=e.target.checked;updateDepsBtnUI();renderMapData()});
$("layerHeat").addEventListener("change",e=>setHeat(e.target.checked));
$("layerReports").addEventListener("change",e=>{reportsVisible=e.target.checked;renderMapData()});
$("layerResolved").addEventListener("change",e=>{showResolved=e.target.checked;renderMapData()});
$("retryMap").addEventListener("click",()=>location.reload());
$("fabOrbe").addEventListener("click",()=>{showView("home");startVoice("orbe")});
$("featuredBtn").addEventListener("click",()=>showView("tracking"));

/* Pestañas del panel lateral del Mapa Vivo */
$("tabBtnDeps").addEventListener("click",()=>{
 $("tabBtnDeps").classList.add("active");$("tabBtnIncidents").classList.remove("active");
 $("subpanelDeps").hidden=false;$("subpanelIncidents").hidden=true;
});
$("tabBtnIncidents").addEventListener("click",()=>{
 $("tabBtnIncidents").classList.add("active");$("tabBtnDeps").classList.remove("active");
 $("subpanelIncidents").hidden=false;$("subpanelDeps").hidden=true;
});

/* Buscador flotante en el Mapa Vivo */
$("mapDepSearch").addEventListener("input",e=>{
 mapSearchQuery=e.target.value;
 renderMapData();
});

/* Buscador y filtros del Explorador del Catálogo 322 */
$("catalogSearchInput").addEventListener("input",e=>{
 catalogSearchQuery=e.target.value;
 renderCatalogExplorer();
});
document.querySelectorAll("#catalogLevelPills .pill").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("#catalogLevelPills .pill").forEach(x=>x.classList.toggle("active",x===b));
 catalogLevelFilter=b.dataset.level;
 try{localStorage.setItem("orbe.v05.catalogLevel",catalogLevelFilter)}catch(e){}
 renderCatalogExplorer();
}));

document.querySelectorAll("[data-say]").forEach(b=>b.addEventListener("click",()=>{$("orbeInput").value=b.dataset.say;handleOrbe(b.dataset.say)}));
document.querySelectorAll("[data-cat]").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("[data-cat]").forEach(x=>x.classList.toggle("active",x===b));
 const cat=b.dataset.cat;
 if(cat==="procedures"){catalogTopicFilter="all";routeCapability("catalog");return}
 if(cat==="health"){catalogTopicFilter="health";showView("services");renderCatalogExplorer();setTimeout(()=>{const el=$("catalogExplorerSection");if(el)el.scrollIntoView({behavior:"smooth"})},120);return}
 if(cat==="payments")routeCapability("payments");
 if(cat==="support")routeCapability("support");
}));
document.querySelectorAll("[data-topic]").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("[data-topic]").forEach(x=>x.classList.toggle("active",x===b));
 catalogTopicFilter=b.dataset.topic;
 showView("services");renderCatalogExplorer();
 setTimeout(()=>{const el=$("catalogExplorerSection");if(el)el.scrollIntoView({behavior:"smooth"})},120);
}));
document.querySelectorAll("[data-action='nearby']").forEach(b=>b.addEventListener("click",()=>{showView("map");locateUser()}));
document.querySelectorAll("[data-service-filter]").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("[data-service-filter]").forEach(x=>x.classList.toggle("active",x===b));
 const f=b.dataset.serviceFilter;
 document.querySelectorAll(".service-card").forEach(c=>{c.style.display=(f==="all"||c.dataset.service===f||(f==="procedures"&&c.dataset.service==="territory"))?"":"none"});
}));

function openTriage(){const f=$("triageForm");if(f)f.reset();const r=$("triageResult");r.hidden=true;r.textContent="";openModal("triageModal")}
function runTriage(){
 const motivo=(document.querySelector("input[name='triageMotivo']:checked")||{}).value;
 const urgencia=(document.querySelector("input[name='triageUrgencia']:checked")||{}).value;
 if(!motivo){toast("Primero elige qué te pasa.");return}
 const r=$("triageResult");r.hidden=false;
 if(urgencia==="emergencia"){
  r.innerHTML="<strong>Orientación: busca ayuda urgente ahora.</strong> Si es una emergencia, llama al 911 o acude de inmediato a urgencias.";
 }else{
  r.innerHTML="<strong>Lo que te proponemos:</strong> orientación en primera línea y que una persona te atienda, sin diagnóstico clínico automático.";
 }
}
document.querySelectorAll(".go-map-btn").forEach(b=>b.addEventListener("click",()=>showView("map")));
$("triageSimBtn").addEventListener("click",openTriage);
document.querySelectorAll("#ratingStars .star-btn").forEach(b=>b.addEventListener("click",()=>{ratingStars=+b.dataset.stars;renderStars()}));
$("saveRatingBtn").addEventListener("click",saveRating);
$("codeActionConfirmBtn").addEventListener("click",confirmCodeAction);
$("authorCodeCopyBtn").addEventListener("click",()=>{const v=$("authorCodeValue").textContent;try{if(navigator.clipboard)navigator.clipboard.writeText(v);toast("Código copiado.")}catch(e){toast("Copia el código a mano: "+v)}});
$("escudoVerifyBtn").addEventListener("click",runVerificacion); /* Sesión 23 (U-32): cableado en la inicialización, fuera de rec.onerror. */
$("inclusionPhotoBtn").addEventListener("click",()=>openReport());
$("inclusionHereBtn").addEventListener("click",()=>locateUser({openReport:true}));
$("triageResultBtn").addEventListener("click",runTriage);


/* ===== v0.7 — Fichas prioritarias 30 (10 municipales · 10 estatales · 10 federales) =====
   Borrador para revisión de Miguel (seleccion-30-fichas-10-10-10-2026-11-10.md).
   Estados: verificada (método Sesión 04, no publicable como está) · parcial · por confirmar. */
const ORBE_FICHAS_30=[
 {id:"M1",nombre:"Licencia de Funcionamiento",nivel:"Municipal",dep:"DIDECO (nodo 26)",estado:"parcial",nota:"Requisitos, 5 dictámenes previos, plazo hasta 25 días hábiles, costo por giro en UMA 2026. Faltan ventanilla, teléfono directo y formato."},
 {id:"M2",nombre:"Aviso de Anuncios Publicitarios",nivel:"Municipal",dep:"DGDUE (nodo 24)",estado:"por confirmar",nota:"5 días hábiles, 4 requisitos. Método Sesión 04, no publicable como está: pasa a por confirmar hasta verificar ventanilla y formato."},
 {id:"M3",nombre:"Licencia Única de Construcción",nivel:"Municipal",dep:"DGDUE (nodo 24)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"M4",nombre:"Pago y consulta de impuesto predial",nivel:"Municipal",dep:"Tesorería Municipal (nodo 2)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"M5",nombre:"Pago de multas de tránsito",nivel:"Municipal",dep:"Tesorería Municipal (nodo 2)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"M6",nombre:"Refrendo de licencias de funcionamiento",nivel:"Municipal",dep:"Tesorería Municipal (nodo 2)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"M7",nombre:"Pago y aclaración de recibo de agua",nivel:"Municipal",dep:"SIAPA Tepic (nodo 3)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"M8",nombre:"Constancia de No Adeudo",nivel:"Municipal",dep:"Tesorería Municipal (nodo 2)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"M9",nombre:"Protección Civil — visto bueno",nivel:"Municipal",dep:"Protección Civil",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"M10",nombre:"Constancia de Residencia / Vecindad",nivel:"Municipal",dep:"Ayuntamiento de Tepic",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"E1",nombre:"Copia certificada de acta (nacimiento, matrimonio, defunción)",nivel:"Estatal",dep:"Registro Civil estatal (nodos 5 y 10)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"E2",nombre:"Aclaración Administrativa de Actas",nivel:"Estatal",dep:"Registro Civil estatal (nodo 10)",estado:"por confirmar",nota:"Método Sesión 04. El nombre NO existe así en ventanilla en Nayarit (es rectificación/modificación/nulidad): por confirmar hasta verificar el nombre local."},
 {id:"E3",nombre:"Catastro",nivel:"Estatal",dep:"Catastro estatal (nodo 7)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"E4",nombre:"Registro Público de la Propiedad",nivel:"Estatal",dep:"RPPC (nodo 21)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"E5",nombre:"Licencia para Conducir y placas",nivel:"Estatal",dep:"SEMOVI (nodo 8)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"E6",nombre:"Constancia de No Antecedentes Penales",nivel:"Estatal",dep:"Fiscalía General (nodo 11)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"E7",nombre:"Título profesional / RVOE",nivel:"Estatal",dep:"SEPEN (nodo 23A/B)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"E8",nombre:"Registro de fierro (ganadero)",nivel:"Estatal",dep:"Desarrollo Rural estatal — autoridad por confirmar",estado:"por confirmar",nota:"Autoridad por confirmar. Por verificar en campo (Tanda 5)."},
 {id:"E9",nombre:"Movilización de ganado / arete SINIIGA",nivel:"Estatal",dep:"Desarrollo Rural estatal — autoridad por confirmar",estado:"por confirmar",nota:"Autoridad por confirmar. Por verificar en campo (Tanda 5)."},
 {id:"E10",nombre:"Afiliación al Servicio de Salud",nivel:"Estatal",dep:"Servicios de Salud de Nayarit (nodo 27)",estado:"por confirmar",nota:"Por verificar en campo (Tanda 5)."},
 {id:"F1",nombre:"CURP — obtener y consultar",nivel:"Federal",dep:"RENAPO",estado:"por confirmar",nota:"Se verifica contra portal .gob.mx (no está en el Catálogo Único)."},
 {id:"F2",nombre:"RFC — inscripción",nivel:"Federal",dep:"SAT",estado:"por confirmar",nota:"Se verifica contra portal .gob.mx (no está en el Catálogo Único)."},
 {id:"F3",nombre:"e.firma",nivel:"Federal",dep:"SAT",estado:"por confirmar",nota:"Se verifica contra portal .gob.mx (no está en el Catálogo Único)."},
 {id:"F4",nombre:"NSS — alta y consulta",nivel:"Federal",dep:"IMSS",estado:"por confirmar",nota:"Se verifica contra portal .gob.mx (no está en el Catálogo Único)."},
 {id:"F5",nombre:"Pasaporte",nivel:"Federal",dep:"SRE",estado:"por confirmar",nota:"Se verifica contra portal .gob.mx (no está en el Catálogo Único)."},
 {id:"F6",nombre:"Credencial para votar (INE)",nivel:"Federal",dep:"INE (nodo 20)",estado:"por confirmar",nota:"Nodo verificado (único del censo); la ficha está por confirmar."},
 {id:"F7",nombre:"CFE — contrato y alta de servicio",nivel:"Federal",dep:"CFE (nodo 16)",estado:"por confirmar",nota:"Nodo verificado (071, 24 h); la ficha está por confirmar."},
 {id:"F8",nombre:"INFONAVIT — estado de cuenta y crédito",nivel:"Federal",dep:"INFONAVIT",estado:"por confirmar",nota:"Se verifica contra portal .gob.mx (no está en el Catálogo Único)."},
 {id:"F9",nombre:"Becas Benito Juárez",nivel:"Federal",dep:"Coordinación Nacional de Becas",estado:"por confirmar",nota:"Se verifica contra portal .gob.mx (no está en el Catálogo Único)."},
 {id:"F10",nombre:"Apoyos SADER (agricultura)",nivel:"Federal",dep:"SADER",estado:"por confirmar",nota:"Se verifica contra portal .gob.mx (no está en el Catálogo Único)."}
];
function fichaEstadoLabel(e){return e==="verificada"?"✓ Verificada (método Sesión 04)":e==="parcial"?"◐ Parcialmente verificada":"○ Por confirmar";}
function renderFichas30(){
 const host=$("fichas30Grid");if(!host)return;host.textContent="";
 ["Municipal","Estatal","Federal"].forEach(function(nivel){
  const h=document.createElement("h4");h.textContent=nivel+" (10)";h.style.margin="14px 0 6px";host.appendChild(h);
  ORBE_FICHAS_30.filter(function(f){return f.nivel===nivel}).forEach(function(f){
   const d=document.createElement("div");d.className="capability-result";
   const t=document.createElement("h4");t.textContent=f.id+" · "+f.nombre+" — "+fichaEstadoLabel(f.estado);d.appendChild(t);
   const p=document.createElement("p");p.textContent=f.dep+". "+f.nota;d.appendChild(p);host.appendChild(d);
  });
 });
}
/* ===== v0.7 — Escudo ORBE: índice de soberanía en vivo (Lente ORBE) ===== */
function orbeIndexInput(){
 const ver=ORBE_FICHAS_30.filter(function(f){return f.estado==="verificada"}).length;
 const nodos=DEPENDENCIAS_TEPIC||[];
 const conf=nodos.filter(function(d){return d.status==="Verificado"||d.status==="Corregido"}).length;
 return {
  fichasVerificadas:{verificadas:ver,total:ORBE_FICHAS_30.length,nota:"M2 y E2 pasaron a por confirmar (Sesión 23): su nota dice no publicable y el nombre de E2 no existe así en ventanilla; solo la Licencia de Funcionamiento está parcialmente verificada."},
  nodosConfirmados:{confirmados:conf,total:nodos.length,nota:"Nodos con estado Verificado o Corregido en el censo del 10 nov 2026."},
  reportesConSello:{conSello:reports.filter(r=>r.evidenceSeal&&r.evidenceSeal.hash).length,total:reports.length,nota:"Sin reportes DEMO desde Sesión 23: el total es de reportes reales de este teléfono; los nuevos llevan sello local."},
  catalogoVigente:{extraccion:"2026-11-07",bloqueado:true},
  honestidadDemo:{todoSimuladoMarcado:true},
  licenciaPublicada:{publicada:false}
 };
}
function renderEscudo(){
 if(typeof OrbeCodeLens==="undefined")return;
 const r=OrbeCodeLens.calculateSovereigntyIndex(orbeIndexInput());
 const s=$("escudoScore");if(s)s.textContent=(r.score===null?"—":r.score);
 const n=$("escudoNote");
 if(n)n.textContent="Índice de soberanía calculado en vivo por Lente ORBE · cobertura "+r.coverage+" · Catálogo bloqueado (403) y licencia aún no publicada en el repo.";
}
function runVerificacion(){
 if(typeof OrbeCodeLens==="undefined")return;
 const host=$("escudoFindings");if(!host)return;host.textContent="";
 const findings=[];
 findings.push.apply(findings,OrbeCodeLens.validateCatalogCompliance({total:322,nodes:(DEPENDENCIAS_TEPIC||[]).map(function(d){return{id:d.id,name:d.name,modelsCount:d.modelsCount,models:d.models,address:d.address,phone:d.phone,hours:d.hours}})}));
 findings.push.apply(findings,OrbeCodeLens.detectTemporalAnomalies([{kind:"catalogo",id:"Catálogo Único",extractionDate:"2026-11-07",bloqueado:true,updatedAt:"2026-11-07"}],new Date()));
 (DEPENDENCIAS_TEPIC||[]).forEach(function(d){
  if(typeof d.lat==="number"&&typeof d.lng==="number"){
   findings.push.apply(findings,OrbeCodeLens.validateExtraRules({coordinate:{lat:d.lat,lon:d.lng,entity:"pin "+d.id+" ("+d.name+")"}}));
  }
 });
 findings.push.apply(findings,OrbeCodeLens.validateExtraRules({conflictoLegal:{tramite:"Licencia de Funcionamiento",normaA:{texto:"Licencia de Funcionamiento gratuita",cita:"Reglamento Municipal de Desarrollo Económico (edición sin fecha)"},normaB:{texto:"Costo por giro en UMA; UMA 2026 = $117.31 (INEGI)",cita:"Ley de Ingresos 2026 del Municipio de Tepic, Art. 31"}}}));
 const errs=findings.filter(function(f){return f.severity==="ERROR"}).length;
 const warns=findings.filter(function(f){return f.severity==="WARNING"}).length;
 const head=document.createElement("div");head.className="capability-result";
 const ht=document.createElement("h4");ht.textContent="Verificación Lente ORBE — "+findings.length+" hallazgos ("+errs+" errores, "+warns+" advertencias)";head.appendChild(ht);
 const hp=document.createElement("p");hp.textContent="Calculado en vivo sobre los "+(DEPENDENCIAS_TEPIC||[]).length+" nodos del archivo, el catálogo y el conflicto legal de la Licencia. Un hallazgo no es una acusación: es lo que hay que corregir o verificar.";head.appendChild(hp);host.appendChild(head);
 findings.forEach(function(f){
  const d=document.createElement("div");d.className="capability-result";
  const t=document.createElement("h4");t.textContent="["+f.severity+"] "+f.rule+" — "+f.entity;d.appendChild(t);
  const p=document.createElement("p");p.textContent="Encontrado: "+f.found+". Esperado: "+f.expected+". Evidencia: "+f.evidence+" Acción: "+f.suggestedAction;d.appendChild(p);host.appendChild(d);
 });
 renderEscudo();
}
/* Sesión 23 (U-22): ruta compartible por folio: #reporte=<folio> o
   /orbe/reporte/<folio>, con vista de solo lectura del reporte. */
function openSharedReportRoute(){
 let folio="";
 const m=window.location.pathname.match(/\/orbe\/reporte\/([^/?#]+)/);
 if(m)folio=decodeURIComponent(m[1]);
 if(!folio){const hm=window.location.hash.match(/#reporte=([^&]+)/);if(hm)folio=decodeURIComponent(hm[1])}
 if(!folio)return;
 fetchSharedByFolio(folio).then(sr=>{
  if(!sr){toast("No hay un reporte publicado con el folio "+folio+".");return}
  showView("board");openBoardDetail(sr,{readOnly:true});
 }).catch(()=>{});
}
initFilters();renderStateFlow();renderContext();renderTracking();renderPanel();renderMapDepsPanel();renderCatalogExplorer();renderConteos();renderEscudo();renderFichas30();renderFichasConteos();initMap();dockMap("home");setTimeout(()=>{if(map)map.resize()},120);initVoice();fillProfileFields();renderExpediente();wireFolioSearch();wireBoardFilters();wireExtraButtons();renderDudas();openSharedReportRoute();updateOfflineNote();setState("idle");
})();
