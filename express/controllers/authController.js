export const addUser = async  (req,res) => {
    const {name,email,password} = req.body
    const greeting = `hello ${name}`
    res.json({greeting})
}

export const deleteuser = async  (req,res) => {

}