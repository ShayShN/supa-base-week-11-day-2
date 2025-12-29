import { findByPassword } from "./usersD.js";
import supabase from "../supabase.js";

export const validForGetPrudocts = async (username, password) => {
    const valid = await findByPassword(username, password)
    if (!valid) {
       
    }
    const {data, error} = await supabase.from("prudocts").select("*")
        if (error) {
            throw new Error("wrong");
        }
        return data
}