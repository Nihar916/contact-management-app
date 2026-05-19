interface ContactCardProps {
  contact: any
  editContact: any
  deleteContact: any
  setSelectedContact: any
}

function ContactCard({
  contact,
  editContact,
  deleteContact,
  setSelectedContact,
}: ContactCardProps) {
  return (
    <div className="border rounded-xl p-5 mb-5 shadow-sm bg-gray-50 hover:shadow-lg transition">
      <h2 className="text-2xl font-semibold mb-2">
        {contact.firstName} {contact.lastName}
      </h2>

      <p>
        <strong>Email:</strong> {contact.email}
      </p>

      <p>
        <strong>Phone:</strong> {contact.phone}
      </p>

      <p>
        <strong>Company:</strong> {contact.company}
      </p>

      <p>
        <strong>Status:</strong> {contact.status}
      </p>

      <p>
        <strong>Created:</strong> {contact.createdAt}
      </p>

      <div className="flex gap-4 mt-4">
        <button
          onClick={() => setSelectedContact(contact)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
        >
          View Details
        </button>

        <button
          onClick={() => editContact(contact)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Edit
        </button>

        <button
          onClick={() => deleteContact(contact.id)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default ContactCard