let usersData = [
  {
    id: "1",
    name: "Lokesh",
    email: "lokesh@gmail.com",
    gender: "male",
    age: "24",
  },
];

// Retrieve all users
export const getUsers = (req, res) => {
  // res.send(JSON.stringify(usersData))
  res.status(200).json(usersData);
};

// Retrieve User By ID
export const getUserById = (req, res) => {
  const { id } = req.params;
  // console.log(typeof parseInt(id));

  const user = usersData.find((u) => u.id === id);
  if (!user) {
    return res.status(400).send({ message: "No user found" });
  }
  return res.status(200).json(user);
};

// Post user
export const addUser = (req, res) => {
  const { name, email, gender, age } = req.body;
  const addedUser = {
    id: String(usersData.length + 1),
    name: name,
    email: email,
    gender: gender,
    age: age,
  };
  usersData.push(addedUser);
  return res.status(200).json(addedUser);
};

// Updata user data
export const updateUserById = (req, res) => {
  //1. get the user from db or array
  const { id } = req.params;
  const { name, email, gender, age } = req.body;
  let user = usersData.find((user) => user.id == id);

  if (!user) {
    return res.status(400).json({ message: `User with ${id} id  not found ` });
  }

  //2. update user
  //user.id // id is given in parameter no need to update
  user.name = name !== undefined ? name : user.name;
  user.email = email !== undefined ? email : user.email;
  user.gender = gender !== undefined ? gender : user.gender;
  user.age = age !== undefined ? age : user.age;

  return res.status(200).json({
    user,
    message: " User Updated Successfully",
  });
};

// Delete User By Id
export const deleteUserById = (req, res) => {
  const { id } = req.params;

  //1 find user by id
  const user = usersData.find((user) => user.id == id);
  if (!user) {
    return res.status(404).json({ message: `User with ${id} id  not found ` });
  }
  usersData.pop(user.id);
  return res.status(200).json({
    user,
    message: " User Deleted Successfully",
  });
};
