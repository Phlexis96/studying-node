import express from 'express';
import fs from 'fs/promises';
import { Item } from '../models/Item';

const router = express.Router({ mergeParams: true });
const items: Item[] = [];

/* GET the list of items */
router.get('/', (req, res) => {
  res.send(items);
});

router.get('/fs', async (req, res) => {
  try {
    const data = await fs.readFile('src/data/dummy.json', { encoding: 'utf8' });
    res.json(JSON.parse(data));
  } catch (err: any) {
    if (err.code === 'ENOENT') {
      return res.status(404).json({ error: 'File dummy.json non trovato' });
    }
    res.status(500).send('Errore nella lettura del file');
  }
});

/* Insert one Item. */
router.post('/', (req, res) => {
  let id = items.length == 0 ? 1 : items.toSorted((a, b) => b.id - a.id)[0]!.id + 1;
  req.body.id = id;
  items.push(req.body);
  res.send(items);
});

/* Insert many items */
router.post('/insertMany', (req, res) => {
  let id = items.length == 0 ? 1 : items.toSorted((a, b) => b.id - a.id)[0]!.id + 1;
  let list = req.body as Item[];
  for (let item of list) {
    item.id = id++;
    items.push(item);
  }
  res.send(items);
});

/* Delete one item from the list */
router.delete('/:id', (req, res) => {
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

module.exports = router;
