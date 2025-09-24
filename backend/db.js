const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // Par défaut sur XAMPP
  database: 'client' // Mets ici le nom de ta base pour les utilisateurs
});

db.connect((err) => {
  if (err) {
    console.error('Erreur de connexion MySQL:', err);
  } else {
    console.log('Connecté à MySQL!');
  }
});

module.exports = db;