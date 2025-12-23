const adminAuth = (req, res, next) => {
    console.log("checking")
    const token = "333";
    const isAdminAuthorized = token === "333";
    if (!isAdminAuthorized) {
        res.status(401).send("Access denied")
    } else {
        next();
    }
}
const userAuth = (req, res, next) => {
        console.log("checking")
    const token = "1212";
    const userAuthAccess = token === "121";
    if (!userAuthAccess) {
        res.status(401).send("no Access")
    } else {
        next();
    }

    
}
module.exports = {
    adminAuth,userAuth
}

