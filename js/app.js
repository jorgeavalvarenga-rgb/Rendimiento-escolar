// Dashboard de Rendimiento Escolar - Lógica Principal

// ============================================
// 1. DATOS JSON - Base de datos de alumnos
// ============================================
const alumnos = [
  { nombre: "Juan García", nota: 7.5 },
  { nombre: "Ana López", nota: 9.2 },
  { nombre: "Carlos Martínez", nota: 6.8 },
  { nombre: "María González", nota: 8.5 },
  { nombre: "Pedro Rodríguez", nota: 5.5 },
  { nombre: "Laura Sánchez", nota: 9.0 },
  { nombre: "Miguel Fernández", nota: 7.2 },
  { nombre: "Elena Díaz", nota: 8.8 },
  { nombre: "Roberto Pérez", nota: 6.0 },
  { nombre: "Sandra Morales", nota: 8.2 }
];

// ============================================
// 2. VARIABLES DE CONTROL
// ============================================
let estadisticas = {};
let printBtn = document.getElementById('printBtn');

// ============================================
// 3. INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  console.log("Dashboard inicializado");
  
  calcularEstadisticas();
  renderizarEstadisticas();
  renderizarGraficos();
  renderizarTabla();
  renderizarAnalisis();
  
  // Event Listener para imprimir
  printBtn.addEventListener('click', () => {
    console.log("Generando PDF...");
    window.print();
  });
});

// ============================================
// 4. PROCESAMIENTO DE DATOS
// ============================================

/**
 * Calcula todas las estadísticas necesarias
 */
function calcularEstadisticas() {
  // Total de alumnos
  estadisticas.total = alumnos.length;
  
  // Promedio general usando reduce
  estadisticas.promedio = alumnos.reduce((sum, alumno) => sum + alumno.nota, 0) / estadisticas.total;
  
  // Mejor alumno
  estadisticas.mejorAlumno = alumnos.reduce((max, alumno) => 
    alumno.nota > max.nota ? alumno : max
  );
  
  // Peor alumno
  estadisticas.peorAlumno = alumnos.reduce((min, alumno) => 
    alumno.nota < min.nota ? alumno : min
  );
  
  // Alumnos aprobados (nota >= 6)
  estadisticas.aprobados = alumnos.filter(a => a.nota >= 6).length;
  estadisticas.reprobados = estadisticas.total - estadisticas.aprobados;
  
  // Porcentajes
  estadisticas.porcentajeAprobados = (estadisticas.aprobados / estadisticas.total * 100).toFixed(1);
  estadisticas.porcentajeReprobados = (estadisticas.reprobados / estadisticas.total * 100).toFixed(1);
  
  // Desviación estándar
  const media = estadisticas.promedio;
  const varianza = alumnos.reduce((sum, alumno) => sum + Math.pow(alumno.nota - media, 2), 0) / estadisticas.total;
  estadisticas.desviacion = Math.sqrt(varianza).toFixed(2);
  
  // Mediana
  const notasOrdenadas = [...alumnos].sort((a, b) => a.nota - b.nota).map(a => a.nota);
  if (estadisticas.total % 2 === 0) {
    estadisticas.mediana = ((notasOrdenadas[estadisticas.total / 2 - 1] + notasOrdenadas[estadisticas.total / 2]) / 2).toFixed(2);
  } else {
    estadisticas.mediana = notasOrdenadas[Math.floor(estadisticas.total / 2)].toFixed(2);
  }
  
  // Distribución por rango
  estadisticas.rango = {
    excelente: alumnos.filter(a => a.nota >= 9).length,      // 9.0-10.0
    muy_bueno: alumnos.filter(a => a.nota >= 8 && a.nota < 9).length,    // 8.0-8.9
    bueno: alumnos.filter(a => a.nota >= 7 && a.nota < 8).length,        // 7.0-7.9
    regular: alumnos.filter(a => a.nota >= 6 && a.nota < 7).length,      // 6.0-6.9
    insuficiente: alumnos.filter(a => a.nota < 6).length      // 0.0-5.9
  };
  
  console.log("Estadísticas calculadas:", estadisticas);
}

// ============================================
// 5. RENDERIZACIÓN EN EL DOM
// ============================================

/**
 * Renderiza las tarjetas de estadísticas principales
 */
function renderizarEstadisticas() {
  document.getElementById('totalAlumnos').textContent = estadisticas.total;
  document.getElementById('promedioGeneral').textContent = estadisticas.promedio.toFixed(2);
  document.getElementById('mejorAlumno').textContent = estadisticas.mejorAlumno.nombre;
  document.getElementById('peorAlumno').textContent = estadisticas.peorAlumno.nombre;
}

/**
 * Renderiza los gráficos (barras verticales y distribución)
 */
function renderizarGraficos() {
  renderizarGraficosBarras();
  renderizarDistribución();
}

/**
 * Renderiza el gráfico de barras verticales
 */
