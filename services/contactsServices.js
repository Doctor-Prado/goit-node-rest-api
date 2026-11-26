import Contact from "../models/contact.js";

export async function listContacts({ owner }) {
    const contacts = await Contact.find({ owner });
    return contacts;
}

export async function getContactById(contactId, owner) {
    const contact = await Contact.findOne({
        _id: contactId,
        owner
    });
    return contact;
}

export async function removeContact(contactId, owner) {
    const contactToRemove = await Contact.findOneAndDelete({
        _id: contactId,
        owner
    });
    return contactToRemove
}

export async function addContact(name, email, phone, owner) {
    const contactCreate = await Contact.create({
        name,
        email,
        phone,
        owner
    });
    return contactCreate
}

export async function updateContact(contactId, updates, owner) {
    return await Contact.findOneAndUpdate({
        _id: contactId,
        owner
    }, updates, {
        returnDocument: "after",
        runValidators: true
    })
}

export async function updateStatusContact(contactId, body) {
    return await Contact.findByIdAndUpdate(contactId, body, {
        returnDocument: "after",
        runValidators: true
    })
}