module.exports =(req, res, next) => {
    console.log()
    console.log('Passe no middleware global');
    console.log()
    next();
}