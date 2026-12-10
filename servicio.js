const STORAGE_KEY = 'servicio_kinesiologia_el_buen_estar';

const form = document.getElementById('servicio-form');
const inputPaciente = document.getElementById('paciente');
const inputNombrePaciente = document.getElementById('nombre-paciente');
const inputFechaHoraTurno = document.getElementById('fecha-hora-turno');
const tablaBody = document.getElementById('tabla-servicios-body');
const estadoVacio = document.getElementById('estado-vacio');
const contadorTurnos = document.getElementById('contador-turnos');

let turnos = [];

function cargarTurnos() {
  const datosGuardados = localStorage.getItem(STORAGE_KEY);
  if (datosGuardados) {
    try {
      turnos = JSON.parse(datosGuardados);
    } catch (error) {
      console.error('Error al leer los datos de localStorage:', error);
      turnos = [];
    }
  }
}

function guardarTurnos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(turnos));
}

function formatearFechaHora(valorDatetime) {
  if (!valorDatetime) return '';
  const fecha = new Date(valorDatetime);
  if (Number.isNaN(fecha.getTime())) return valorDatetime;

  return fecha.toLocaleString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }) + ' hs';
}

function actualizarContador() {
  const total = turnos.length;
  contadorTurnos.textContent = total === 1 ? '1 turno' : `${total} turnos`;
}

function renderizarTabla() {
  tablaBody.innerHTML = '';
  actualizarContador();

  if (turnos.length === 0) {
    estadoVacio.classList.remove('hidden');
    return;
  }

  estadoVacio.classList.add('hidden');

  turnos.forEach((turno) => {
    const fila = document.createElement('tr');

    const celdaPaciente = document.createElement('td');
    celdaPaciente.textContent = turno.paciente;

    const celdaNombre = document.createElement('td');
    celdaNombre.textContent = turno.nombrePaciente;

    const celdaFechaHora = document.createElement('td');
    celdaFechaHora.textContent = formatearFechaHora(turno.fechaHoraTurno);

    const celdaAcciones = document.createElement('td');
    const btnEliminar = document.createElement('button');
    btnEliminar.type = 'button';
    btnEliminar.className = 'btn-delete';
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', () => eliminarTurno(turno.id));

    celdaAcciones.appendChild(btnEliminar);

    fila.appendChild(celdaPaciente);
    fila.appendChild(celdaNombre);
    fila.appendChild(celdaFechaHora);
    fila.appendChild(celdaAcciones);

    tablaBody.appendChild(fila);
  });
}

function agregarTurno(evento) {
  evento.preventDefault();

  const paciente = inputPaciente.value.trim();
  const nombrePaciente = inputNombrePaciente.value.trim();
  const fechaHoraTurno = inputFechaHoraTurno.value;

  if (!paciente || !nombrePaciente || !fechaHoraTurno) return;

  const nuevoTurno = {
    id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
    paciente,
    nombrePaciente,
    fechaHoraTurno
  };

  turnos.push(nuevoTurno);
  guardarTurnos();
  renderizarTabla();

  form.reset();
  inputPaciente.focus();
}

function eliminarTurno(id) {
  turnos = turnos.filter((turno) => turno.id !== id);
  guardarTurnos();
  renderizarTabla();
}

document.addEventListener('DOMContentLoaded', () => {
  cargarTurnos();
  renderizarTabla();
  form.addEventListener('submit', agregarTurno);
});