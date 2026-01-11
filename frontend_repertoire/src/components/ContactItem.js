import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function ContactItem({ contact, onPress }) {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            {contact.imageUrl ? (
                <Image source={{ uri: contact.imageUrl }} style={styles.avatarImage} />
            ) : (
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {contact.name.charAt(0).toUpperCase()}
                    </Text>
                </View>
            )}

            <View style={styles.info}>
                <Text style={styles.name}>{contact.name}</Text>
                <Text style={styles.phone}>{contact.phone}</Text>
                {contact.tags && contact.tags.length > 0 && (
                    <View style={styles.tagsContainer}>
                        {contact.tags.slice(0, 2).map((tag, idx) => (
                            <View key={idx} style={styles.tagBadge}>
                                <Text style={styles.tagText}>{tag}</Text>
                            </View>
                        ))}
                        {contact.tags.length > 2 && (
                            <Text style={styles.moreTags}>+{contact.tags.length - 2}</Text>
                        )}
                    </View>
                )}
            </View>

            <MaterialIcons name="chevron-right" size={24} color="#CCC" />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#00B0FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarImage: {
        width: 48,
        height: 48,
        borderRadius: 24,
    },
    avatarText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    info: {
        flex: 1,
        marginLeft: 16,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#212121',
    },
    phone: {
        fontSize: 14,
        color: '#757575',
        marginTop: 2,
    },
    tagsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    tagBadge: {
        backgroundColor: '#E1F5FE',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
        marginRight: 4,
    },
    tagText: {
        fontSize: 10,
        color: '#01579B',
        fontWeight: '600',
    },
    moreTags: {
        fontSize: 10,
        color: '#9E9E9E',
    }
});