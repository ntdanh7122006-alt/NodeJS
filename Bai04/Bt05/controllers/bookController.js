
const Book = require('../models/bookModel');

const validateBook = (data) => {
    const { id, name, author, category, year, quantity } = data;

    if (!id || !name || !author || !category ||
        year === '' || quantity === '') {
        throw new Error('Vui lòng nhập đầy đủ thông tin sách!');
    }

    const currentYear = new Date().getFullYear();

    if (!Number.isInteger(Number(year)) ||
        Number(year) < 1 || Number(year) > currentYear) {
        throw new Error('Năm xuất bản không hợp lệ!');
    }

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
        throw new Error('Số lượng phải là số nguyên không âm!');
    }

    return {
        id: String(id).trim(),
        name: String(name).trim(),
        author: String(author).trim(),
        category: String(category).trim(),
        year: Number(year),
        quantity: Number(quantity)
    };
};

const bookController = {
    index(req, res) {
        const search = req.query.search || '';

        res.render('books', {
            books: Book.getAll(search),
            search
        });
    },

    detail(req, res, next) {
        const book = Book.getById(req.params.id);

        if (!book) {
            const error = new Error('Không tìm thấy sách!');
            error.status = 404;
            return next(error);
        }

        res.render('detail', { book });
    },

    addForm(req, res) {
        res.render('form', {
            book: null,
            action: '/add',
            title: 'Thêm sách mới'
        });
    },

    add(req, res, next) {
        try {
            const data = validateBook(req.body);
            Book.create(data);
            res.redirect('/');
        } catch (error) {
            res.status(400).render('error', {
                message: error.message
            });
        }
    },

    editForm(req, res, next) {
        const book = Book.getById(req.params.id);

        if (!book) {
            const error = new Error('Không tìm thấy sách!');
            error.status = 404;
            return next(error);
        }

        res.render('form', {
            book,
            action: `/edit/${book.id}`,
            title: 'Cập nhật sách'
        });
    },

    edit(req, res) {
        try {
            const data = validateBook({
                ...req.body,
                id: req.params.id
            });

            Book.update(req.params.id, data);
            res.redirect('/');
        } catch (error) {
            res.status(400).render('error', {
                message: error.message
            });
        }
    },

    delete(req, res, next) {
        try {
            Book.delete(req.params.id);
            res.redirect('/');
        } catch (error) {
            next(error);
        }
    }
};

module.exports = bookController;
