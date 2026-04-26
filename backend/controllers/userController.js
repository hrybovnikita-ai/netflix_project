const users = require("../data/users");

const getUsers = (req, res) => {
  res.status(200).json(users);
};

const addUser = (req, res) => {
  const newUser = req.body;

  console.log("Adding new user:", newUser);

  res.status(201).json({
    message: "User successfully added to the server!",
    user: newUser,
  });
};

module.exports = { getUsers, addUser };
