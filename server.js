require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./config/database');
const PORT = process.env.PORT || 2000;
const enquiryRoutes = require('./routes/EnquiryRoutes');
const quoteRoutes = require('./routes/requestaquote');
const morgan = require('morgan')
const app = express();

app.use(cors({
    origin:'*'
}));
app.use(morgan())
app.use(express.json());
app.use(enquiryRoutes)
app.use(quoteRoutes)


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));