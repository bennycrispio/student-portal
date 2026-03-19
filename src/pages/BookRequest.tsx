import React, { useState } from 'react';

type BookRequestType = {
  studentName: string;
  studentId: string;
  bookTitle: string;
  author: string;
  reason: string;
};

const BookRequest: React.FC = () => {
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [reason, setReason] = useState('');
  const [requests, setRequests] = useState<BookRequestType[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !studentId || !bookTitle || !author || !reason) {
      alert('All fields are required!');
      return;
    }
    const newRequest = { studentName, studentId, bookTitle, author, reason };
    setRequests([...requests, newRequest]);
    setStudentName(''); setStudentId(''); setBookTitle(''); setAuthor(''); setReason('');
  };

  return (
    <div>
      <h2>Book Request Form (Controlled)</h2>
      <form onSubmit={handleSubmit}>
        <input value={studentName} onChange={e => setStudentName(e.target.value)} placeholder="Student Name" className="form-control mb-2" />
        <input value={studentId} onChange={e => setStudentId(e.target.value)} placeholder="Student ID" className="form-control mb-2" />
        <input value={bookTitle} onChange={e => setBookTitle(e.target.value)} placeholder="Book Title" className="form-control mb-2" />
        <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Author" className="form-control mb-2" />
        <textarea value={reason} onChange={e => setReason(e.target.value)} placeholder="Reason" className="form-control mb-2" />
        <button type="submit" className="btn btn-primary">Submit Request</button>
      </form>
      <h3 className="mt-3">Submitted Requests:</h3>
      <ul>
        {requests.map((r, idx) => (
          <li key={idx}>
            {r.studentName} ({r.studentId}) requested "{r.bookTitle}" by {r.author}. Reason: {r.reason}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookRequest;