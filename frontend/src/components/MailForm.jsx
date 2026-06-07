import { useState } from "react";
import axios from "axios";

export default function MailForm() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [recipients, setRecipients] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/mails", {
        subject,
        body,
        recipients: recipients.split(","),
      });
      alert("Mail sent successfully!");
      setSubject("");
      setBody("");
      setRecipients("");
    } catch (error) {
      alert("Error sending mail");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-96">
      <h2 className="text-xl font-bold mb-4">Send Bulk Mail</h2>
      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="w-full p-2 border mb-3 rounded"
      />
      <textarea
        placeholder="Email body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className="w-full p-2 border mb-3 rounded"
      />
      <input
        type="text"
        placeholder="Recipients (comma separated)"
        value={recipients}
        onChange={(e) => setRecipients(e.target.value)}
        className="w-full p-2 border mb-3 rounded"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Send
      </button>
    </form>
  );
}
