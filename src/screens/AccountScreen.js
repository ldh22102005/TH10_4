import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView, 
  StatusBar 
} from 'react-native';
import { 
  Ionicons, 
  Feather, 
  MaterialIcons, 
  AntDesign, 
  MaterialCommunityIcons 
} from '@expo/vector-icons';

const AccountScreen = ({ navigation }) => {
  
  const handleLogout = () => {
    // Để không bị đứng màn hình, Hoàng dùng .replace và trỏ về 'Intro'
    // Intro là tên Screen chứa luồng Login trong App.js của bạn
    navigation.replace('Intro'); 
  };

  const MenuItem = ({ icon, title, type = 'ionicons' }) => (
    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
      <View style={styles.menuLeft}>
        {type === 'ionicons' && <Ionicons name={icon} size={24} color="#181725" />}
        {type === 'feather' && <Feather name={icon} size={24} color="#181725" />}
        {type === 'material' && <MaterialIcons name={icon} size={24} color="#181725" />}
        {type === 'community' && <MaterialCommunityIcons name={icon} size={24} color="#181725" />}
        <Text style={styles.menuText}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#181725" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.profileHeader}>
        {/* FIX LỖI ẢNH: Nếu file local lỗi, hãy dùng link online để test trước */}
        <Image 
          source={require('../../assets/avata.jpg')} 
          style={styles.avatar}
          onError={(e) => console.log("Lỗi load ảnh local, hãy kiểm tra lại file trong assets")}
        />
        <View style={styles.profileInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.userName}>Lê Đình Hoàng</Text>
            <Feather name="edit-2" size={16} color="#53B175" style={{ marginLeft: 8 }} />
          </View>
          <Text style={styles.userEmail}>ldh@gmail.com</Text>
        </View>
      </View>

      <ScrollView style={styles.menuList} showsVerticalScrollIndicator={false}>
        <MenuItem icon="bag-outline" title="Orders" />
        <MenuItem icon="card-outline" title="My Details" />
        <MenuItem icon="location-outline" title="Delivery Address" />
        <MenuItem icon="payment" title="Payment Methods" type="material" />
        <MenuItem icon="ticket-percent-outline" title="Promo Code" type="community" />
        <MenuItem icon="notifications-outline" title="Notifications" />
        <MenuItem icon="help-circle-outline" title="Help" />
        <MenuItem icon="info-outline" title="About" type="material" />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.logoutButton} 
          activeOpacity={0.8}
          onPress={handleLogout}
        >
          <AntDesign name="logout" size={20} color="#53B175" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  profileHeader: { flexDirection: 'row', paddingHorizontal: 25, paddingVertical: 30, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#E2E2E2' },
  avatar: { width: 64, height: 64, borderRadius: 27, backgroundColor: '#f0f0f0' },
  profileInfo: { marginLeft: 20 },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  userName: { fontSize: 20, fontWeight: 'bold', color: '#181725' },
  userEmail: { color: '#7C7C7C', fontSize: 16, marginTop: 4 },
  menuList: { flex: 1 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18, marginHorizontal: 25, borderBottomWidth: 1, borderBottomColor: '#E2E2E2' },
  menuLeft: { flexDirection: 'row', alignItems: 'center' },
  menuText: { fontSize: 18, fontWeight: '600', color: '#181725', marginLeft: 20 },
  footer: { padding: 25 },
  logoutButton: { backgroundColor: '#F2F3F2', height: 67, borderRadius: 19, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: '100%' },
  logoutText: { color: '#53B175', fontSize: 18, fontWeight: '600', marginLeft: 12 }
});

export default AccountScreen;