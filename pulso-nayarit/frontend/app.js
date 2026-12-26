const { createClient } = window.supabase; // vendor/supabase.js

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const CLASE_CAMPO = 'w-full mt-1 bg-brand-900 border border-brand-700 rounded-lg px-3 py-2 text-sm font-mono text-gray-200 focus:border-accent-500 outline-none';
const CLASE_BOTON = 'w-full mt-3 bg-accent-600 text-white font-semibold py-3 rounded-lg hover:bg-accent-500 transition text-sm';

// Clave publicable (anon): diseñada para exponerse en el cliente.
// La seguridad la imponen RLS y los triggers append-only en Postgres.
const SUPABASE_URL = 'https://gizfikiwsjylemdrpvkx.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Y2Z3cnzK-wEf6xMQR_qp_Q_zR9dqAgE';
const cliente = createClient(SUPABASE_URL, SUPABASE_KEY);

const BAR_COLORS = ['bg-blue-500', 'bg-red-500', 'bg-gray-500'];
let poll = null;

// ------------------------------------------------------------
// Carga de la consulta abierta y sus resultados agregados
// ------------------------------------------------------------
async function loadResults() {
    const { data: polls, error: pollErr } = await cliente
        .from('pulso_polls').select('*').eq('status', 'open')
        .order('created_at', { ascending: false }).limit(1);
    if (pollErr || !polls?.length) {
        document.getElementById('poll-title').textContent = 'Sin consultas abiertas';
        document.getElementById('results-list').innerHTML =
            '<p class="text-xs text-gray-500 text-center py-4">No hay resultados disponibles.</p>';
        return;
    }
    poll = polls[0];
    document.getElementById('poll-title').textContent = poll.title;

    const { data: results, error } = await cliente
        .from('pulso_results').select('*').eq('poll_id', poll.id)
        .order('votes', { ascending: false });
    if (error) return;

    const total = results.reduce((s, r) => s + r.votes, 0);
    document.getElementById('total-votes').textContent = total.toLocaleString('es-MX');

    document.getElementById('results-list').innerHTML = results.map((r, i) => `
        <div>
            <div class="flex justify-between text-sm mb-1">
                <span class="font-semibold text-gray-200">${esc(r.choice)}</span>
                <span class="font-mono text-gray-300">${esc(r.pct)}%</span>
            </div>
            <div class="w-full bg-brand-900 rounded-full h-2.5">
                <div class="${esc(BAR_COLORS[i % BAR_COLORS.length])} h-2.5 rounded-full transition-all duration-700" style="width: ${Number(r.pct) || 0}%"></div>
            </div>
            <p class="text-[10px] text-gray-500 mt-1 font-mono">${esc(Number(r.votes).toLocaleString('es-MX'))} votos</p>
        </div>`).join('');
}

// ------------------------------------------------------------
// Datos crudos: descarga del Open Ledger completo (JSON)
// ------------------------------------------------------------
async function downloadLedger() {
    const { data, error } = await cliente
        .from('pulso_ledger').select('*').order('seq');
    if (error || !data) return alert('No se pudo descargar el ledger.');
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), {
        href: URL.createObjectURL(blob),
        download: 'pulso-nayarit-ledger.json'
    });
    a.click();
    URL.revokeObjectURL(a.href);
}

// ------------------------------------------------------------
// Flujo de voto: correo confirmado -> boleta -> RPC pulso_cast_vote
// La identidad la comprueba el servidor (auth.uid()); esta página no
// manda ningún identificador que se pueda inventar.
// ------------------------------------------------------------
function panel(html) {
    document.getElementById('vote-section').classList.add('hidden');
    const box = document.getElementById('verification-process');
    box.classList.remove('hidden');
    box.innerHTML = html;
    return box;
}

function aviso(id, texto, error = false) {
    const p = document.getElementById(id);
    p.textContent = texto;
    p.className = `text-[10px] mt-3 font-mono ${error ? 'text-red-400' : 'text-gray-400'}`;
}

async function startVerification() {
    if (!poll) return;
    const { data: { session } } = await cliente.auth.getSession();
    if (session && !session.user.is_anonymous) showBallot();
    else showEmail();
}

function showEmail() {
    const box = panel(`
        <div class="w-16 h-16 bg-brand-900 rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-dashed border-accent-500">
            <i class="fa-solid fa-envelope text-2xl text-accent-500"></i>
        </div>
        <h3 class="font-bold text-gray-200 mb-1">Confirma tu correo</h3>
        <p class="text-xs text-gray-400 mb-4">Una cuenta confirmada = un voto. Te enviaremos un código o un enlace.</p>
        <form id="form-correo" class="text-left">
            <label for="correo" class="text-[10px] text-gray-500 uppercase font-mono">Correo electrónico</label>
            <input id="correo" type="email" required autocomplete="email" class="${esc(CLASE_CAMPO)}">
            <button class="${esc(CLASE_BOTON)}">Enviarme el código</button>
        </form>
        <p id="estado-correo" role="status"></p>`);
    box.querySelector('form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('correo').value.trim();
        const boton = e.target.querySelector('button');
        boton.disabled = true;
        aviso('estado-correo', 'Enviando…');
        const { error } = await cliente.auth.signInWithOtp({
            email, options: { emailRedirectTo: location.origin + location.pathname },
        });
        if (!error) return showCode(email);
        boton.disabled = false;
        aviso('estado-correo', 'No se pudo enviar el correo. Revisa la dirección o espera unos minutos.', true);
    });
}