function renderizarGraficosBarras() {
  const container = document.getElementById('chartBarrasVertical');
  container.innerHTML = '';
  
  // Encontrar la nota máxima para escalar
  const notaMaxima = Math.max(...alumnos.map(a => a.nota));
  
  alumnos.forEach(alumno => {
    const porcentajeAltura = (alumno.nota / 10) * 100;
    const barra = document.createElement('div');
    barra.className = 'barra';
    barra.style.height = porcentajeAltura + '%';
    barra.innerHTML = `
      ${alumno.nota.toFixed(1)}
      <div class="barra-label">${alumno.nombre.split(' ')[0]}</div>
    `;
    
    // Efecto hover interactivo
    barra.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-4px)';
    });
    
    barra.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
    
    container.appendChild(barra);
  });
}

/**
 * Renderiza la distribución de calificaciones
 */
function renderizarDistribución() {
  const container = document.getElementById('distributionChart');
  container.innerHTML = '';
  
  const rangos = [
    { título: 'Excelente', rango: '9.0-10.0', valor: estadisticas.rango.excelente, color: '#38a169' },
    { título: 'Muy Bueno', rango: '8.0-8.9', valor: estadisticas.rango.muy_bueno, color: '#3182ce' },
    { título: 'Bueno', rango: '7.0-7.9', valor: estadisticas.rango.bueno, color: '#ecc94b' },
    { título: 'Regular', rango: '6.0-6.9', valor: estadisticas.rango.regular, color: '#f6ad55' },
    { título: 'Insuficiente', rango: '0.0-5.9', valor: estadisticas.rango.insuficiente, color: '#e53e3e' }
  ];
  
  rangos.forEach(rango => {
    const porcentaje = (rango.valor / estadisticas.total * 100).toFixed(1);
    
    const cajaRango = document.createElement('div');
    cajaRango.className = 'range-box';
    cajaRango.style.borderColor = rango.color;
    
    cajaRango.innerHTML = `
      <div class="range-title">${rango.título}</div>
      <div class="range-value" style="color: ${rango.color};">${rango.valor}</div>
      <div class="range-percent">${porcentaje}%</div>
      <div style="font-size: 0.75rem; color: #718096; margin-top: 6px;">${rango.rango}</div>
    `;
    
    container.appendChild(cajaRango);
  });
}

/**
 * Renderiza la tabla detallada de alumnos
 */
function renderizarTabla() {
  const tbody = document.getElementById('studentsTableBody');
  tbody.innerHTML = '';
  
  // Ordenar alumnos por nota descendente
  const alumnosOrdenados = [...alumnos].sort((a, b) => b.nota - a.nota);
  
  alumnosOrdenados.forEach((alumno, index) => {
    const porcentaje = ((alumno.nota / 10) * 100).toFixed(0);
    const estado = alumno.nota >= 6 ? 'Aprobado' : 'Reprobado';
    const statusClass = alumno.nota >= 6 ? 'status-aprobado' : 'status-reprobado';
    
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td class="student-number">${index + 1}</td>
      <td class="student-name">${alumno.nombre}</td>
      <td class="student-grade">${alumno.nota.toFixed(2)}</td>
      <td><span class="status-badge ${statusClass}">${estado}</span></td>
      <td>
        <div class="percentage-bar">
          <div class="percentage-fill" style="width: ${porcentaje}%"></div>
        </div>
        ${porcentaje}%
      </td>
    `;
    
    tbody.appendChild(fila);
  });
}

/**
 * Renderiza la sección de análisis
 */
function renderizarAnalisis() {
  document.getElementById('aprobados').textContent = estadisticas.aprobados;
  document.getElementById('aprobadosPercent').textContent = estadisticas.porcentajeAprobados + '%';
  
  document.getElementById('reprobados').textContent = estadisticas.reprobados;
  document.getElementById('reprobadosPercent').textContent = estadisticas.porcentajeReprobados + '%';
  
  document.getElementById('desviacion').textContent = estadisticas.desviacion;
  document.getElementById('mediana').textContent = estadisticas.mediana;
}

// ============================================
// 6. FUNCIONES AUXILIARES
// ============================================

/**
 * Formatea un número a dos decimales
 */
function formatoDos(valor) {
  return parseFloat(valor).toFixed(2);
}

/**
 * Obtiene el color según la nota
 */
function obtenerColorNota(nota) {
  if (nota >= 9) return '#38a169';      // Verde - Excelente
  if (nota >= 8) return '#3182ce';      // Azul - Muy Bueno
  if (nota >= 7) return '#ecc94b';      // Amarillo - Bueno
  if (nota >= 6) return '#f6ad55';      // Naranja - Regular
  return '#e53e3e';                     // Rojo - Insuficiente
}

// ============================================
// 7. LOG INICIAL
// ============================================
console.log('Dashboard de Rendimiento Escolar cargado correctamente');
console.log('Total de alumnos:', alumnos.length);
console.log('Datos de alumnos:', alumnos);
