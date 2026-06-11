import React, { useState } from 'react';

function App() {
  // --- 1. STATE MANAGEMENT ---
  const [orders, setOrders] = useState([]); // เก็บรายการอาหารที่สั่งทั้งหมด
  const [foodName, setFoodName] = useState(''); // เก็บชื่ออาหารที่พิมพ์
  const [quantity, setQuantity] = useState(1); // เก็บจำนวนจาน
  const [isEditing, setIsEditing] = useState(false); // เช็คโหมดแก้ไข
  const [currentOrderId, setCurrentOrderId] = useState(null); // เก็บ ID ที่กำลังแก้ไข
  const [editFoodName, setEditFoodName] = useState(''); // เก็บชื่ออาหารใหม่ตอนแก้ไข
  const [editQuantity, setEditQuantity] = useState(1); // เก็บจำนวนใหม่ตอนแก้ไข

  // --- 2. CRUD OPERATIONS ---

  // [C]reate - สั่งอาหารเพิ่ม
  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!foodName.trim()) return;

    const newOrder = {
      id: Date.now(),
      name: foodName,
      quantity: parseInt(quantity) || 1,
      isServed: false // สถานะว่าเสิร์ฟหรือยัง
    };

    setOrders([...orders, newOrder]); // ใช้ map/spread ต่ออาเรย์ใหม่
    setFoodName(''); // ล้างช่องพิมพ์
    setQuantity(1); // รีเซ็ตจำนวน
  };

  // [U]pdate - สลับสถานะอาหาร (เสิร์ฟแล้ว / กำลังทำ)
  const toggleServed = (id) => {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, isServed: !order.isServed } : order
      )
    );
  };

  // [U]pdate - กดเพื่อเลือกรายการอาหารที่จะแก้ไข
  const handleEditClick = (order) => {
    setIsEditing(true);
    setCurrentOrderId(order.id);
    setEditFoodName(order.name);
    setEditQuantity(order.quantity);
  };

  // [U]pdate - บันทึกการแก้ไขเมนูอาหาร
  const handleUpdateOrder = (e) => {
    e.preventDefault();
    if (!editFoodName.trim()) return;

    setOrders(
      orders.map((order) =>
        order.id === currentOrderId
          ? { ...order, name: editFoodName, quantity: parseInt(editQuantity) || 1 }
          : order
      )
    );

    setIsEditing(false);
    setCurrentOrderId(null);
    setEditFoodName('');
    setEditQuantity(1);
  };

  // [D]elete - ยกเลิกรายการอาหาร (ลบออก)
  const handleDeleteOrder = (id) => {
    setOrders(orders.filter((order) => order.id !== id));
  };

  // --- 3. CSS STYLES IN JSX ---
  const styles = {
    container: {
      maxWidth: '550px',
      margin: '40px auto',
      padding: '25px',
      fontFamily: "'Helvetica Neue', Arial, sans-serif",
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    },
    title: {
      fontSize: '26px',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: '#d9480f', // สีโทนร้านอาหาร (ส้ม-แดง)
      textAlign: 'center',
    },
    form: {
      display: 'flex',
      gap: '8px',
      marginBottom: '25px',
      flexWrap: 'wrap',
    },
    inputFood: {
      flex: 2,
      padding: '10px',
      fontSize: '15px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      outline: 'none',
    },
    inputQty: {
      width: '70px',
      padding: '10px',
      fontSize: '15px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      outline: 'none',
      textAlign: 'center',
    },
    btnAdd: {
      padding: '10px 20px',
      fontSize: '14px',
      border: 'none',
      backgroundColor: '#e64a19',
      color: 'white',
      cursor: 'pointer',
      borderRadius: '4px',
      fontWeight: 'bold',
    },
    btnCancel: {
      padding: '10px 12px',
      border: '1px solid #ccc',
      background: '#fff',
      cursor: 'pointer',
      borderRadius: '4px',
    },
    list: {
      listStyle: 'none',
      padding: 0,
    },
    item: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 0',
      borderBottom: '1px solid #eee',
    },
    itemLeft: {
      display: 'flex',
      alignItems: 'center',
    },
    checkbox: {
      width: '18px',
      height: '18px',
      cursor: 'pointer',
    },
    text: (isServed) => ({
      fontSize: '16px',
      fontWeight: '500',
      marginLeft: '12px',
      color: isServed ? '#aaa' : '#333',
      textDecoration: isServed ? 'line-through' : 'none',
    }),
    btnEdit: {
      backgroundColor: '#fcc419',
      color: '#333',
      border: 'none',
      padding: '6px 12px',
      fontSize: '13px',
      cursor: 'pointer',
      borderRadius: '4px',
      marginRight: '5px',
      fontWeight: 'bold',
    },
    btnDelete: {
      backgroundColor: '#fa5252',
      color: 'white',
      border: 'none',
      padding: '6px 12px',
      fontSize: '13px',
      cursor: 'pointer',
      borderRadius: '4px',
      fontWeight: 'bold',
    },
  };

  // --- 4. UI RENDERING ---
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🍔 Food Order System (CRUD)</h2>

      {/* สลับฟอร์มสั่งอาหารปกติ กับ ฟอร์มแก้ไขข้อมูลอาหาร */}
      {isEditing ? (
        <form onSubmit={handleUpdateOrder} style={styles.form}>
          <input
            type="text"
            style={styles.inputFood}
            value={editFoodName}
            onChange={(e) => setEditFoodName(e.target.value)}
          />
          <input
            type="number"
            min="1"
            style={styles.inputQty}
            value={editQuantity}
            onChange={(e) => setEditQuantity(e.target.value)}
          />
          <button type="submit" style={styles.btnAdd}>อัปเดต</button>
          <button type="button" style={styles.btnCancel} onClick={() => setIsEditing(false)}>ยกเลิก</button>
        </form>
      ) : (
        <form onSubmit={handleAddOrder} style={styles.form}>
          <input
            type="text"
            style={styles.inputFood}
            placeholder="เช่น ข้าวกะเพราไก่ไข่ดาว..."
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
          />
          <input
            type="number"
            min="1"
            style={styles.inputQty}
            placeholder="จาน"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <button type="submit" style={styles.btnAdd}>สั่งอาหาร</button>
        </form>
      )}

      {/* [R]ead - วนลูปแสดงผลอาหารที่สั่งด้วย .map() */}
      <ul style={styles.list}>
        {orders.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999' }}>ยังไม่มีรายการอาหารที่สั่ง</p>
        ) : (
          orders.map((order) => (
            <li key={order.id} style={styles.item}>
              <div style={styles.itemLeft}>
                <input
                  type="checkbox"
                  style={styles.checkbox}
                  checked={order.isServed}
                  onChange={() => toggleServed(order.id)}
                />
                <span style={styles.text(order.isServed)}>
                  {order.name} x {order.quantity} จาน 
                  {order.isServed ? ' (เสิร์ฟแล้ว ✅)' : ' (กำลังทำ ⏳)'}
                </span>
              </div>

              <div>
                <button onClick={() => handleEditClick(order)} style={styles.btnEdit}>แก้ไข</button>
                <button onClick={() => handleDeleteOrder(order.id)} style={styles.btnDelete}>ยกเลิก</button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;