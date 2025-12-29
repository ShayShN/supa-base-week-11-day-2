import { findByPassword } from "../DAL/usersD.js";


export const validateUser = async (req, res) => {
    const {username,password} = req.body
    const foundValid = await findByPassword(username, password)
    if (!foundValid) {
        return res.status(404).json("Wrong username or password")
    }
    console.log(foundValid);
    
    res.json("Login successful")

}