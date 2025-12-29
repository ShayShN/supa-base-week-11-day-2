
export const validNamePassword = async (req, res, next) => {
  try {
      const {username, password} = req.body
      if (!username || !password) {
          return res.status(404).json("username or pass empty")
      }
      next()
  } catch (err) {
    console.error(err);
  }
}