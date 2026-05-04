/**
 * script.js — Validación manual de formulario
 *
 * CONCEPTOS CLAVE:
 * ─────────────────────────────────────────────────────────────
 * ¿Qué es un evento?
 *   Un evento es una señal que el navegador genera cuando algo
 *   ocurre: el usuario escribe, hace clic, envía un formulario,
 *   mueve el mouse, etc. Nosotros "escuchamos" esos eventos con
 *   addEventListener(tipo, función) y ejecutamos código en respuesta.
 *
 * ¿Qué es la validación manual?
 *   En lugar de depender del navegador (atributos required, pattern…),
 *   nosotros mismos comprobamos las reglas en JavaScript, mostramos
 *   mensajes personalizados y decidimos si el formulario puede enviarse.
 * ─────────────────────────────────────────────────────────────
 */

/* ── Selección de elementos del DOM ──────────────────────── */
const form          = document.getElementById('registro-form');

const campoNombre   = document.getElementById('nombre');
const campoCorreo   = document.getElementById('correo');
const campoPass     = document.getElementById('contrasena');
const campoTel      = document.getElementById('telefono');

const errorNombre   = document.getElementById('error-nombre');
const errorCorreo   = document.getElementById('error-correo');
const errorPass     = document.getElementById('error-contrasena');
const errorTel      = document.getElementById('error-telefono');

const btnTogglePass = document.getElementById('toggle-password');
const iconEye       = document.getElementById('icon-eye');
const iconEyeOff    = document.getElementById('icon-eye-off');


/* ══════════════════════════════════════════════════════════
   FUNCIONES DE UTILIDAD
   ══════════════════════════════════════════════════════════ */

/**
 * Muestra un mensaje de error debajo del campo indicado.
 * @param {HTMLElement} inputEl  - El <input> que falló.
 * @param {HTMLElement} errorEl  - El <span> donde se mostrará el mensaje.
 * @param {string}      mensaje  - Texto del error.
 */
function mostrarError(inputEl, errorEl, mensaje) {
  errorEl.textContent = mensaje;
  errorEl.classList.add('is-visible');

  inputEl.classList.add('is-invalid');
  inputEl.classList.remove('is-valid');

  // Accesibilidad: indica al lector de pantalla que el campo es inválido
  inputEl.setAttribute('aria-invalid', 'true');
}

/**
 * Limpia el error de un campo y lo marca como válido.
 * @param {HTMLElement} inputEl - El <input> correcto.
 * @param {HTMLElement} errorEl - El <span> de error a limpiar.
 */
function limpiarError(inputEl, errorEl) {
  errorEl.textContent = '';
  errorEl.classList.remove('is-visible');

  inputEl.classList.remove('is-invalid');
  inputEl.classList.add('is-valid');

  inputEl.setAttribute('aria-invalid', 'false');
}


/* ══════════════════════════════════════════════════════════
   REGLAS DE VALIDACIÓN
   Cada función devuelve true si el campo es válido.
   ══════════════════════════════════════════════════════════ */

/**
 * Regla: nombre
 * - No puede estar vacío.
 * - Debe tener al menos 3 caracteres.
 * - Solo puede contener letras y espacios.
 */
function validarNombre() {
  const valor = campoNombre.value.trim();
  const regexSoloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/;

  if (valor === '') {
    mostrarError(campoNombre, errorNombre, 'El nombre no puede estar vacío.');
    return false;
  }

  if (valor.length < 3) {
    mostrarError(campoNombre, errorNombre, 'El nombre debe tener al menos 3 caracteres.');
    return false;
  }

  if (!regexSoloLetras.test(valor)) {
    mostrarError(campoNombre, errorNombre, 'El nombre solo puede contener letras y espacios.');
    return false;
  }

  limpiarError(campoNombre, errorNombre);
  return true;
}

/**
 * Regla: correo electrónico
 * - No puede estar vacío.
 * - Debe tener el formato usuario@dominio.ext
 */
function validarCorreo() {
  const valor = campoCorreo.value.trim();
  // Expresión regular básica para validar correos
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (valor === '') {
    mostrarError(campoCorreo, errorCorreo, 'El correo no puede estar vacío.');
    return false;
  }

  if (!regexCorreo.test(valor)) {
    mostrarError(campoCorreo, errorCorreo, 'Ingresa un correo válido. Ej: nombre@correo.com');
    return false;
  }

  limpiarError(campoCorreo, errorCorreo);
  return true;
}

/**
 * Regla: contraseña
 * - No puede estar vacía.
 * - Mínimo 8 caracteres.
 * - Debe contener al menos una letra mayúscula.
 * - Debe contener al menos un número.
 */
function validarContrasena() {
  const valor = campoPass.value; // No usamos trim() en contraseñas
  const tieneMayuscula = /[A-Z]/.test(valor);
  const tieneNumero    = /[0-9]/.test(valor);

  if (valor === '') {
    mostrarError(campoPass, errorPass, 'La contraseña no puede estar vacía.');
    return false;
  }

  if (valor.length < 8) {
    mostrarError(campoPass, errorPass, 'La contraseña debe tener al menos 8 caracteres.');
    return false;
  }

  if (!tieneMayuscula) {
    mostrarError(campoPass, errorPass, 'Debe incluir al menos una letra mayúscula.');
    return false;
  }

  if (!tieneNumero) {
    mostrarError(campoPass, errorPass, 'Debe incluir al menos un número.');
    return false;
  }

  limpiarError(campoPass, errorPass);
  return true;
}

