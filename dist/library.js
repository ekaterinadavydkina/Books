var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Book = /** @class */ (function () {
    function Book(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }
    Book.prototype.getTitle = function () {
        return this.title;
    };
    return Book;
}());
export { Book };
var LibraryBook = /** @class */ (function (_super) {
    __extends(LibraryBook, _super);
    function LibraryBook(title, author, year) {
        return _super.call(this, title, author, year) || this;
    }
    LibraryBook.prototype.checkout = function () {
        console.log("\u041A\u043D\u0438\u0433\u0430 \"".concat(this.title, "\" \u0432\u044B\u0434\u0430\u043D\u0430 \u043D\u0430 \u0440\u0443\u043A\u0438."));
    };
    return LibraryBook;
}(Book));
export { LibraryBook };
var DigitalBook = /** @class */ (function (_super) {
    __extends(DigitalBook, _super);
    function DigitalBook(title, author, year) {
        return _super.call(this, title, author, year) || this;
    }
    DigitalBook.prototype.checkout = function () {
        console.log("\u041A\u043D\u0438\u0433\u0430 \"".concat(this.title, "\" \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u0430 \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E."));
    };
    return DigitalBook;
}(Book));
export { DigitalBook };
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library.prototype.checkoutBook = function (title) {
        var book = this.books.find(function (b) { return b.getTitle() === title; });
        if (book) {
            book.checkout();
        }
        else {
            console.log("\u041A\u043D\u0438\u0433\u0430 \u0441 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435\u043C \"".concat(title, "\" \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430."));
        }
    };
    return Library;
}());
export { Library };
