import type { Book } from "./Book";

interface KiirasProps {
  books: Book[];
  onSave: (updatedBook: Book) => void;
}

export default function Kiiras({ books, onSave }: KiirasProps) {
  const handleSave = async (book: Book) => {
    await fetch(`http://localhost:3000/books/${book.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    onSave(book);
  };

  return (
    <>
      {books.map((book) => (
        <div
          className="card"
          style={{ width: "18rem", height: "18rem" }}
          key={book.id}
        >
          <div className="card-body">
            <label>Title: </label>
            <input type="text" defaultValue={book.title} />
            <label>Author: </label>
            <input type="text" defaultValue={book.author} />
            <label>Year: </label>
            <input type="text" defaultValue={book.year} />
            <label>Category: </label>
            <select defaultValue={book.category}>
              <option value="Dystopian">Dystopian</option>
              <option value="Classic">Classic</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Romance">Romance</option>
              <option value="Science Fiction">Science Fiction</option>
              <option value="Literary Fiction">Literary Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Thriller">Thriller</option>
            </select>
            <label>Available: </label>
            <input type="checkbox" defaultChecked={book.isAvailable} />
            <label>Rating: </label>
            <input
              min="1"
              max="10"
              type="number"
              defaultValue={book.rating}
            />
            <label>Cover Color: </label>
            <input type="text" defaultValue={book.coverColor} />
            <button className="btn btn-success" onClick={() => handleSave(book)}>
              Mentes
            </button>
          </div>
        </div>
      ))}
    </>
  );
}