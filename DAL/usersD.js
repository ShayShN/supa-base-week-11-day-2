import supabase from "../supabase.js";


export const findByPassword = async (username, password) => {
    const {data, error} = await supabase.from("users").select("*").eq("username", username).eq("password", password).single()
    if (error) return null
    return data
}