const db = require("../config/db");

exports.getAllStores = async (
  req,
  res
) => {
  try {
    const search =
      req.query.search || "";

    const userId = req.user.id;

    const [stores] = await db.query(
      `
      SELECT
      s.id,
      s.name,
      s.address,

      ROUND(AVG(r.rating),1)
      AS overall_rating,

      (
        SELECT rating
        FROM ratings
        WHERE user_id=?
        AND store_id=s.id
      ) AS user_rating

      FROM stores s

      LEFT JOIN ratings r
      ON r.store_id=s.id

      WHERE s.name LIKE ?
      OR s.address LIKE ?

      GROUP BY s.id
      `,
      [
        userId,
        `%${search}%`,
        `%${search}%`,
      ]
    );

    return res.status(200).json(stores);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getStoreById = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const [store] = await db.query(
      `
      SELECT *
      FROM stores
      WHERE id=?
      `,
      [id]
    );

    if (!store.length) {
      return res.status(404).json({
        message: "Store not found",
      });
    }

    return res.status(200).json(
      store[0]
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.ownerDashboard = async (
  req,
  res
) => {
  try {
    const ownerId = req.user.id;

    const [stores] = await db.query(
      `
      SELECT id
      FROM stores
      WHERE owner_id=?
      `,
      [ownerId]
    );

    if (!stores.length) {
      return res.status(404).json({
        message: "Store not assigned",
      });
    }

    const storeId = stores[0].id;

    const [ratings] = await db.query(
      `
      SELECT
      u.name,
      u.email,
      r.rating

      FROM ratings r

      JOIN users u
      ON r.user_id=u.id

      WHERE r.store_id=?
      `,
      [storeId]
    );

    const [average] = await db.query(
      `
      SELECT
      ROUND(AVG(rating),1)
      AS average_rating
      FROM ratings
      WHERE store_id=?
      `,
      [storeId]
    );

    return res.status(200).json({
      averageRating:
        average[0].average_rating || 0,
      ratings,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};