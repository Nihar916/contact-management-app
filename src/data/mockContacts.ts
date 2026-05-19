import type { Contact } from "../types/contact"

export const mockContacts: Contact[] = [
  {
    id: "1",
    firstName: "Nihar",
    lastName: "Kumar",
    email: "nihar@gmail.com",
    phone: "8678970897",
    company: "IBM",
    status: "Active",
    createdAt: new Date().toLocaleDateString(),
  },

  {
    id: "2",
    firstName: "Rahul",
    lastName: "Sharma",
    email: "rahul@gmail.com",
    phone: "9999999999",
    company: "Infosys",
    status: "Inactive",
    createdAt: new Date().toLocaleDateString(),
  },
]