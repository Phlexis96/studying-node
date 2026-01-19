import express from 'express';

const app = express();
const port = 3000;
app.use(express.json());


/*====================== Global Middlewares =====================*/

/* Check for x-api-key header's presence */
app.use((req, res, next) => {
  if (!req.headers['x-api-key']) {
    res.status(401).send('Missing x-api-key header');
    return;
  }

  next();
});

/*==================== Importing Routers ====================*/
/* Items router */
app.use('/', require('./routers/items-router'));


app.listen(port, () => {
  console.log(`App is listening on port ${port}!`)
});