/**
 * Regla: teléfono
 * - No puede estar vacío.
 * - Solo dígitos numéricos.
 * - Entre 7 y 15 dígitos (estándar internacional).
 */
function validarTelefono() {
  const valor = campoTel.value.trim();
  const regexSoloDigitos = /^\d+$/;

  if (valor === '') {
    mostrarError(campoTel, errorTel, 'El teléfono no puede estar vacío.');
    return false;
  }

  if (!regexSoloDigitos.test(valor)) {
    mostrarError(campoTel, errorTel, 'El teléfono solo debe contener números.');
    return false;
  }

  if (valor.length < 7 || valor.length > 15) {
    mostrarError(campoTel, errorTel, 'El teléfono debe tener entre 7 y 15 dígitos.');
    return false;
  }

  limpiarError(campoTel, errorTel);
  return true;
}


/* ══════════════════════════════════════════════════════════
   EVENTOS
   Escuchamos distintos tipos de eventos para dar feedback
   en tiempo real y también al intentar enviar el formulario.
   ══════════════════════════════════════════════════════════ */

/**
 * EVENTO: "blur"
 * Se dispara cuando el usuario SALE de un campo (pierde el foco).
 * Ideal para validar en el momento en que el usuario termina de escribir.
 */
campoNombre.addEventListener('blur', validarNombre);
campoCorreo.addEventListener('blur', validarCorreo);
campoPass.addEventListener('blur',   validarContrasena);
campoTel.addEventListener('blur',    validarTelefono);

/**
 * EVENTO: "input"
 * Se dispara CADA VEZ que cambia el contenido de un campo.
 * Lo usamos para limpiar el error mientras el usuario corrige,
 * pero solo si el campo ya estaba marcado como inválido.
 */
campoNombre.addEventListener('input', function () {
  if (campoNombre.classList.contains('is-invalid')) validarNombre();
});

campoCorreo.addEventListener('input', function () {
  if (campoCorreo.classList.contains('is-invalid')) validarCorreo();
});

campoPass.addEventListener('input', function () {
  if (campoPass.classList.contains('is-invalid')) validarContrasena();
});

campoTel.addEventListener('input', function () {
  if (campoTel.classList.contains('is-invalid')) validarTelefono();
});

/**
 * EVENTO: "submit"
 * Se dispara cuando el usuario hace clic en el botón de envío.
 * Llamamos a event.preventDefault() para EVITAR que el navegador
 * recargue la página (comportamiento por defecto del formulario).
 * Luego validamos todos los campos manualmente.
 */
form.addEventListener('submit', function (event) {
  // Bloqueamos el envío nativo del formulario
  event.preventDefault();

  // Ejecutamos todas las validaciones
  const nombreValido    = validarNombre();
  const correoValido    = validarCorreo();
  const contrasenaValida = validarContrasena();
  const telefonoValido  = validarTelefono();

  const formularioValido = nombreValido && correoValido && contrasenaValida && telefonoValido;

  if (formularioValido) {
    // ✅ Todos los campos son correctos: mostramos éxito
    mostrarExito();
  } else {
    // ❌ Hay errores: enfocamos el primer campo inválido
    const primerInvalido = form.querySelector('.is-invalid');
    if (primerInvalido) primerInvalido.focus();
  }
});

/**
 * EVENTO: "click" en el botón de mostrar/ocultar contraseña
 * Alterna el tipo del input entre "password" y "text".
 */
btnTogglePass.addEventListener('click', function () {
  const esPassword = campoPass.type === 'password';

  // Alternamos el tipo del input
  campoPass.type = esPassword ? 'text' : 'password';

  // Alternamos el icono visible
  iconEye.style.display    = esPassword ? 'none'  : 'block';
  iconEyeOff.style.display = esPassword ? 'block' : 'none';

  // Actualizamos el aria-label para accesibilidad
  btnTogglePass.setAttribute(
    'aria-label',
    esPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
  );
});


/* ══════════════════════════════════════════════════════════
   FUNCIÓN DE ÉXITO
   Muestra un mensaje visual cuando el formulario es válido.
   ══════════════════════════════════════════════════════════ */
function mostrarExito() {
  // Reemplazamos el contenido del formulario con un mensaje de éxito
  form.innerHTML = `
    <div style="
      text-align: center;
      padding: 2rem 1rem;
      animation: fadeUp .4s ease both;
    ">
      <div style="
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: #f0faf8;
        border: 2px solid #27796b;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1.25rem;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"
          viewBox="0 0 24 24" fill="none" stroke="#27796b" stroke-width="2.5"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
      <p style="font-family:'DM Serif Display',serif; font-size:1.5rem; margin-bottom:.5rem;">
        ¡Registro exitoso!
      </p>
      <p style="color:#7a756e; font-size:.9rem;">
        Tu cuenta ha sido creada correctamente.
      </p>
    </div>
  `;
}
