
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// Xem danh sách và tìm kiếm
router.get('/', bookController.index);

// Thêm sách
router.get('/add', bookController.addForm);
router.post('/add', bookController.add);

// Xem chi tiết
router.get('/detail/:id', bookController.detail);

// Sửa sách
router.get('/edit/:id', bookController.editForm);
router.post('/edit/:id', bookController.edit);

// Xóa sách
router.post('/delete/:id', bookController.delete);

module.exports = router;
