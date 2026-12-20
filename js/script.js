// Kodi JavaScript kontrollon navigimin, formularët, tabelat dhe ruajtjen lokale.

/* Merr të dhënat e ruajtura në shfletues. Nëse nuk ka të dhëna, përdor lista bosh. */
function loadData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        console.error("Gabim gjatë leximit të të dhënave:", error);
        return [];
    }
}

/* Këto tri lista mbajnë të dhënat e mjekëve, pacientëve dhe termineve. */
let doctors = loadData("qkmf_doctors");
let patients = loadData("qkmf_patients");
let appointments = loadData("qkmf_appointments");

/* Ruajtja në localStorage bën që të dhënat të mbesin pas rifreskimit të faqes në të njëjtin shfletues. */
function saveData() {
    localStorage.setItem("qkmf_doctors", JSON.stringify(doctors));
    localStorage.setItem("qkmf_patients", JSON.stringify(patients));
    localStorage.setItem("qkmf_appointments", JSON.stringify(appointments));
}

/* Shfaq një mesazh të shkurtër për përdoruesin. */
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2600);
}

/* Kthen tekstin në formë të sigurt për vendosje brenda tabelave HTML. */
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[character]);
}

/* Krijon një identifikues unik për çdo regjistrim. */
function createId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/* Ndërron seksionin e dukshëm kur përdoruesi zgjedh një faqe nga menyja. */
function showPage(pageId) {
    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.toggle("hidden", section.id !== pageId);
    });
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.page === pageId);
    });
    document.getElementById("navigation").classList.remove("open");
    document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
    window.location.hash = pageId;
}

/* Dëgjon klikimet në lidhjet e navigimit. */
document.querySelectorAll("[data-page], [data-page-link]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showPage(link.dataset.page || link.dataset.pageLink);
    });
});

/* Hap ose mbyll menynë në telefon. */
document.getElementById("menuToggle").addEventListener("click", () => {
    const nav = document.getElementById("navigation");
    nav.classList.toggle("open");
    document.getElementById("menuToggle").setAttribute("aria-expanded", nav.classList.contains("open"));
});

/* Shfaq statistikat e përditësuara në ballinë. */
function renderDashboard() {
    document.getElementById("doctorCount").textContent = doctors.length;
    document.getElementById("patientCount").textContent = patients.length;
    document.getElementById("appointmentCount").textContent = appointments.length;

    // Numëron terminet që janë sot ose në të ardhmen.
    const today = new Date().toISOString().slice(0, 10);
    const upcoming = appointments.filter(item => item.date >= today);
    document.getElementById("upcomingCount").textContent = upcoming.length;

    const recent = [...appointments].sort((a, b) =>
        (b.date + b.time).localeCompare(a.date + a.time)
    ).slice(0, 5);

    const body = document.getElementById("recentAppointments");
    body.innerHTML = recent.length ? recent.map(item => `
        <tr>
            <td>${escapeHTML(item.patientName)}</td>
            <td>${escapeHTML(item.doctorName)}</td>
            <td>${escapeHTML(item.date)}</td>
            <td>${escapeHTML(item.time)}</td>
            <td><span class="status">E regjistruar</span></td>
        </tr>`).join("") : '<tr><td colspan="5" class="empty-state">Ende nuk ka termine të regjistruara.</td></tr>';
}

/* Shfaq listën e mjekëve dhe filtron sipas emrit ose specializimit. */
function renderDoctors(search = "") {
    const query = search.toLowerCase();
    const filtered = doctors.filter(item =>
        item.name.toLowerCase().includes(query) || item.specialty.toLowerCase().includes(query)
    );
    const body = document.getElementById("doctorsTable");
    body.innerHTML = filtered.length ? filtered.map(item => `
        <tr>
            <td>${escapeHTML(item.name)}</td>
            <td>${escapeHTML(item.specialty)}</td>
            <td>${escapeHTML(item.phone || "—")}</td>
            <td><button class="small-button danger" data-delete-doctor="${escapeHTML(item.id)}">Fshij</button></td>
        </tr>`).join("") : '<tr><td colspan="4" class="empty-state">Nuk u gjet asnjë mjek.</td></tr>';

    // Përditëson listën e mjekëve në formularin e termineve.
    const select = document.getElementById("appointmentDoctor");
    const selected = select.value;
    select.innerHTML = '<option value="">Zgjedh mjekun</option>' + doctors.map(item =>
        `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)} — ${escapeHTML(item.specialty)}</option>`
    ).join("");
    select.value = selected;
}

/* Shfaq listën e pacientëve dhe filtron sipas emrit. */
function renderPatients(search = "") {
    const query = search.toLowerCase();
    const filtered = patients.filter(item => item.name.toLowerCase().includes(query));
    const body = document.getElementById("patientsTable");
    body.innerHTML = filtered.length ? filtered.map(item => `
        <tr>
            <td>${escapeHTML(item.name)}</td>
            <td>${escapeHTML(item.birth || "—")}</td>
            <td>${escapeHTML(item.phone || "—")}</td>
            <td><button class="small-button danger" data-delete-patient="${escapeHTML(item.id)}">Fshij</button></td>
        </tr>`).join("") : '<tr><td colspan="4" class="empty-state">Nuk u gjet asnjë pacient.</td></tr>';

    // Përditëson listën e pacientëve në formularin e termineve.
    const select = document.getElementById("appointmentPatient");
    const selected = select.value;
    select.innerHTML = '<option value="">Zgjedh pacientin</option>' + patients.map(item =>
        `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)}</option>`
    ).join("");
    select.value = selected;
}

