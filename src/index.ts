import fs from 'fs';
import express from 'express';

const app = express();
const port = 3000;
app.use(express.json());


const items: any[] = [];

app.get('/', (req, res) => {
  res.send(items);
});

app.post('/', (req, res) => {
  let id = items.length == 0 ? 1 : items.toSorted((a, b) => b.id - a.id)[0].id + 1;
  req.body.id = id;
  items.push(req.body);
  res.send(items);
});

app.delete('/:id', (req, res) => {
  if (!req.params.id) {
    res.status(401).send('Invalid path id');
    return;
  }

  let id = Number.parseInt(req.params.id);
  let found = items.find(item => item.id === id);
  if (!found) {
    res.status(404).send('Item with that id not found');
    return;
  }

  items.splice(items.indexOf(found), 1);
  res.send(`Item deleted:\n${JSON.stringify(found)}`);
});

app.listen(port, () => {
  console.log(`App is listening on port ${port}!`)
});
