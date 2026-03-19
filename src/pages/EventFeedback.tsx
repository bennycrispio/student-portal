import React, { useRef } from 'react';

const EventFeedback: React.FC = () => {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const feedbackRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameRef.current?.value || !emailRef.current?.value || !feedbackRef.current?.value) {
      alert('All fields are required!');
      return;
    }
    console.log({
      name: nameRef.current.value,
      email: emailRef.current.value,
      feedback: feedbackRef.current.value,
    });
    alert('Feedback submitted! Check console.');
    (e.currentTarget as HTMLFormElement).reset();
  };

  return (
    <div>
      <h2>Event Feedback Form (Uncontrolled)</h2>
      <p>Submit your feedback about university events.</p>
      <form onSubmit={handleSubmit}>
        <input ref={nameRef} placeholder="Name" className="form-control mb-2" />
        <input ref={emailRef} placeholder="Email" className="form-control mb-2" />
        <textarea ref={feedbackRef} placeholder="Feedback" className="form-control mb-2" />
        <button type="submit" className="btn btn-success">Submit Feedback</button>
      </form>
    </div>
  );
};

export default EventFeedback;