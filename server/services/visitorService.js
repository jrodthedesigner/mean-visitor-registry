const Visitor = require('../models/Visitor');

module.exports = {
  getAll: () => Visitor.find(),
  getById: id => Visitor.findById(id),
  create: data => Visitor.create(data),
  update: (id, data) => Visitor.findByIdAndUpdate(id, data, { new: true }),
  delete: id => Visitor.findByIdAndDelete(id)
};
