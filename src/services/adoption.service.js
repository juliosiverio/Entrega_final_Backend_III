const adoptions = [];
let nextId = 1;

const buildRecord = ({ userId, petId, status = "pending", notes = "" }) => ({
  id: String(nextId++),
  userId,
  petId,
  status,
  notes,
  createdAt: new Date().toISOString(),
});

const adoptionService = {
  getAll() {
    return adoptions;
  },

  getById(id) {
    return adoptions.find((adoption) => adoption.id === id) || null;
  },

  create(payload) {
    const record = buildRecord(payload);
    adoptions.push(record);
    return record;
  },

  remove(id) {
    const index = adoptions.findIndex((adoption) => adoption.id === id);
    if (index === -1) return false;
    adoptions.splice(index, 1);
    return true;
  },

  clear() {
    adoptions.length = 0;
    nextId = 1;
  },
};

module.exports = adoptionService;
