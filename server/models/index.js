// models/index.js
import { User } from './User.js';
import { Book } from './Book.js';
import { Favorite } from './Favorite.js';


// 1. User <-> Favorite (One-to-Many)
User.hasMany(Favorite, { 
    foreignKey: 'userId',
    onDelete: 'CASCADE' // If a user is deleted, their favorites are removed
});
Favorite.belongsTo(User, { 
    foreignKey: 'userId' 
});

// 2. Book <-> Favorite (One-to-Many)
// The 'as: book' is critical because your controller uses: include: [{ model: Book, as: 'book' }]
Book.hasMany(Favorite, { 
    foreignKey: 'bookId',
    onDelete: 'CASCADE' // If a book is deleted from local DB, favorite links are removed
});
Favorite.belongsTo(Book, { 
    as: 'book', 
    foreignKey: 'bookId' 
});

export { User, Book, Favorite };