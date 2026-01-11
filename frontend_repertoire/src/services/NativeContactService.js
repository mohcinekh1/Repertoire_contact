import * as Contacts from 'expo-contacts';
import { Alert } from 'react-native';

export const NativeContactService = {
    importContacts: async () => {
        const { status } = await Contacts.requestPermissionsAsync();
        if (status === 'granted') {
            const { data } = await Contacts.getContactsAsync({
                fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails, Contacts.Fields.Image],
            });

            if (data.length > 0) {
                return data.map(contact => ({
                    name: contact.name,
                    phone: contact.phoneNumbers?.[0]?.number || '',
                    email: contact.emails?.[0]?.email || '',
                    imageUrl: contact.imageAvailable ? contact.image?.uri : null,
                    tags: ['Imported'],
                }));
            }
            return [];
        } else {
            Alert.alert('Permission denied', 'We need permission to access your contacts.');
            return null;
        }
    },


};
