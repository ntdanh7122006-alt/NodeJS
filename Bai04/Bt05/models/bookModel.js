
let books = [
    { id: 'S001', name: 'Dế Mèn Phiêu Lưu Ký', author: 'Tô Hoài', category: 'Văn học', year: 1941, quantity: 20 },
    { id: 'S002', name: 'Nhà Giả Kim', author: 'Paulo Coelho', category: 'Tiểu thuyết', year: 1988, quantity: 15 },
    { id: 'S003', name: 'Đắc Nhân Tâm', author: 'Dale Carnegie', category: 'Kỹ năng sống', year: 1936, quantity: 30 },
    { id: 'S004', name: 'Tuổi Trẻ Đáng Giá Bao Nhiêu', author: 'Rosie Nguyễn', category: 'Kỹ năng sống', year: 2016, quantity: 12 },
    { id: 'S005', name: 'Cho Tôi Xin Một Vé Đi Tuổi Thơ', author: 'Nguyễn Nhật Ánh', category: 'Văn học', year: 2008, quantity: 18 },
    { id: 'S006', name: 'Harry Potter', author: 'J.K. Rowling', category: 'Fantasy', year: 1997, quantity: 25 },
    { id: 'S007', name: 'Lập Trình JavaScript Cơ Bản', author: 'Nguyễn Văn A', category: 'Công nghệ', year: 2022, quantity: 10 },
    { id: 'S008', name: 'Tôi Thấy Hoa Vàng Trên Cỏ Xanh', author: 'Nguyễn Nhật Ánh', category: 'Văn học', year: 2010, quantity: 16 },
    { id: 'S009', name: 'Sapiens Lược Sử Loài Người', author: 'Yuval Noah Harari', category: 'Lịch sử', year: 2011, quantity: 14 },
    { id: 'S010', name: 'Không Gia Đình', author: 'Hector Malot', category: 'Văn học', year: 1878, quantity: 22 }
];

const Book = {
    getAll(search = '') {
        const keyword = search.toLowerCase().trim();

        return books.filter(book =>
            book.name.toLowerCase().includes(keyword) ||
            book.author.toLowerCase().includes(keyword) ||
            book.id.toLowerCase().includes(keyword)
        );
    },

    getById(id) {
        return books.find(book => book.id === id);
    },

    create(data) {
        if (this.getById(data.id)) {
            throw new Error('Mã sách đã tồn tại!');
        }

        books.push(data);
        return data;
    },

    update(id, data) {
        const index = books.findIndex(book => book.id === id);

        if (index === -1) {
            throw new Error('Không tìm thấy sách!');
        }

        books[index] = { ...data, id };
        return books[index];
    },

    delete(id) {
        const index = books.findIndex(book => book.id === id);

        if (index === -1) {
            throw new Error('Không tìm thấy sách!');
        }

        books.splice(index, 1);
    }
};

module.exports = Book;
