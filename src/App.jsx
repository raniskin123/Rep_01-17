import React, { useState } from 'react';

// ===== ДАННЫЕ =====
const initialProducts = [
  { id: 1, name: 'Ноутбук', price: 1200 },
  { id: 2, name: 'Мышь', price: 25 },
  { id: 3, name: 'Клавиатура', price: 80 },
  { id: 4, name: 'Монитор', price: 350 },
];

const users = [
  { id: 1, name: '👤 Гость', role: 'guest' },
  { id: 2, name: '👤 Пользователь', role: 'user' },
  { id: 3, name: '👑 Администратор', role: 'admin' },
];

const App = () => {
  const [currentUser, setCurrentUser] = useState(users[0]);
  const [products, setProducts] = useState(initialProducts);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');

  // ✅ Исправлено: роль совпадает только тогда, когда currentUser.role равна нужной роли.
  const hasRole = (role) => {
    return currentUser.role === role;
  };

  const isAdmin = hasRole('admin');
  const canManage = isAdmin;

  // ===== ОБРАБОТЧИКИ =====

  // ✅ Проверка прав выполняется не только в интерфейсе, но и в обработчике.
  const handleAdd = () => {
    if (!canManage) return;
    if (!newName.trim()) return;
    setProducts([
      ...products,
      { id: Date.now(), name: newName.trim(), price: Number(newPrice) || 0 }
    ]);
    setNewName('');
    setNewPrice('');
  };

  // ✅ Нельзя открыть режим редактирования без прав администратора.
  const handleEdit = (product) => {
    if (!canManage) return;
    setEditingProduct(product);
    setNewName(product.name);
    setNewPrice(String(product.price));
  };

  // ✅ Сохранение также защищено проверкой прав.
  const handleSaveEdit = () => {
    if (!canManage) return;
    if (!editingProduct || !newName.trim()) return;
    setProducts(
      products.map(p =>
        p.id === editingProduct.id
          ? { ...p, name: newName.trim(), price: Number(newPrice) || 0 }
          : p
      )
    );
    setEditingProduct(null);
    setNewName('');
    setNewPrice('');
  };

  // ✅ Удаление запрещено всем, кроме администратора.
  const handleDelete = (id) => {
    if (!canManage) return;
    setProducts(products.filter(p => p.id !== id));
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    setNewName('');
    setNewPrice('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h2 style={{
          fontSize: '32px',
          marginBottom: '20px',
          color: '#2d3748',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          🛒 Интернет-магазин
          <span style={{
            fontSize: '14px',
            background: '#edf2f7',
            padding: '4px 12px',
            borderRadius: '20px',
            color: '#4a5568'
          }}>
            Контроль доступа
          </span>
        </h2>

        {/* Панель смены роли */}
        <div style={{
          background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
          padding: '20px',
          borderRadius: '12px',
          marginBottom: '25px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <strong style={{ fontSize: '16px', color: '#2d3748' }}>🔑 Сменить роль:</strong>
            {users.map(u => (
              <button
                key={u.id}
                onClick={() => setCurrentUser(u)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '20px',
                  border: '2px solid',
                  borderColor: currentUser.id === u.id ? '#4299e1' : '#e2e8f0',
                  background: currentUser.id === u.id ? '#ebf8ff' : 'white',
                  color: currentUser.id === u.id ? '#2b6cb0' : '#4a5568',
                  fontWeight: currentUser.id === u.id ? 'bold' : 'normal',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontSize: '14px'
                }}
                onMouseEnter={(e) => {
                  if (currentUser.id !== u.id) {
                    e.target.style.background = '#f7fafc';
                    e.target.style.borderColor = '#bee3f8';
                  }
                }}
                onMouseLeave={(e) => {
                  if (currentUser.id !== u.id) {
                    e.target.style.background = 'white';
                    e.target.style.borderColor = '#e2e8f0';
                  }
                }}
              >
                {u.name}
              </button>
            ))}
          </div>
          <div style={{
            marginTop: '12px',
            padding: '10px 16px',
            background: 'white',
            borderRadius: '8px',
            border: '1px solid #e2e8f0'
          }}>
            <span style={{ color: '#4a5568' }}>
              Текущий пользователь:
              <strong style={{ color: '#2d3748', marginLeft: '5px' }}>
                {currentUser.name}
              </strong>
              <span style={{ margin: '0 8px', color: '#a0aec0' }}>|</span>
              Роль:
              <strong style={{
                color: canManage ? '#38a169' : '#e53e3e',
                marginLeft: '5px'
              }}>
                {currentUser.role}
              </strong>
            </span>
            <span style={{
              marginLeft: '15px',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '13px',
              fontWeight: 'bold',
              background: canManage ? '#c6f6d5' : '#fed7d7',
              color: canManage ? '#22543d' : '#9b2c2c'
            }}>
              {canManage ? '✅ Полный доступ' : '❌ Только просмотр'}
            </span>
          </div>
        </div>

        {/* Форма добавления (только для админа) */}
        {canManage && (
          <div style={{
            background: 'linear-gradient(135deg, #f0fff4 0%, #e6fffa 100%)',
            padding: '20px',
            borderRadius: '12px',
            marginBottom: '25px',
            border: '2px solid #68d391'
          }}>
            <h4 style={{
              margin: '0 0 15px 0',
              color: '#22543d',
              fontSize: '18px'
            }}>
              {editingProduct ? '✏️ Редактировать товар' : '➕ Добавить новый товар'}
            </h4>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <input
                placeholder="Название товара"
                value={newName}
                onChange={e => setNewName(e.target.value)}
                style={{
                  flex: '1',
                  minWidth: '200px',
                  padding: '10px 16px',
                  border: '2px solid #cbd5e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  transition: 'border-color 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#4299e1'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e0'}
              />
              <input
                placeholder="Цена ($)"
                value={newPrice}
                onChange={e => setNewPrice(e.target.value)}
                style={{
                  width: '150px',
                  padding: '10px 16px',
                  border: '2px solid #cbd5e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  transition: 'border-color 0.2s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#4299e1'}
                onBlur={(e) => e.target.style.borderColor = '#cbd5e0'}
              />
              {editingProduct ? (
                <>
                  <button
                    onClick={handleSaveEdit}
                    style={{
                      padding: '10px 24px',
                      background: '#48bb78',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#38a169'}
                    onMouseLeave={(e) => e.target.style.background = '#48bb78'}
                  >
                    💾 Сохранить
                  </button>
                  <button
                    onClick={cancelEdit}
                    style={{
                      padding: '10px 24px',
                      background: '#fc8181',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#f56565'}
                    onMouseLeave={(e) => e.target.style.background = '#fc8181'}
                  >
                    ❌ Отмена
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAdd}
                  style={{
                    padding: '10px 24px',
                    background: '#4299e1',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#3182ce'}
                  onMouseLeave={(e) => e.target.style.background = '#4299e1'}
                >
                  ➕ Добавить
                </button>
              )}
            </div>
          </div>
        )}

        {/* Список товаров (карточки) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px',
          marginTop: '10px'
        }}>
          {products.map(p => (
            <div
              key={p.id}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '20px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
              }}
            >
              <div style={{
                fontSize: '40px',
                marginBottom: '10px',
                textAlign: 'center'
              }}>
                {p.name === 'Ноутбук' && '💻'}
                {p.name === 'Мышь' && '🖱️'}
                {p.name === 'Клавиатура' && '⌨️'}
                {p.name === 'Монитор' && '🖥️'}
                {!['Ноутбук', 'Мышь', 'Клавиатура', 'Монитор'].includes(p.name) && '📦'}
              </div>
              <h3 style={{
                margin: '0 0 8px 0',
                fontSize: '20px',
                color: '#2d3748',
                fontWeight: '600'
              }}>
                {p.name}
              </h3>
              <p style={{
                margin: '0 0 15px 0',
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#2b6cb0'
              }}>
                ${p.price}
              </p>
              <div style={{
                marginTop: 'auto',
                display: 'flex',
                gap: '8px',
                justifyContent: 'flex-end'
              }}>
                {canManage && (
                  <>
                    <button
                      onClick={() => handleEdit(p)}
                      style={{
                        padding: '8px 16px',
                        background: '#edf2f7',
                        color: '#2d3748',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        fontWeight: '500'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = '#e2e8f0';
                        e.target.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = '#edf2f7';
                        e.target.style.transform = 'scale(1)';
                      }}
                    >
                      ✏️ Редактировать
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      style={{
                        padding: '8px 16px',
                        background: '#fed7d7',
                        color: '#9b2c2c',
                        border: '1px solid #feb2b2',
                        borderRadius: '8px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        fontWeight: '500'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = '#feb2b2';
                        e.target.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = '#fed7d7';
                        e.target.style.transform = 'scale(1)';
                      }}
                    >
                      🗑️ Удалить
                    </button>
                  </>
                )}
                {!canManage && (
                  <span style={{
                    color: '#a0aec0',
                    fontSize: '14px',
                    fontStyle: 'italic'
                  }}>
                    🔒 Только просмотр
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Подсказка */}
        <div style={{
          marginTop: '30px',
          padding: '20px',
          background: '#fefcbf',
          borderRadius: '12px',
          border: '2px solid #ecc94b'
        }}>
          <p style={{ margin: '0 0 8px 0', fontWeight: 'bold', color: '#744210' }}>
            📝 Задание для экзамена:
          </p>
          <p style={{ margin: '0', color: '#744210' }}>
            Исправления в контроле доступа:
          </p>
          <ul style={{ margin: '10px 0 0 0', paddingLeft: '20px', color: '#744210' }}>
            <li>✅ Гость и Пользователь не могут добавлять товары</li>
            <li>✅ Гость и Пользователь не могут редактировать товары</li>
            <li>✅ Гость и Пользователь не могут удалять товары</li>
            <li>✅ Функция hasRole проверяет точное совпадение роли</li>
          </ul>
        </div>

        {/* Статистика */}
        <div style={{
          marginTop: '20px',
          padding: '12px 16px',
          background: '#f7fafc',
          borderRadius: '8px',
          textAlign: 'center',
          color: '#4a5568',
          fontSize: '14px'
        }}>
          📊 Всего товаров: <strong>{products.length}</strong> |
          Текущая роль: <strong style={{ color: canManage ? '#38a169' : '#e53e3e' }}>
            {currentUser.role}
          </strong>
        </div>
      </div>
    </div>
  );
};

export default App;