/* Shfaq terminet dhe mundëson kërkimin sipas pacientit ose mjekut. */
function renderAppointments(search = "") {
    const query = search.toLowerCase();
    const filtered = appointments.filter(item =>
        item.patientName.toLowerCase().includes(query) || item.doctorName.toLowerCase().includes(query)
    ).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

    const body = document.getElementById("appointmentsTable");
    body.innerHTML = filtered.length ? filtered.map(item => `
        <tr>
            <td>${escapeHTML(item.patientName)}</td>
            <td>${escapeHTML(item.doctorName)}</td>
            <td>${escapeHTML(item.date)}</td>
            <td>${escapeHTML(item.time)}</td>
            <td>${escapeHTML(item.reason || "—")}</td>
            <td><span class="status">E regjistruar</span></td>
            <td><button class="small-button danger" data-delete-appointment="${escapeHTML(item.id)}">Fshij</button></td>
        </tr>`).join("") : '<tr><td colspan="7" class="empty-state">Nuk ka termine që përputhen.</td></tr>';
}

/* Regjistron një mjek të ri kur dërgohet formulari. */
document.getElementById("doctorForm").addEventListener("submit", event => {
    event.preventDefault(); // Ndalon rifreskimin automatik të faqes.
    const name = document.getElementById("doctorName").value.trim();
    const specialty = document.getElementById("doctorSpecialty").value.trim();
    const phone = document.getElementById("doctorPhone").value.trim();

    if (!name || !specialty) return showToast("Plotëso emrin dhe specializimin.");
    doctors.push({ id: createId(), name, specialty, phone });
    saveData();
    event.target.reset();
    renderAll();
    showToast("Mjeku u shtua me sukses.");
});

/* Regjistron një pacient të ri. */
document.getElementById("patientForm").addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("patientName").value.trim();
    const birth = document.getElementById("patientBirth").value;
    const phone = document.getElementById("patientPhone").value.trim();

    if (!name || !birth) return showToast("Plotëso emrin dhe datën e lindjes.");
    patients.push({ id: createId(), name, birth, phone });
    saveData();
    event.target.reset();
    renderAll();
    showToast("Pacienti u regjistrua me sukses.");
});

/* Cakton termin duke lidhur një pacient me një mjek. */
document.getElementById("appointmentForm").addEventListener("submit", event => {
    event.preventDefault();
    const patientId = document.getElementById("appointmentPatient").value;
    const doctorId = document.getElementById("appointmentDoctor").value;
    const date = document.getElementById("appointmentDate").value;
    const time = document.getElementById("appointmentTime").value;
    const reason = document.getElementById("appointmentReason").value.trim();

    // Kontrollon nëse janë regjistruar paraprakisht mjeku dhe pacienti.
    const patient = patients.find(item => item.id === patientId);
    const doctor = doctors.find(item => item.id === doctorId);
    if (!patient || !doctor) return showToast("Së pari regjistro një pacient dhe një mjek.");
    if (!date || !time) return showToast("Zgjedh datën dhe orën e terminit.");

    // Nuk lejon caktimin e dy termineve për të njëjtin mjek në të njëjtën datë dhe orë.
    const busy = appointments.some(item => item.doctorId === doctorId && item.date === date && item.time === time);
    if (busy) return showToast("Ky mjek ka një termin në atë orë.");

    appointments.push({
        id: createId(), patientId, doctorId,
        patientName: patient.name, doctorName: doctor.name,
        date, time, reason
    });
    saveData();
    event.target.reset();
    renderAll();
    showToast("Termini u caktua me sukses.");
});

/* Delegon klikimet e butonave Fshij në tabelat përkatëse. */
document.addEventListener("click", event => {
    const doctorId = event.target.dataset.deleteDoctor;
    const patientId = event.target.dataset.deletePatient;
    const appointmentId = event.target.dataset.deleteAppointment;

    if (doctorId) {
        if (!confirm("A dëshiron ta fshish këtë mjek? Terminet e tij nuk fshihen automatikisht.")) return;
        doctors = doctors.filter(item => item.id !== doctorId);
        saveData(); renderAll(); showToast("Mjeku u fshi.");
    }
    if (patientId) {
        if (!confirm("A dëshiron ta fshish këtë pacient?")) return;
        patients = patients.filter(item => item.id !== patientId);
        saveData(); renderAll(); showToast("Pacienti u fshi.");
    }
    if (appointmentId) {
        if (!confirm("A dëshiron ta fshish këtë termin?")) return;
        appointments = appointments.filter(item => item.id !== appointmentId);
        saveData(); renderAll(); showToast("Termini u fshi.");
    }
});

/* Aktivizon kërkimin drejtpërdrejt gjatë shkrimit. */
document.getElementById("doctorSearch").addEventListener("input", event => renderDoctors(event.target.value));
document.getElementById("patientSearch").addEventListener("input", event => renderPatients(event.target.value));
document.getElementById("appointmentSearch").addEventListener("input", event => renderAppointments(event.target.value));

/* Përditëson të gjitha pjesët e aplikacionit pas ndryshimit të të dhënave. */
function renderAll() {
    renderDashboard();
    renderDoctors(document.getElementById("doctorSearch").value);
    renderPatients(document.getElementById("patientSearch").value);
    renderAppointments(document.getElementById("appointmentSearch").value);
}

/* Vendos datën minimale të terminit në ditën e sotme. */
document.getElementById("appointmentDate").min = new Date().toISOString().slice(0, 10);

/* Hap seksionin përkatës edhe nëse përdoruesi rifreskon faqen me një adresë #. */
const initialPage = window.location.hash.replace("#", "");
const validPages = ["ballina", "mjeket", "pacientet", "terminet"];
showPage(validPages.includes(initialPage) ? initialPage : "ballina");

/* Shfaq të dhënat e ruajtura sapo të hapet aplikacioni. */
renderAll();
