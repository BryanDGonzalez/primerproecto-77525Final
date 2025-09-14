const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tienda-mangas');

    console.log(`MongoDB conectado: ${conn.connection.host}`);
  } catch (error) {
    console.error('Error conectando a MongoDB:', error);
    console.log('💡 Asegúrate de que MongoDB esté ejecutándose en tu sistema');
    console.log('💡 O usa MongoDB Atlas para una base de datos en la nube');
    process.exit(1);
  }
};

module.exports = connectDB;
