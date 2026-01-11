import React, { createContext, useState, useContext, useEffect } from 'react';
import { contactsAPI, relationshipsAPI } from '../services/api';
import { Alert } from 'react-native';
import { NativeContactService } from '../services/NativeContactService';

const ContactsContext = createContext();

export const ContactsProvider = ({ children }) => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        try {
            setLoading(true);
            const data = await contactsAPI.getAllContacts();
            setContacts(data);
        } catch (error) {
            console.error('Error loading contacts:', error);
        } finally {
            setLoading(false);
        }
    };

    const addContact = async (contact) => {
        try {
            setLoading(true);
            const newContact = await contactsAPI.createContact(contact);
            await loadContacts();
            return newContact;
        } catch (error) {
            console.error('Error adding contact:', error);
            Alert.alert('Error', 'Failed to add contact');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const updateContact = async (id, updatedContact) => {
        try {
            setLoading(true);
            const updated = await contactsAPI.updateContact(id, updatedContact);
            await loadContacts();
            return updated;
        } catch (error) {
            console.error('Error updating contact:', error);
            Alert.alert('Error', 'Failed to update contact');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const deleteContact = async (id) => {
        try {
            setLoading(true);
            await contactsAPI.deleteContact(id);
            setContacts(contacts.filter(contact => contact.id !== id));
        } catch (error) {
            console.error('Error deleting contact:', error);
            Alert.alert('Error', 'Failed to delete contact');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const importNativeContacts = async () => {
        try {
            setLoading(true);
            const imported = await NativeContactService.importContacts();
            if (imported && imported.length > 0) {
                let successCount = 0;
                for (const contact of imported) {
                    try {
                        await contactsAPI.createContact(contact);
                        successCount++;
                    } catch (e) {
                        console.error('Failed to import contact:', contact.name);
                    }
                }
                await loadContacts();
                Alert.alert('Success', `${successCount} contacts imported successfully.`);
            }
        } catch (error) {
            console.error('Import failed:', error);
            Alert.alert('Error', 'Failed to import contacts.');
        } finally {
            setLoading(false);
        }
    };



    const getRelationships = async (contactId) => {
        try {
            return await relationshipsAPI.getRelations(contactId);
        } catch (error) {
            console.error('Error fetching relationships:', error);
            return [];
        }
    };

    const addRelationship = async (fromId, toId, type) => {
        try {
            setLoading(true);
            let result;
            switch (type) {
                case 'FRIEND_OF': result = await relationshipsAPI.addFriend(fromId, toId); break;
                case 'WORKS_WITH': result = await relationshipsAPI.addWork(fromId, toId); break;
                case 'FAMILY_OF': result = await relationshipsAPI.addFamily(fromId, toId); break;
                case 'BLOCKED': result = await relationshipsAPI.blockContact(fromId, toId); break;
                default: throw new Error('Invalid relationship type');
            }
            return result;
        } catch (error) {
            console.error('Error adding relationship:', error);
            Alert.alert('Error', 'Failed to add relationship');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const removeRelationship = async (fromId, toId, type) => {
        try {
            setLoading(true);
            let result;
            switch (type) {
                case 'FRIEND_OF': result = await relationshipsAPI.removeFriend(fromId, toId); break;
                case 'WORKS_WITH': result = await relationshipsAPI.removeWork(fromId, toId); break;
                case 'FAMILY_OF': result = await relationshipsAPI.removeFamily(fromId, toId); break;
                case 'BLOCKED': result = await relationshipsAPI.unblockContact(fromId, toId); break;
                // Add cases for removing history (hard delete)
                case 'WAS_FRIEND_OF':
                case 'WAS_FAMILY_OF':
                case 'WAS_WORKS_WITH':
                case 'WAS_BLOCKED':
                    result = await relationshipsAPI.deleteRelationship(fromId, toId, type);
                    break;
                default: throw new Error('Relationship type not removable');
            }
            return result;
        } catch (error) {
            console.error('Error removing relationship:', error);
            Alert.alert('Error', 'Failed to remove relationship');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    return (
        <ContactsContext.Provider value={{
            contacts,
            loading,
            addContact,
            updateContact,
            deleteContact,
            getRelationships,
            addRelationship,
            removeRelationship,
            importNativeContacts,

            refreshContacts: loadContacts
        }}>
            {children}
        </ContactsContext.Provider>
    );
};

export const useContacts = () => useContext(ContactsContext);