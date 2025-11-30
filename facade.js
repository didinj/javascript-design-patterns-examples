const Api = {
  getUser(id) { return fetch(`/api/users/${id}`).then((res) => res.json()); },
  updateUser(id, data) {
    return fetch(`/api/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },
};
module.exports = Api;