import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, Modal, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useContacts } from '../context/ContactsContext';

export default function ContactDetailsScreen({ navigation, route }) {
    const { contact } = route.params;
    const { deleteContact, getRelationships, contacts, addRelationship, removeRelationship } = useContacts();
    const [relationships, setRelationships] = useState([]);
    const [isLoadingRelations, setIsLoadingRelations] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        fetchRelations();
    }, [contact.id]);

    const fetchRelations = async () => {
        setIsLoadingRelations(true);
        try {
            const data = await getRelationships(contact.id);
            setRelationships(data);
        } catch (error) {
            console.error('Failed to fetch relations:', error);
        } finally {
            setIsLoadingRelations(false);
        }
    };

    const handleAddRelation = async (targetId, type) => {
        try {
            await addRelationship(contact.id, targetId, type);
            await fetchRelations();
            setModalVisible(false);
            Alert.alert('Succès', 'Relation ajoutée');
        } catch (error) {
            Alert.alert('Erreur', 'Impossible d\'ajouter la relation');
        }
    };

    const handleDelete = () => {
        Alert.alert('Supprimer', 'Voulez-vous supprimer ce contact ?', [
            { text: 'Annuler', style: 'cancel' },
            {
                text: 'Supprimer', style: 'destructive', onPress: () => {
                    deleteContact(contact.id);
                    navigation.navigate('ContactsList');
                }
            }
        ]);
    };

    const getRelationIcon = (type) => {
        switch (type) {
            case 'FRIEND_OF': return 'user-friends';
            case 'WORKS_WITH': return 'briefcase';
            case 'FAMILY_OF': return 'home';
            case 'BLOCKED': return 'ban';
            default: return 'link';
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>


            </View>

            <ScrollView>
                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        {contact.imageUrl ? (
                            <Image source={{ uri: contact.imageUrl }} style={styles.avatarImage} />
                        ) : (
                            <View style={styles.avatarPlaceholder}>
                                <MaterialIcons name="person" size={80} color="#FFF" />
                            </View>
                        )}
                        <TouchableOpacity
                            style={styles.editFab}
                            onPress={() => navigation.navigate('EditContact', { contact })}
                        >
                            <MaterialIcons name="edit" size={20} color="#FFF" />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.contactName}>{contact.name}</Text>

                    <View style={styles.tagsContainer}>
                        {contact.tags && contact.tags.map((tag, idx) => (
                            <View key={idx} style={styles.tagBadge}>
                                <Text style={styles.tagText}>{tag}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.quickActions}>
                        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#4CAF50' }]}>
                            <MaterialIcons name="phone" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#00B0FF' }]}>
                            <MaterialIcons name="message" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#FF5252' }]} onPress={handleDelete}>
                            <MaterialIcons name="delete" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.infoSection}>
                    <View style={styles.infoRow}>
                        <MaterialIcons name="phone" size={20} color="#666" />
                        <Text style={styles.infoValue}>{contact.phone}</Text>
                    </View>
                    {contact.email && (
                        <View style={styles.infoRow}>
                            <MaterialIcons name="email" size={20} color="#666" />
                            <Text style={styles.infoValue}>{contact.email}</Text>
                        </View>
                    )}
                </View>

                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Relations</Text>
                        <TouchableOpacity onPress={() => setModalVisible(true)}>
                            <MaterialIcons name="add" size={24} color="#00B0FF" />
                        </TouchableOpacity>
                    </View>
                    {relationships.map((rel, index) => (
                        <View key={index} style={styles.relationCard}>
                            <FontAwesome5 name={getRelationIcon(rel.type)} size={16} color="#00B0FF" style={{ width: 24 }} />
                            <View style={{ flex: 1, marginLeft: 12 }}>
                                <Text style={styles.relName}>{rel.contact.name}</Text>
                                <Text style={styles.relType}>{rel.type}</Text>
                            </View>
                            <TouchableOpacity onPress={async () => {
                                await removeRelationship(contact.id, rel.contact.id, rel.type);
                                await fetchRelations();
                            }}>
                                <MaterialIcons name="close" size={20} color="#FF5252" />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Timeline & Notes</Text>
                    <View style={styles.timelineItem}>
                        <View style={styles.timelineDot} />
                        <View style={styles.timelineContent}>
                            <Text style={styles.timelineDate}>Aujourd'hui, 15:00</Text>
                            <Text style={styles.timelineNote}>Ajouté au répertoire.</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalView}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Ajouter une relation</Text>
                        <TouchableOpacity onPress={() => setModalVisible(false)}>
                            <MaterialIcons name="close" size={24} color="#000" />
                        </TouchableOpacity>
                    </View>
                    <ScrollView contentContainerStyle={styles.modalContent}>
                        {contacts.filter(c => c.id !== contact.id).map(c => (
                            <View key={c.id} style={styles.modalContactItem}>
                                <Text style={styles.modalContactName}>{c.name}</Text>
                                <View style={styles.modalActionButtons}>
                                    <TouchableOpacity onPress={() => handleAddRelation(c.id, 'FRIEND_OF')} style={[styles.modalAddButton, { backgroundColor: '#4CAF50' }]}>
                                        <MaterialIcons name="person" size={14} color="#FFF" />
                                        <Text style={styles.modalAddButtonText}>Ami</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => handleAddRelation(c.id, 'WORKS_WITH')} style={[styles.modalAddButton, { backgroundColor: '#2196F3' }]}>
                                        <MaterialIcons name="work" size={14} color="#FFF" />
                                        <Text style={styles.modalAddButtonText}>Pro</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => handleAddRelation(c.id, 'FAMILY_OF')} style={[styles.modalAddButton, { backgroundColor: '#9C27B0' }]}>
                                        <MaterialIcons name="home" size={14} color="#FFF" />
                                        <Text style={styles.modalAddButtonText}>Famille</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ))}
                    </ScrollView>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#FFF' },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    profileCard: { backgroundColor: '#FFF', alignItems: 'center', paddingVertical: 32, marginBottom: 12 },
    avatarContainer: { position: 'relative' },
    avatarImage: { width: 120, height: 120, borderRadius: 60 },
    avatarPlaceholder: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#E0E0E0', justifyContent: 'center', alignItems: 'center' },
    editFab: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#00B0FF', padding: 8, borderRadius: 20, borderWidth: 3, borderColor: '#FFF' },
    contactName: { fontSize: 24, fontWeight: 'bold', marginTop: 16 },
    tagsContainer: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12, justifyContent: 'center' },
    tagBadge: { backgroundColor: '#E1F5FE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, margin: 4 },
    tagText: { color: '#01579B', fontSize: 12, fontWeight: '600' },
    quickActions: { flexDirection: 'row', marginTop: 24 },
    actionBtn: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginHorizontal: 10, elevation: 2 },
    infoSection: { backgroundColor: '#FFF', padding: 16, marginBottom: 12 },
    infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    infoValue: { marginLeft: 12, fontSize: 16, color: '#333' },
    section: { backgroundColor: '#FFF', padding: 16, marginBottom: 12 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#666' },
    relationCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', padding: 12, borderRadius: 12, marginBottom: 8 },
    relName: { fontSize: 16, fontWeight: '600' },
    relType: { fontSize: 12, color: '#999' },
    timelineItem: { flexDirection: 'row', marginTop: 16 },
    timelineDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#00B0FF', marginTop: 4 },
    timelineContent: { marginLeft: 12, flex: 1, paddingBottom: 16, borderLeftWidth: 1, borderLeftColor: '#E0E0E0', paddingLeft: 16 },
    timelineDate: { fontSize: 12, color: '#999' },
    timelineNote: { fontSize: 14, color: '#333', marginTop: 4 },
    modalView: {
        flex: 1,
        marginTop: 50,
        backgroundColor: "white",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee'
    },
    modalTitle: { fontSize: 18, fontWeight: 'bold' },
    modalContent: { padding: 16 },
    modalContactItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0'
    },
    modalContactName: { fontSize: 16, fontWeight: '500', flex: 1 },
    modalActionButtons: { flexDirection: 'row' },
    modalAddButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 16,
        marginLeft: 6,
    },
    modalAddButtonText: { color: '#FFF', fontSize: 12, fontWeight: 'bold', marginLeft: 4 },
});
