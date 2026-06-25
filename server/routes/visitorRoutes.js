const express = require('express');
const router = express.Router();
const visitorService = require('../services/visitorService');

router.get('/', async (req, res) => {
  const visitors = await visitorService.getAll();
  res.json(visitors);
});

router.get('/:id', async (req, res) => {
  const visitor = await visitorService.getById(req.params.id);
  visitor ? res.json(visitor) : res.status(404).send('Visitor not found');
});

router.post('/', async (req, res) => {
  const newVisitor = await visitorService.create(req.body);
  res.status(201).json(newVisitor);
});

router.put('/:id', async (req, res) => {
  const updated = await visitorService.update(req.params.id, req.body);
  updated ? res.json(updated) : res.status(404).send('Visitor not found');
});

router.delete('/:id', async (req, res) => {
  const deleted = await visitorService.delete(req.params.id);
  deleted ? res.json({ message: 'Deleted' }) : res.status(404).send('Visitor not found');
});

module.exports = router;
