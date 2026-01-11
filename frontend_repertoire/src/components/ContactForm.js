import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function ContactForm({ initialValues = {}, onValuesChange }) {
    const [name, setName] = useState(initialValues.name || '');
    const [email, setEmail] = useState(initialValues.email || '');
    const [phone, setPhone] = useState(initialValues.phone || '');
    const handleChange = (field, value) => {
        const updatedValues = { name, email, phone };

        if (field === 'name') {
            setName(value);
            updatedValues.name = value;
        }
        if (field === 'email') {
            setEmail(value);
            updatedValues.email = value;
        }
        if (field === 'phone') {
            setPhone(value);
            updatedValues.phone = value;
        }

        if (onValuesChange) {
            onValuesChange(updatedValues);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Name</Text>
                <TextInput
                    style={styles.input}
                    placeholder="John Doe"
                    value={name}
                    onChangeText={(value) => handleChange('name', value)}
                />
            </View>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder="john@example.com"
                    value={email}
                    onChangeText={(value) => handleChange('email', value)}
                    keyboardType="email-address"
                />
            </View>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>Phone</Text>
                <TextInput
                    style={styles.input}
                    placeholder="+212 6..."
                    value={phone}
                    onChangeText={(value) => handleChange('phone', value)}
                    keyboardType="phone-pad"
                />
            </View>


        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
        fontWeight: '500',
    },
    input: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#F9F9F9',
    },
    tagInputRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    tagAddButton: {
        backgroundColor: '#00B0FF',
        width: 48,
        height: 48,
        borderRadius: 8,
        marginLeft: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tagsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 12,
    },
    tagChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E1F5FE',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#B3E5FC',
    },
    tagText: {
        fontSize: 14,
        color: '#01579B',
        marginRight: 4,
    },
});