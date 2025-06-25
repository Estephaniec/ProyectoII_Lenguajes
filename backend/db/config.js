const mongoose = require('mongoose');

const connectToDatabase = async () => {
    const stringConnection = process.env.DB_CNN;
    try {
        await mongoose.connect(stringConnection);
        console.log('Conexión a la base de datos establecida');
    } catch (error) {
        console.error('Error al conectar a la base de datos:', error);
    }
}

module.exports = connectToDatabase;
