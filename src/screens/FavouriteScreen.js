import React, { useContext } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  StatusBar 
} from 'react-native';
import { Entypo } from '@expo/vector-icons';

// 1. Import AppContext để lấy danh sách yêu thích thực tế
import { AppContext } from '../context/AppContext';

const FavouriteScreen = ({ navigation }) => {
  // 2. Lấy favoriteItems từ kho lưu trữ chung
  const { favoriteItems } = useContext(AppContext);

  const FavouriteItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.itemContainer}
      // Khi nhấn vào item trong danh sách yêu thích, quay lại trang chi tiết
      onPress={() => navigation.navigate('ProductDetail', { 
        id: item.id,
        pName: item.name, 
        pPrice: item.price, 
        pImg: item.img, 
        pWeight: item.weight 
      })}
    >
      <Image source={item.img} style={styles.itemImage} resizeMode="contain" />
      
      <View style={styles.infoContainer}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemWeight}>{item.weight}, Price</Text>
      </View>

      <View style={styles.rightContainer}>
        <Text style={styles.itemPrice}>${item.price}</Text>
        <Entypo name="chevron-right" size={24} color="#181725" />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favourite</Text>
      </View>

      <FlatList
        // 3. Sử dụng dữ liệu từ Context thay vì data cứng
        data={favoriteItems}
        renderItem={({ item }) => <FavouriteItem item={item} />}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
        // Hiển thị thông báo nếu chưa có món nào được thích
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Your favourite list is empty.</Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.addButton} 
          activeOpacity={0.8}
          onPress={() => alert("Added all items to cart!")}
        >
          <Text style={styles.addButtonText}>Add All To Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  header: { 
    paddingVertical: 20, 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderBottomColor: '#E2E2E2' 
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#181725' },
  listContent: { paddingHorizontal: 20, paddingBottom: 110 },
  separator: { height: 1, backgroundColor: '#E2E2E2' },
  
  itemContainer: { 
    flexDirection: 'row', 
    paddingVertical: 15, 
    alignItems: 'center' 
  },
  itemImage: { width: 60, height: 60, marginRight: 20 },
  infoContainer: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#181725' },
  itemWeight: { fontSize: 14, color: '#7C7C7C', marginTop: 3 },
  
  rightContainer: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  itemPrice: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#181725', 
    marginRight: 10 
  },

  footer: { 
    position: 'absolute', 
    bottom: 0, 
    width: '100%', 
    padding: 20, 
    backgroundColor: 'white' 
  },
  addButton: { 
    backgroundColor: '#53B175', 
    borderRadius: 19, 
    height: 67, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  addButtonText: { 
    color: 'white', 
    fontSize: 18, 
    fontWeight: '600' 
  },
  emptyContainer: {
    marginTop: 100,
    alignItems: 'center'
  },
  emptyText: {
    fontSize: 16,
    color: '#7C7C7C'
  }
});

export default FavouriteScreen;