const express = require('express');
const app = express();
const port = process.env.PORT || 3000; // Supaya PaaS menentukan PORT secara otomatis

app.get('/', (req, res) => {
  res.send(`
    <h1>Tugas Komputasi Awan</h1>
    <p>Halo! Aplikasi ini berjalan di layanan PaaS (Render).</p>
    <p>By: Kelompok 8</p>
    <p>IF-47-GABUP.02</p>
  `);
});

app.listen(port, () => {
  console.log(`Aplikasi berjalan di port ${port}`);
});