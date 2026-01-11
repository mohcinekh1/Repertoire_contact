import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function SettingsScreen({ navigation }) {
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(false);

    const SettingItem = ({ icon, title, value, onToggle, type = 'toggle' }) => (
        <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
                <MaterialIcons name={icon} size={24} color="#616161" />
                <Text style={styles.settingTitle}>{title}</Text>
            </View>
            {type === 'toggle' ? (
                <Switch
                    value={value}
                    onValueChange={onToggle}
                    trackColor={{ false: '#D1D1D1', true: '#B3E5FC' }}
                    thumbColor={value ? '#00B0FF' : '#F5F5F5'}
                />
            ) : (
                <MaterialIcons name="chevron-right" size={24} color="#BDBDBD" />
            )}
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialIcons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>General</Text>
                    <SettingItem
                        icon="notifications"
                        title="Notifications"
                        value={notifications}
                        onToggle={() => setNotifications(!notifications)}
                    />
                    <SettingItem
                        icon="dark-mode"
                        title="Dark Mode"
                        value={darkMode}
                        onToggle={() => setDarkMode(!darkMode)}
                    />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account</Text>
                    <TouchableOpacity>
                        <SettingItem icon="security" title="Privacy & Security" type="link" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <SettingItem icon="help" title="Help & Support" type="link" />
                    </TouchableOpacity>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About</Text>
                    <SettingItem icon="info" title="Version" type="text" />
                    <View style={styles.versionContainer}>
                        <Text style={styles.versionText}>1.0.0</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFF',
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
    section: {
        marginTop: 24,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#F0F0F0',
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#9E9E9E',
        marginLeft: 16,
        marginTop: 16,
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    settingTitle: {
        fontSize: 16,
        color: '#212121',
        marginLeft: 16,
    },
    versionContainer: {
        paddingHorizontal: 16,
        paddingBottom: 12,
        alignItems: 'flex-end',
    },
    versionText: {
        fontSize: 14,
        color: '#9E9E9E',
    },
});
