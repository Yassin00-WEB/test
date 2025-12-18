const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // votre utilisateur MySQL
  password: '', // votre mot de passe
  database: 'voitures_db'
});

// Fonction pour initialiser la base de données
function initDatabase() {
  db.connect((err) => {
    if (err) {
      console.error('Erreur de connexion à MySQL:', err.message);
      console.error('Assurez-vous que MySQL est démarré et que la base de données "voitures_db" existe');
      return;
    }
    console.log('✓ Connecté à MySQL');

    // Créer la table si elle n'existe pas
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS voitures (
        id INT AUTO_INCREMENT PRIMARY KEY,
        marque VARCHAR(255) NOT NULL,
        modele VARCHAR(255) NOT NULL,
        annee INT NOT NULL,
        couleur VARCHAR(255) NOT NULL,
        dateFabrication DATE NOT NULL,
        email VARCHAR(255) NOT NULL,
        telephone VARCHAR(20) NOT NULL
      )
    `;
    db.query(createTableQuery, (err) => {
      if (err) {
        console.error('Erreur lors de la création de la table:', err.message);
      } else {
        console.log('✓ Table voitures créée ou déjà existante');
      }
    });
  });
}

// Initialiser la base de données
initDatabase();

// Routes CRUD
app.get('/voitures', (req, res) => {
  db.query('SELECT * FROM voitures', (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    const voitures = results.map(row => ({
      id: row.id,
      marque: row.marque,
      modele: row.modele,
      annee: row.annee,
      couleur: row.couleur,
      dateFabrication: row.dateFabrication,
      contact: {
        email: row.email,
        telephone: row.telephone
      }
    }));
    res.json(voitures);
  });
});

app.get('/voitures/:id', (req, res) => {
  db.query('SELECT * FROM voitures WHERE id = ?', [req.params.id], (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (results.length === 0) {
      res.status(404).json({ error: 'Voiture non trouvée' });
      return;
    }
    const row = results[0];
    const voiture = {
      id: row.id,
      marque: row.marque,
      modele: row.modele,
      annee: row.annee,
      couleur: row.couleur,
      dateFabrication: row.dateFabrication,
      contact: {
        email: row.email,
        telephone: row.telephone
      }
    };
    res.json(voiture);
  });
});

app.post('/voitures', (req, res) => {
  try {
    // Vérifier la connexion à la base de données
    if (db.state === 'disconnected') {
      console.error('Tentative de connexion à MySQL...');
      initDatabase();
      res.status(503).json({ error: 'Base de données non connectée. Veuillez réessayer dans quelques secondes.' });
      return;
    }
    
    const { contact, ...voitureData } = req.body;
    
    if (!contact || !contact.email || !contact.telephone) {
      res.status(400).json({ error: 'Les informations de contact sont requises' });
      return;
    }
    
    const voiture = {
      ...voitureData,
      email: contact.email,
      telephone: contact.telephone
    };
    
    db.query('INSERT INTO voitures SET ?', voiture, (err, results) => {
      if (err) {
        console.error('Erreur MySQL:', err);
        res.status(500).json({ error: err.message });
        return;
      }
      const newVoiture = {
        id: results.insertId,
        ...req.body
      };
      res.status(201).json(newVoiture);
    });
  } catch (error) {
    console.error('Erreur lors de l\'ajout:', error);
    res.status(500).json({ error: error.message });
  }
});

app.put('/voitures/:id', (req, res) => {
  const { contact, ...voitureData } = req.body;
  const voiture = {
    ...voitureData,
    email: contact.email,
    telephone: contact.telephone
  };
  db.query('UPDATE voitures SET ? WHERE id = ?', [voiture, req.params.id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: req.params.id, ...req.body });
  });
});

app.delete('/voitures/:id', (req, res) => {
  db.query('DELETE FROM voitures WHERE id = ?', [req.params.id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Voiture supprimée' });
  });
});

app.listen(3001, () => {
  console.log('✓ Serveur API démarré sur http://localhost:3001');
  console.log('  En attente de connexion à MySQL...');
});