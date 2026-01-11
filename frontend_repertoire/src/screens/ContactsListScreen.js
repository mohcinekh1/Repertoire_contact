import React, { useState } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text, ActivityIndicator, TextInput, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useContacts } from '../context/ContactsContext';
import ContactItem from '../components/ContactItem';
import EmptyState from '../components/EmptyState';

export default function ContactsListScreen({ navigation }) {
    const { contacts, loading, importNativeContacts } = useContacts();
    const [showMenu, setShowMenu] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearch, setShowSearch] = useState(false);

    const handleImport = async () => {
        setShowMenu(false);
        await importNativeContacts();
    };

    const filteredContacts = contacts.filter(contact => {
        const query = searchQuery.toLowerCase();
        const name = contact.name ? contact.name.toLowerCase() : '';
        const phone = contact.phone ? contact.phone.toLowerCase() : '';
        return name.includes(query) || phone.includes(query);
    });

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                {showSearch ? (
                    <View style={styles.searchContainer}>
                        <TouchableOpacity onPress={() => { setShowSearch(false); setSearchQuery(''); Keyboard.dismiss(); }}>
                            <MaterialIcons name="arrow-back" size={24} color="#000" />
                        </TouchableOpacity>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Rechercher..."
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            autoFocus
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => setSearchQuery('')}>
                                <MaterialIcons name="close" size={20} color="#666" />
                            </TouchableOpacity>
                        )}
                    </View>
                ) : (
                    <>
                        <Text style={styles.headerTitle}>Contacts</Text>
                        <View style={styles.headerIcons}>
                            <TouchableOpacity style={styles.headerIcon} onPress={() => setShowSearch(true)}>
                                <MaterialIcons name="search" size={24} color="#000" />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.headerIcon}
                                onPress={() => setShowMenu(!showMenu)}
                            >
                                <MaterialIcons name="more-vert" size={24} color="#000" />
                            </TouchableOpacity>
                        </View>
                    </>
                )}

                {showMenu && (
                    <View style={styles.menuOverlay}>
                        <TouchableOpacity
                            style={styles.menuBackground}
                            onPress={() => setShowMenu(false)}
                        />
                        <View style={styles.menu}>
                            <TouchableOpacity style={styles.menuItem} onPress={handleImport}>
                                <MaterialIcons name="file-download" size={20} color="#444" />
                                <Text style={styles.menuText}>Explorer Import</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.menuItem}
                                onPress={() => { setShowMenu(false); navigation.navigate('Profile'); }}
                            >
                                <MaterialIcons name="person" size={20} color="#444" />
                                <Text style={styles.menuText}>Profile</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.menuItem}
                                onPress={() => { setShowMenu(false); navigation.navigate('Settings'); }}
                            >
                                <MaterialIcons name="settings" size={20} color="#444" />
                                <Text style={styles.menuText}>Settings</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </View>

            {loading && contacts.length === 0 ? (
                <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color="#00B0FF" />
                </View>
            ) : (
                <FlatList
                    data={filteredContacts}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ContactItem
                            contact={item}
                            onPress={() => navigation.navigate('ContactDetails', { contact: item })}
                        />
                    )}
                    ListEmptyComponent={<EmptyState />}
                    contentContainerStyle={filteredContacts.length === 0 ? { flex: 1 } : { paddingBottom: 80 }}
                />
            )}

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('AddContact')}
            >
                <MaterialIcons name="add" size={30} color="#FFF" />
            </TouchableOpacity>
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
        zIndex: 100,
        height: 60,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#000',
    },
    headerIcons: {
        flexDirection: 'row',
    },
    headerIcon: {
        marginLeft: 16,
        padding: 4,
    },
    searchContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
        paddingHorizontal: 8,
        height: 40,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: 16,
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fab: {
        position: 'absolute',
        right: 16,
        bottom: 16,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#00B0FF',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    menuOverlay: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: '100%',
        height: '100%',
        zIndex: 1000,
    },
    menuBackground: {
        position: 'absolute',
        top: -100,
        right: -100,
        width: 3000,
        height: 3000,
        backgroundColor: 'rgba(0,0,0,0.02)',
    },
    menu: {
        position: 'absolute',
        top: 45,
        right: 10,
        backgroundColor: '#FFF',
        borderRadius: 12,
        paddingVertical: 8,
        minWidth: 180,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    menuText: {
        fontSize: 16,
        color: '#222',
        marginLeft: 12,
        fontWeight: '500',
    },
});