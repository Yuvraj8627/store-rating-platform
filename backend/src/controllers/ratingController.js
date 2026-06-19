const db = require("../config/db");

exports.submitRating = async (
  req,
  res
) => {
  try {
    const userId = req.user.id;

    const {
      store_id,
      rating,
    } = req.body;

    if (
      rating < 1 ||
      rating > 5
    ) {
      return res.status(400).json({
        message:
          "Rating must be between 1 and 5",
      });
    }

    const [existing] = await db.query(
      `
      SELECT *
      FROM ratings
      WHERE user_id=?
      AND store_id=?
      `,
      [userId, store_id]
    );

    if (existing.length > 0) {
      await db.query(
        `
        UPDATE ratings
        SET rating=?
        WHERE user_id=?
        AND store_id=?
        `,
        [
          rating,
          userId,
          store_id,
        ]
      );

      return res.status(200).json({
        message:
          "Rating updated successfully",
      });
    }

    await db.query(
      `
      INSERT INTO ratings
      (user_id,store_id,rating)
      VALUES(?,?,?)
      `,
      [
        userId,
        store_id,
        rating,
      ]
    );

    return res.status(201).json({
      message:
        "Rating submitted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getStoreRatings = async (
  req,
  res
) => {
  try {
    const { storeId } = req.params;

    const [ratings] = await db.query(
      `
      SELECT
      u.name,
      r.rating

      FROM ratings r

      JOIN users u
      ON r.user_id=u.id

      WHERE r.store_id=?
      `,
      [storeId]
    );

    return res.status(200).json(
      ratings
    );
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};