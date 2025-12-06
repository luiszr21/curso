const express = require('express');
const app = express();
const routes = require('./routes');
const path = require('path');
const meuMiddleware = require('./src/controllers/middlewares/middlewares');

app.use(express.urlencoded({ extended: true }));
app.use(routes);

app.use(express.static(path.resolve(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.resolve(__dirname, 'src', 'views'));
app.use(meuMiddleware);
app.listen(3000, () => {
  console.log('Acessando http://localhost:3000');
  console.log('Servidor rodando na porta 3000');
});
