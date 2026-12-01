import './App.css'
import { useState, useEffect } from 'react'
import type { Book } from './components/Book'
import Kiiras from './components/kiiras'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  useEffect(() => {
    try{
      async function beolvas() {
        const response = await fetch('http://localhost:3000/books')
        const data: Book[] = await response.json()
        setBooks(data)
      }
      beolvas()
    } catch (error) {
      console.error('Error fetching books:', error)
    }
  }, [])
  const handleBookSaved = (updatedBook: Book) => {
    setBooks(prev => prev.map(b => b.id === updatedBook.id ? updatedBook : b));
  }


  return (
    <>
    <div style={{display: "flex", justifyContent: "center", alignItems: "center", flexWrap: "wrap"}}>
  <Kiiras books={books} onSave={handleBookSaved} />
  </div>
    </>
  )
}

export default App
