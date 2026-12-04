
function errorHandler(err, req, res, next) {
    console.error('Lỗi:', err.message);

    const status = err.status || 500;

    if (res.headersSent) {
        return next(err);
    }

    res.status(status).render('error', {
        message: status === 500
            ? 'Đã xảy ra lỗi máy chủ!'
            : err.message
    });
}

module.exports = errorHandler;
