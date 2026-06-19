const db = require("../config/db");
const bcrypt = require("bcryptjs");

exports.getDashboard = async (req, res) => {
  try {
    const [users] = await db.query(
      "SELECT COUNT(*) total FROM users"
    );

    const [stores] = await db.query(
      "SELECT COUNT(*) total FROM stores"
    );

    const [ratings] = await db.query(
      "SELECT COUNT(*) total FROM ratings"
    );

    return res.status(200).json({
      totalUsers: users[0].total,
      totalStores: stores[0].total,
      totalRatings: ratings[0].total,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.createUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      address,
      role,
    } = req.body;

    const [existing] = await db.query(
      "SELECT id FROM users WHERE email=?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    await db.query(
      `INSERT INTO users
      (name,email,password,address,role)
      VALUES(?,?,?,?,?)`,
      [
        name,
        email,
        hashedPassword,
        address,
        role,
      ]
    );

    return res.status(201).json({
      message: "User created successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.createStore = async (req, res) => {
  try {
    const {
      name,
      email,
      address,
      owner_id,
    } = req.body;

    await db.query(
      `INSERT INTO stores
      (name,email,address,owner_id)
      VALUES(?,?,?,?)`,
      [
        name,
        email,
        address,
        owner_id || null,
      ]
    );

    return res.status(201).json({
      message: "Store created successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const [users] = await db.query(
      `SELECT
      id,
      name,
      email,
      address,
      role
      FROM users
      ORDER BY name ASC`
    );

    return res.status(200).json(users);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getUserDetails = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const [users] = await db.query(
      `SELECT
      id,
      name,
      email,
      address,
      role
      FROM users
      WHERE id=?`,
      [id]
    );

    if (!users.length) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(users[0]);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getStores = async (req, res) => {
  try {
    const [stores] = await db.query(`
      SELECT
      s.id,
      s.name,
      s.email,
      s.address,
      ROUND(AVG(r.rating),1) AS rating
      FROM stores s
      LEFT JOIN ratings r
      ON s.id=r.store_id
      GROUP BY s.id
      ORDER BY s.name ASC
    `);

    return res.status(200).json(stores);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};