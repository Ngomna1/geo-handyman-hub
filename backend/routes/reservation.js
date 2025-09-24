const express = require('express');
const db = require('../db');
const router = express.Router();

router.post('/add', (req, res) => {
  const { user_id, service, date, message } = req.body;
  if (!user_id || !service || !date) {
    return res.status(400).json({ message: 'Champs requis manquants' });
  }
  db.query(
    'INSERT INTO reservations (user_id, service, date, message) VALUES (?, ?, ?, ?)',
    [user_id, service, date, message],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur', error: err });
      res.status(201).json({ message: 'Réservation enregistrée', reservationId: result.insertId });
    }
  );
});

module.exports = router;