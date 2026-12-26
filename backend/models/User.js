const db = require('../config/database');

const User = {
  create: (user, callback) => {
    const { firstName, lastName, email, password, phone, userType, city } = user;
    const sql = `INSERT INTO users (firstName, lastName, email, password, phone, userType, city) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    
    console.log('Duke ekzekutuar SQL:', sql);
    console.log('Vlerat:', [firstName, lastName, email, '[HIDDEN]', phone, userType, city]);
    
    db.run(sql, [firstName, lastName, email, password, phone, userType, city], function(err) {
      if (err) {
        console.error('Gabim në INSERT:', err);
        return callback(err);
      }
      console.log('User u shtua me ID:', this.lastID);
      callback(null, { id: this.lastID, ...user });
    });
  },

  findByEmail: (email, callback) => {
    console.log('Duke kërkuar email:', email);
    try {
      const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
      const row = stmt.get(email);
      console.log('Rezultati i kërkimit:', row ? 'U gjet' : 'Nuk u gjet');
      callback(null, row);
    } catch (err) {
      console.error('Gabim në kërkimin e email:', err);
      callback(err);
    }
  },

  findById: (id, callback) => {
    console.log('Duke kërkuar user me ID:', id);
    try {
      const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
      const row = stmt.get(id);
      callback(null, row);
    } catch (err) {
      console.error('Gabim në kërkimin e ID:', err);
      callback(err);
    }
  }
};

module.exports = User; 