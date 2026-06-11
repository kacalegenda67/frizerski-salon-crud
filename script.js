const sutra = new Date();
sutra.setDate(sutra.getDate() + 1);
document.getElementById("datum").min = sutra.toISOString().split('T')[0];

// CREATE
document.getElementById("potvrdi").addEventListener("click", KreirajKorisnika);

async function KreirajKorisnika() {
    let ime = document.getElementById("ime").value;
    let prezime = document.getElementById("prezime").value;
    let datum = document.getElementById("datum").value;
    let vreme = document.getElementById("vreme").value;
    let tretman = document.getElementById("tretman").value;

    if (!ime || !prezime || !datum || !vreme || !tretman) {
        alert("Sva polja moraju biti popunjena");
        return;
    }

    const novaMusterija = { ime, prezime, datum, vreme, tretman };

    const odgovor = await fetch('/api/musterije', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaMusterija)
    });
    
    const rezultat = await odgovor.json();
    alert("Rezervacija napravljena! ID je: " + rezultat.id);
}

// READ
document.getElementById("pronadjiMusteriju").addEventListener("click", prikaziMusteriju);

async function prikaziMusteriju() {
    let searchId = document.getElementById("searchId").value;
    let informacije = document.getElementById("info");

    const odgovor = await fetch(`/api/musterije/${searchId}`);
    
    if (odgovor.ok) {
        const musterija = await odgovor.json();
        informacije.innerHTML = `Ime: ${musterija.ime} <br>Prezime: ${musterija.prezime}<br>Datum: ${musterija.datum}<br>Vreme: ${musterija.vreme}<br>Tretman: ${musterija.tretman}<br>`;
    } else {
        alert("Musterija nije pronadjena!");
        informacije.innerHTML = "";
    }
}

// UPDATE i DELETE
document.getElementById("izmeniTretman").addEventListener("click", prikaziFormuZaIzmenu);

async function prikaziFormuZaIzmenu() {
    let searchId2 = document.getElementById("searchId2").value;
    const odgovor = await fetch(`/api/musterije/${searchId2}`);

    if (!odgovor.ok) {
        alert("Musterija nije pronadjena!");
        return;
    }

    const musterijaZaIzmenu = await odgovor.json();
    let kontejnerZaIzmenu = document.getElementById("izmenaTretmana");

    kontejnerZaIzmenu.innerHTML = `
        <p>Trenutni podaci (izmenite tekst):</p>
        <input type="text" id="NovoIme"><br>
        <input type="text" id="NovoPrezime"><br>
        <input type="date" id="NovDatum"><br>
        <select id="NovoVreme" style="width: 100px;">
            <option value="09:00">09:00</option>
            <option value="09:30">09:30</option>
            <option value="10:00">10:00</option>
            <option value="10:30">10:30</option>
            <option value="11:00">11:00</option>
            <option value="11:30">11:30</option>
            <option value="12:00">12:00</option>
            <option value="12:30">12:30</option>
            <option value="13:00">13:00</option>
            <option value="13:30">13:30</option>
            <option value="14:00">14:00</option>
            <option value="14:30">14:30</option>
            <option value="15:00">15:00</option>
            <option value="15:30">15:30</option>
            <option value="16:00">16:00</option>
            <option value="16:30">16:30</option>
            <option value="17:00">17:00</option>
            <option value="17:30">17:30</option>
            <option value="18:00">18:00</option>
            <option value="18:30">18:30</option>
            <option value="19:00">19:00</option>
            <option value="19:30">19:30</option>
            <option value="20:00">20:00</option>
        </select><br>
        <select id="NovTretman" style="width: 100px;">
            <option value="Sisanje">Sisanje</option>
            <option value="Farbanje">Farbanje</option>
            <option value="Feniranje">Feniranje</option>
            <option value="Uvijanje">Uvijanje</option>
            <option value="Nadogradjivanje">Nadogradnja</option>
            <option value="Personalna frizura">Personalna frizura</option>
        </select><br><br>
        <button id="potvrdiIzmenu">Potvrdite Izmenu</button>
        <button id="obrisiMusteriju" style="background-color: red; color: white;">Obrisi Rezervaciju</button>
    `;

    document.getElementById("NovoIme").value = musterijaZaIzmenu.ime;
    document.getElementById("NovoPrezime").value = musterijaZaIzmenu.prezime;
    document.getElementById("NovDatum").value = musterijaZaIzmenu.datum;
    document.getElementById("NovoVreme").value = musterijaZaIzmenu.vreme;
    document.getElementById("NovTretman").value = musterijaZaIzmenu.tretman;

    document.getElementById("potvrdiIzmenu").addEventListener("click", () => snimiIzmene(searchId2));
    document.getElementById("obrisiMusteriju").addEventListener("click", () => obrisiMusteriju(searchId2));
}

async function snimiIzmene(id) {
    const izmenjeniPodaci = {
        ime: document.getElementById("NovoIme").value,
        prezime: document.getElementById("NovoPrezime").value,
        datum: document.getElementById("NovDatum").value,
        vreme: document.getElementById("NovoVreme").value,
        tretman: document.getElementById("NovTretman").value
    };

    const odgovor = await fetch(`/api/musterije/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(izmenjeniPodaci)
    });

    if (odgovor.ok) {
        alert("Izmene su uspesno sacuvane!");
        document.getElementById("izmenaTretmana").innerHTML = "";
    }
}

async function obrisiMusteriju(id) {
    const odgovor = await fetch(`/api/musterije/${id}`, {
        method: 'DELETE'
    });

    if (odgovor.ok) {
        alert("Rezervacija je uspesno obrisana!");
        document.getElementById("izmenaTretmana").innerHTML = "";
    }
}
