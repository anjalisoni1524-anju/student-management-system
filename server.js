require('dotenv').config();
const app = require('./app');
const connectDB = require('./src/config/connect');

const PORT = process.env.PORT || 3000;

connectDB();

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
});