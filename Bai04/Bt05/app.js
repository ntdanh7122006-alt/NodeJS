
const express = require('express');
const path = require('path');

const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Middleware ghi nhật ký
app.use(logger);

// Routes
app.use('/', bookRoutes);

// Trang không tồn tại
app.use((req, res, next) => {
    const error = new Error('Trang bạn tìm không tồn tại!');
    error.status = 404;
    next(error);
});

// Middleware xử lý lỗi
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
