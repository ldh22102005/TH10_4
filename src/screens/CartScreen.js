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
import { Ionicons } from '@expo/vector-icons';

// 1. Import AppContext để lấy giỏ hàng thực tế
import { AppContext } from '../context/AppContext';

const CartScreen = () => {
  // 2. Lấy dữ liệu cartItems từ Context
  const { cartItems } = useContext(AppContext);

  // Tính tổng tiền
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const CartItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Image source={item.img} style={styles.itemImage} resizeMode="contain" />
      
      <View style={styles.infoContainer}>
        <View style={styles.rowBetween}>
          <Text style={styles.itemName}>{item.name}</Text>
          <TouchableOpacity>
            <Ionicons name="close" size={20} color="#B3B3B3" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.itemWeight}>{item.weight}, Price</Text>

        <View style={styles.rowBetween}>
          <View style={styles.counter}>
            <TouchableOpacity style={styles.counterBtn}>
              <Ionicons name="remove" size={20} color="#B3B3B3" />
            </TouchableOpacity>
            <Text style={styles.qtyText}>{item.qty}</Text>
            <TouchableOpacity style={styles.counterBtn}>
              <Ionicons name="add" size={20} color="#53B175" />
            </TouchableOpacity>
          </View>
          <Text style={styles.itemPrice}>${(item.price * item.qty).toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
      </View>

      <FlatList
        // 3. Đổ dữ liệu từ Context vào đây
        data={cartItems}
        renderItem={({ item }) => <CartItem item={item} />}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Your cart is empty.</Text>
          </View>
        }
      />

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.checkoutButton} activeOpacity={0.8}>
            <View style={{ flex: 1 }} />
            <Text style={styles.buttonText}>Go to Checkout</Text>
            <View style={styles.priceTag}>
              <Text style={styles.priceTagText}>${totalAmount.toFixed(2)}</Text>
            </View>
          </TouchableOpacity>
        </View>
      )}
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
  listContent: { paddingHorizontal: 20, paddingBottom: 100 },
  separator: { height: 1, backgroundColor: '#E2E2E2' },
  
  itemContainer: { flexDirection: 'row', paddingVertical: 20, alignItems: 'center' },
  itemImage: { width: 70, height: 70, marginRight: 20 },
  infoContainer: { flex: 1 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#181725' },
  itemWeight: { fontSize: 14, color: '#7C7C7C', marginVertical: 5 },
  
  counter: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  counterBtn: { 
    borderWidth: 1, 
    borderColor: '#E2E2E2', 
    borderRadius: 10, 
    padding: 5 
  },
  qtyText: { marginHorizontal: 15, fontSize: 16, fontWeight: 'bold' },
  itemPrice: { fontSize: 18, fontWeight: 'bold', color: '#181725' },

  footer: { 
    position: 'absolute', 
    bottom: 0, 
    width: '100%', 
    padding: 20, 
    backgroundColor: 'white' 
  },
  checkoutButton: { 
    backgroundColor: '#53B175', 
    borderRadius: 19, 
    height: 67, 
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20
  },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
  priceTag: { 
    backgroundColor: '#489E67', 
    paddingVertical: 2, 
    paddingHorizontal: 10, 
    borderRadius: 4,
    marginLeft: 'auto'
  },
  priceTagText: { color: 'white', fontSize: 12, fontWeight: 'bold' },
  emptyContainer: { marginTop: 100, alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#7C7C7C' }
});

export default CartScreen;