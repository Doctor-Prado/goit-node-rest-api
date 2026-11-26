import { listContacts, getContactById, removeContact, addContact, updateContact as updateContactService, updateStatusContact as updateStatusContactService } from "../services/contactsServices.js";

export const getAllContacts = async (req, res) => {
    const owner = req.user._id;
    const contactsList = await listContacts({ owner });
    return res.status(200).json(contactsList)
};

export const getOneContact = async (req, res) => {
    const id = req.params.id;
    const owner = req.user._id;
    const oneContact = await getContactById(id, owner);
    return oneContact ? res.status(200).json(oneContact) : res.status(404).json({
        message: "Not found"
    })
};

export const deleteContact = async (req, res) => {
    const id = req.params.id;
    const owner = req.user._id;

    const deletedContact = await removeContact(id, owner);
    return deletedContact ? res.status(200).json(deletedContact) : res.status(404).json({
        message: "Not found"
    })
};

export const createContact = async (req, res) => {
    const { name, email, phone } = req.body;
    const owner = req.user._id;
    const newContact = await addContact(name, email, phone, owner);
    return res.status(201).json(newContact)
};

export const updateContact = async (req, res) => {
    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: "Body must have at least one field"
        });
    }

    const id = req.params.id;
    const owner = req.user._id;
    const updates = req.body;

    const updatedContact = await updateContactService(id, updates, owner);

    if (updatedContact === null) {
        return res.status(404).json({
            message: "Not found"
        });
    }

    return res.status(200).json(updatedContact);
};

export const updateStatusContact = async (req, res) => {
    const contactId = req.params.contactId;
    const favorite = req.body.favorite;
    const owner = req.user._id;

    const updatedContact = await updateContactService(
        contactId,
        { favorite },
        owner
    );

    if (updatedContact === null) {
        return res.status(404).json({
            message: "Not found",
        });
    }

    return res.status(200).json(updatedContact);
};