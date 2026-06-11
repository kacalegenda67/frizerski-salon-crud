const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

// Povezivanje sa SQLite 
const db = new sqlite3.Database(path.join(__dirname, 'frizerski_salon.db'), (err) => {
    if (err) {
        console.error("Greška pri povezivanju sa bazom:", err.message);
    } else {
        console.log("Uspesno povezivanje sa SQLite bazom podataka.");
    }
});

// Kreiranje tabele 'musterije'
db.run(`CREATE TABLE IF NOT EXISTS musterije (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ime TEXT NOT NULL,
    prezime TEXT NOT NULL,
    datum TEXT NOT NULL,
    vreme TEXT NOT NULL,
    tretman TEXT NOT NULL
)`);

// CREATE
app.post('/api/musterije', (req, res) => {
    const { ime, prezime, datum, vreme, tretman } = req.body;
    const sql = `INSERT INTO musterije (ime, prezime, datum, vreme, tretman) VALUES (?, ?, ?, ?, ?)`;
    
    db.run(sql, [ime, prezime, datum, vreme, tretman], function(err) {
        if (err) {
            return res.status(500).json({ greska: err.message });
        }
        res.status(201).json({ poruka: "Uspesno", id: this.lastID });
    });
});

// READ
app.get('/api/musterije/:id', (req, res) => {
    const sql = `SELECT * FROM musterije WHERE id = ?`;
    
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            return res.status(500).json({ greska: err.message });
        }
        if (row) {
            res.json(row);
        } else {
            res.status(404).json({ poruka: "Musterija nije pronadjena" });
        }
    });
});

// UPDATE
app.put('/api/musterije/:id', (req, res) => {
    const { ime, prezime, datum, vreme, tretman } = req.body;
    const sql = `UPDATE musterije SET ime = ?, prezime = ?, datum = ?, vreme = ?, tretman = ? WHERE id = ?`;
    
    db.run(sql, [ime, prezime, datum, vreme, tretman, req.params.id], function(err) {
        if (err) {
            return res.status(500).json({ greska: err.message });
        }
        if (this.changes > 0) {
            res.json({ poruka: "Izmene sacuvane" });
        } else {
            res.status(404).json({ poruka: "Musterija nije pronadjena" });
        }
    });
});

// DELETE
app.delete('/api/musterije/:id', (req, res) => {
    const sql = `DELETE FROM musterije WHERE id = ?`;
    
    db.run(sql, [req.params.id], function(err) {
        if (err) {
            return res.status(500).json({ greska: err.message });
        }
        if (this.changes > 0) {
            res.json({ poruka: "Uspesno obrisano" });
        } else {
            res.status(404).json({ poruka: "Musterija nije pronadjena" });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Full-stack aplikacija pokrenuta na http://localhost:${PORT}`);
});