require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./config/database');
const PORT = process.env.PORT || 2000;
const enquiryRoutes = require('./routes/enquiryRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(enquiryRoutes)


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));