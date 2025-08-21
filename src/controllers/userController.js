import userSevice from "../services/userService";
let handleLogin = async (req, res) => {
    let email = req.body.email;
    let password = req.body.password;
    if (!email || !password) {
        return res.status(500).json({
            errCode: 1,
            message: 'Missing inputs parameter',
        })
    }
    let userData = await userSevice.handleUserLogin(email, password);
    return res.status(200).json({
        errCode: userData.errCode,
        message: userData.errMessage,
        user: userData.user ? userData.user : {}
    })
}
let handleGetAllUsers = async (req, res) => {
    let id = req.query.id;
    if (!id) {
        return res.status(200).json({
            errCode: 1,
            errMessage: 'Missing required parameter',
            users: []
        })
    }
    let users = await userSevice.getAllUsers(id);

    return res.status(200).json({
        errCode: 0,
        errMessage: 'OK',
        users
    })
}
let handleCreateNewUser = async (req, res) => {
    let mesage = await userSevice.createNewUser(req.body);
    // console.log(mesage);
    return res.status(200).json(mesage);
}
let handleDeleteUser = async (req, res) => {
    if (!req.body.id) {
        return res.status(200).json({
            errCode: 1,
            errMessage: "missing required parameters"
        })
    }
    let mesage = await userSevice.deleteUser(req.body.id);
    // console.log(mesage);
    return res.status(200).json(mesage);
}
let handleEditUser = async (req, res) => {
    let data = req.body;
    let mesage = await userSevice.updateUserData(data);
    return res.status(200).json(mesage)
}
let getAllCode = async (req, res) => {
    try {
        let data = await userSevice.getAllCodeService(req.query.type);
        return res.status(200).json(data);
    } catch (e) {
        console.log('get allcode error', e)
        return res.status(200).json({
            errCode: -1,
            errMessage: 'Error from server',
        })
    }
}
module.exports = {
    handleLogin: handleLogin,
    handleGetAllUsers: handleGetAllUsers,
    handleCreateNewUser: handleCreateNewUser,
    handleEditUser: handleEditUser,
    handleDeleteUser: handleDeleteUser,
    getAllCode: getAllCode,
}