import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useUserProfile } from '../context/UserProfileContext';

export default function ProfileScreen({ navigation }) {
    const { userProfile, updateProfile } = useUserProfile();
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({ ...userProfile });

    const handleSave = () => {
        if (!editData.name.trim() || !editData.email.trim()) {
            Alert.alert('Erreur', 'Le nom et l\'email sont obligatoires.');
            return;
        }
        updateProfile(editData);
        setIsEditing(false);
        Alert.alert('Succès', 'Profil mis à jour avec succès !');
    };

    const handleCancel = () => {
        setEditData({ ...userProfile });
        setIsEditing(false);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialIcons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{isEditing ? 'Éditer le Profil' : 'Profil'}</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <MaterialIcons name="account-circle" size={120} color="#E0E0E0" />
                        <TouchableOpacity style={styles.editAvatarButton}>
                            <MaterialIcons name="camera-alt" size={20} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                    {!isEditing && (
                        <>
                            <Text style={styles.userName}>{userProfile.name}</Text>
                            <Text style={styles.userEmail}>{userProfile.email}</Text>
                        </>
                    )}
                </View>

                <View style={styles.infoSection}>
                    <View style={styles.infoItem}>
                        <MaterialIcons name="person" size={24} color="#00B0FF" />
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoLabel}>Nom complet</Text>
                            {isEditing ? (
                                <TextInput
                                    style={styles.input}
                                    value={editData.name}
                                    onChangeText={(text) => setEditData({ ...editData, name: text })}
                                />
                            ) : (
                                <Text style={styles.infoValue}>{userProfile.name}</Text>
                            )}
                        </View>
                    </View>

                    <View style={styles.infoItem}>
                        <MaterialIcons name="email" size={24} color="#00B0FF" />
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoLabel}>Email</Text>
                            {isEditing ? (
                                <TextInput
                                    style={styles.input}
                                    value={editData.email}
                                    onChangeText={(text) => setEditData({ ...editData, email: text })}
                                    keyboardType="email-address"
                                />
                            ) : (
                                <Text style={styles.infoValue}>{userProfile.email}</Text>
                            )}
                        </View>
                    </View>

                    <View style={styles.infoItem}>
                        <MaterialIcons name="phone" size={24} color="#00B0FF" />
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoLabel}>Téléphone</Text>
                            {isEditing ? (
                                <TextInput
                                    style={styles.input}
                                    value={editData.phone}
                                    onChangeText={(text) => setEditData({ ...editData, phone: text })}
                                    keyboardType="phone-pad"
                                />
                            ) : (
                                <Text style={styles.infoValue}>{userProfile.phone}</Text>
                            )}
                        </View>
                    </View>

                    <View style={styles.infoItem}>
                        <MaterialIcons name="info" size={24} color="#00B0FF" />
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoLabel}>Bio</Text>
                            {isEditing ? (
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    value={editData.bio}
                                    onChangeText={(text) => setEditData({ ...editData, bio: text })}
                                    multiline
                                />
                            ) : (
                                <Text style={styles.infoValue}>{userProfile.bio}</Text>
                            )}
                        </View>
                    </View>
                </View>

                {isEditing ? (
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={handleCancel}>
                            <Text style={styles.cancelButtonText}>Annuler</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
                            <Text style={styles.saveButtonText}>Enregistrer</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity style={styles.editButton} onPress={() => setIsEditing(true)}>
                        <Text style={styles.editButtonText}>Éditer le Profil</Text>
                    </TouchableOpacity>
                )}
            </ScrollView>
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
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    profileHeader: {
        alignItems: 'center',
        paddingVertical: 32,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    editAvatarButton: {
        position: 'absolute',
        right: 4,
        bottom: 4,
        backgroundColor: '#00B0FF',
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#FFF',
    },
    userName: {
        fontSize: 24,
        fontWeight: '700',
        color: '#212121',
    },
    userEmail: {
        fontSize: 14,
        color: '#757575',
        marginTop: 4,
    },
    infoSection: {
        paddingHorizontal: 24,
        marginTop: 16,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    infoTextContainer: {
        marginLeft: 16,
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        color: '#9E9E9E',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    infoValue: {
        fontSize: 16,
        color: '#212121',
        marginTop: 4,
    },
    input: {
        fontSize: 16,
        color: '#212121',
        marginTop: 4,
        borderBottomWidth: 1,
        borderBottomColor: '#00B0FF',
        paddingVertical: 4,
    },
    textArea: {
        minHeight: 60,
        textAlignVertical: 'top',
    },
    editButton: {
        marginHorizontal: 24,
        marginTop: 40,
        backgroundColor: '#00B0FF',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    editButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
    buttonContainer: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        marginTop: 40,
        justifyContent: 'space-between',
    },
    button: {
        flex: 0.48,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    saveButton: {
        backgroundColor: '#00B0FF',
    },
    cancelButton: {
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    saveButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
    cancelButtonText: {
        color: '#757575',
        fontSize: 16,
        fontWeight: '600',
    },
});
