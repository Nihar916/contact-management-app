import { useEffect, useState } from "react"
import { mockContacts } from "./data/mockContacts"

import SearchBar from "./components/SearchBar"
import FilterButtons from "./components/FilterButtons"
import ContactForm from "./components/ContactForm"
import ContactCard from "./components/ContactCard"
import ContactModal from "./components/ContactModal"

function App() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")

  const [contacts, setContacts] = useState(() => {
    const savedContacts = localStorage.getItem("contacts")
    return savedContacts ? JSON.parse(savedContacts) : mockContacts
  })

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [company, setCompany] = useState("")
  const [status, setStatus] = useState("Active")

  const [editingId, setEditingId] = useState<string | null>(null)

  const [selectedContact, setSelectedContact] = useState<any | null>(null)

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts))
  }, [contacts])

  const filteredContacts = contacts.filter((contact: any) => {
    const matchesSearch =
      `${contact.firstName} ${contact.lastName} ${contact.email}`
        .toLowerCase()
        .includes(search.toLowerCase())

    const matchesStatus =
      statusFilter === "All"
        ? true
        : contact.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const resetForm = () => {
    setFirstName("")
    setLastName("")
    setEmail("")
    setPhone("")
    setCompany("")
    setStatus("Active")
    setEditingId(null)
  }

  const addOrUpdateContact = () => {
    if (!firstName || !email || !phone) {
      alert("First Name, Email and Phone are required")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {
      alert("Please enter valid email")
      return
    }

    if (editingId) {
      const updatedContacts = contacts.map((contact: any) =>
        contact.id === editingId
          ? {
              ...contact,
              firstName,
              lastName,
              email,
              phone,
              company,
              status,
            }
          : contact
      )

      setContacts(updatedContacts)
    } else {
      const newContact = {
        id: Date.now().toString(),
        firstName,
        lastName,
        email,
        phone,
        company,
        status,
        createdAt: new Date().toLocaleDateString(),
      }

      setContacts([...contacts, newContact])
    }

    resetForm()
  }

  const deleteContact = (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this contact?"
    )

    if (confirmDelete) {
      const updatedContacts = contacts.filter(
        (contact: any) => contact.id !== id
      )

      setContacts(updatedContacts)
    }
  }

  const editContact = (contact: any) => {
    setFirstName(contact.firstName)
    setLastName(contact.lastName)
    setEmail(contact.email)
    setPhone(contact.phone)
    setCompany(contact.company)
    setStatus(contact.status)
    setEditingId(contact.id)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Contact Management App
        </h1>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <ContactForm
          firstName={firstName}
          setFirstName={setFirstName}
          lastName={lastName}
          setLastName={setLastName}
          email={email}
          setEmail={setEmail}
          phone={phone}
          setPhone={setPhone}
          company={company}
          setCompany={setCompany}
          status={status}
          setStatus={setStatus}
          addOrUpdateContact={addOrUpdateContact}
          editingId={editingId}
        />

        <FilterButtons
          setStatusFilter={setStatusFilter}
        />

        {filteredContacts.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            No contacts found
          </div>
        ) : (
          filteredContacts.map((contact: any) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              editContact={editContact}
              deleteContact={deleteContact}
              setSelectedContact={setSelectedContact}
            />
          ))
        )}

        <ContactModal
          selectedContact={selectedContact}
          setSelectedContact={setSelectedContact}
        />
      </div>
    </div>
  )
}

export default App