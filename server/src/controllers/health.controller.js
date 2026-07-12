const getHealth = (req, res) => {

    res.status(200).json({
        status: "UP",
        version: "1.0.0",
        environment: process.env.NODE_ENV || "development",
        timestamp: new Date()
    });

};

module.exports = {
    getHealth
};