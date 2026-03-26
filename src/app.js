const path = require('path');
const express = require('express');
const morgan = require('morgan');
const { engine } = require('express-handlebars');

const connectMongo = require('./config/db');
const { PORT } = require('./config/env');
const routes = require('./routes');
const hbsHelpers = require('./utils/handlebars');

const app = express();

app.engine(
  'handlebars',
  engine({
    defaultLayout: 'main',
    helpers: hbsHelpers,
  })
);
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(routes);

app.use((req, res) => {
  if (req.originalUrl.startsWith('/api')) {
    return res.status(404).json({ status: 'error', error: 'Ruta no encontrada' });
  }

  return res.status(404).render('error', {
    title: 'No encontrado',
    message: 'La ruta solicitada no existe',
  });
});

connectMongo().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
});