function showCode(email) {
    const box = panel(`
        <h3 class="font-bold text-gray-200 mb-1">Revisa tu correo</h3>
        <p class="text-xs text-gray-400 mb-4">Escribe el código que llegó a <strong>${esc(email)}</strong>, o abre el enlace del mensaje en este mismo dispositivo.</p>
        <form id="form-codigo" class="text-left">
            <label for="codigo" class="text-[10px] text-gray-500 uppercase font-mono">Código</label>
            <input id="codigo" type="text" inputmode="numeric" autocomplete="one-time-code" required maxlength="10" class="${esc(CLASE_CAMPO)}">
            <button class="${esc(CLASE_BOTON)}">Confirmar</button>
        </form>
        <p id="estado-codigo" role="status"></p>`);
    box.querySelector('form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const token = document.getElementById('codigo').value.trim();
        const { error } = await cliente.auth.verifyOtp({ email, token, type: 'email' });
        if (error) aviso('estado-codigo', 'El código no es válido o ya venció.', true);
        else showBallot();
    });
}

function showBallot() {
    const options = poll.options.map((opt) => `
        <button data-choice="${esc(opt)}" class="ballot-option w-full bg-brand-900 border border-brand-700 text-gray-200 font-semibold py-3 rounded-lg hover:border-accent-500 transition text-sm">
            ${esc(opt)}
        </button>`).join('');
    const encabezado = `
        <div class="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-green-500">
            <i class="fa-solid fa-check text-2xl text-green-500"></i>
        </div>
        <h3 class="font-bold text-gray-200 mb-1">Correo confirmado</h3>
        <p class="text-xs text-gray-400 mb-3">Boleta: <strong>${esc(poll.title)}</strong></p>
        <div class="mb-3 text-left">
            <label for="ballot-cp" class="text-[10px] text-gray-500 uppercase font-mono">Código postal (agregación geográfica)</label>
            <input id="ballot-cp" type="text" inputmode="numeric" maxlength="5" placeholder="63000" class="${esc(CLASE_CAMPO)}">
        </div>`;
    const box = panel(encabezado + `<div class="space-y-2">` + options + `</div><p id="ballot-status" role="status"></p>`);
    box.querySelectorAll('.ballot-option').forEach(btn =>
        btn.addEventListener('click', () => castVote(btn.dataset.choice)));
}

async function castVote(choice) {
    const cp = document.getElementById('ballot-cp').value.trim();
    if (!/^[0-9]{5}$/.test(cp)) return aviso('ballot-status', 'Código postal inválido (5 dígitos).', true);
    aviso('ballot-status', 'Registrando en el Open Ledger…');
    document.querySelectorAll('.ballot-option').forEach((b) => { b.disabled = true; });

    const { data: seq, error } = await cliente.rpc('pulso_cast_vote', {
        p_poll_id: poll.id,
        p_choice: choice,
        p_cp: cp
    });

    if (error) {
        console.error('pulso_cast_vote:', error.message);
        const already = error.message.includes('ya emitió');
        panel(`
            <div class="w-16 h-16 ${esc(already ? 'bg-amber-900/30 border-amber-500' : 'bg-red-900/30 border-red-500')} rounded-full flex items-center justify-center mx-auto mb-3 border-2">
                <i class="fa-solid ${esc(already ? 'fa-hand text-amber-500' : 'fa-triangle-exclamation text-red-500')} text-2xl"></i>
            </div>
            <h3 class="font-bold text-gray-200 mb-1">${esc(already ? 'Voto ya registrado' : 'No se pudo registrar')}</h3>
            <p class="text-xs text-gray-400">${esc(already ? 'Esta cuenta ya votó en esta consulta.' : 'Tu voto no se guardó. Recarga la página e inténtalo de nuevo.')}</p>`);
        return;
    }
    panel(`
        <div class="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-green-500">
            <i class="fa-solid fa-check-double text-2xl text-green-500"></i>
        </div>
        <h3 class="font-bold text-gray-200 mb-1">Voto registrado en el Ledger</h3>
        <p class="text-xs text-gray-400 mb-3 font-mono">Registro #${esc(seq)} — verifícalo en "Ver Datos Crudos"</p>
        <p class="text-[10px] text-gray-500">Tu voto quedó encadenado criptográficamente. Cualquier alteración posterior del ledger rompería la cadena y sería detectable públicamente.</p>`);
    loadResults();
}

// ------------------------------------------------------------
// Tiempo real: cada inserción en el ledger refresca el ranking
// ------------------------------------------------------------
cliente.channel('pulso-ledger')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'pulso_ledger' }, loadResults)
    .subscribe();

document.getElementById('btn-ledger').addEventListener('click', downloadLedger);
document.getElementById('btn-votar').addEventListener('click', startVerification);

loadResults();
