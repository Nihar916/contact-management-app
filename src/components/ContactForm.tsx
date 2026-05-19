interface ContactFormProps {
  firstName: string
  setFirstName: any
  lastName: string
  setLastName: any
  email: string
  setEmail: any
  phone: string
  setPhone: any
  company: string
  setCompany: any
  status: string
  setStatus: any
  addOrUpdateContact: any
  editingId: string | null
}

function ContactForm({
  firstName,
  setFirstName,
  lastName,
  setLastName,
  email,
  setEmail,
  phone,
  setPhone,
  company,
  setCompany,
  status,
  setStatus,
  addOrUpdateContact,
  editingId,
}: ContactFormProps) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <button
        onClick={addOrUpdateContact}
        className="bg-black text-white px-6 py-3 rounded-lg mb-6 hover:bg-gray-800 transition"
      >
        {editingId ? "Update Contact" : "Add Contact"}
      </button>
    </>
  )
}

export default ContactForm