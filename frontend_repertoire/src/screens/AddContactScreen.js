import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useContacts } from '../context/ContactsContext';
import ContactForm from '../components/ContactForm';

export default function AddContactScreen({ navigation }) {
    const { addContact } = useContacts();
    const [formValues, setFormValues] = useState({
        name: '',
        email: '',
        phone: '',
    });

    const handleSave = async () => {
        if (!formValues.name || !formValues.phone) {
            Alert.alert('Error', 'Name and phone are required');
            return;
        }
        try {
            await addContact(formValues);
            navigation.goBack();
        } catch (error) {
            // Error managed in context
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.title}>Add Contact</Text>
                <TouchableOpacity onPress={handleSave}>
                    <MaterialIcons name="check" size={24} color="#00B0FF" />
                </TouchableOpacity>
            </View>

            <ContactForm
                initialValues={formValues}
                onValuesChange={setFormValues}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        color: '#000',
    },
});