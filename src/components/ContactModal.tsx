interface ContactModalProps {
  selectedContact: any
  setSelectedContact: any
}

function ContactModal({
  selectedContact,
  setSelectedContact,
}: ContactModalProps) {
  if (!selectedContact) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4">
      <div className="bg-white p-6 rounded-xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-4">
          Contact Details
        </h2>

        <p>
          <strong>First Name:</strong>{" "}
          {selectedContact.firstName}
        </p>

        <p>
          <strong>Last Name:</strong>{" "}
          {selectedContact.lastName}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {selectedContact.email}
        </p>

        <p>
          <strong>Phone:</strong>{" "}
          {selectedContact.phone}
        </p>

        <p>
          <strong>Company:</strong>{" "}
          {selectedContact.company}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          {selectedContact.status}
        </p>

        <p>
          <strong>Created:</strong>{" "}
          {selectedContact.createdAt}
        </p>

        <button
          onClick={() => setSelectedContact(null)}
          className="bg-black text-white px-4 py-2 rounded-lg mt-6 w-full"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default ContactModal