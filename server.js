const express = require('express');
const cors = require('cors');
const NewsAPI = require('newsapi');
const app = express();

app.use(cors()); // QUEBRA CORS
app.use(express.static('.'));

const newsapi = new NewsAPI('SUA_CHAVE_AQUI'); // newsapi.org

// Proxy para qualquer API
app.get('/api/news', async (req, res) => {
  const { q, country = 'br' } = req.query;
  const data = await newsapi.v2.everything({ q, country, pageSize: 20 });
  res.json(data);
});

app.listen(3000, () => console.log('🚀 Servidor em http://localhost:3000'));
