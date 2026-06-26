// 下午茶訂購與外送費分帳計算機 - 核心邏輯 (app.js)

// 1. 飲料菜單資料定義
const DRINK_MENU = [
  {
    id: 'pearl-milk-tea',
    name: '珍珠奶茶',
    price: 55,
    icon: '🧋',
    svg: `
      <svg viewBox="0 0 100 120" width="80" height="96" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="tea-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f3d4b1"/>
            <stop offset="50%" stop-color="#dfa878"/>
            <stop offset="100%" stop-color="#b27a51"/>
          </linearGradient>
          <linearGradient id="glass-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.4)"/>
            <stop offset="20%" stop-color="rgba(255,255,255,0.15)"/>
            <stop offset="80%" stop-color="rgba(255,255,255,0.05)"/>
            <stop offset="100%" stop-color="rgba(255,255,255,0.25)"/>
          </linearGradient>
        </defs>
        <rect x="52" y="10" width="8" height="60" rx="3" fill="#ff6b9d" transform="rotate(15 56 40)"/>
        <path d="M 28,45 L 72,45 L 66,105 L 34,105 Z" fill="url(#tea-grad)" opacity="0.9"/>
        <circle cx="38" cy="98" r="4.5" fill="#1e1e2d"/>
        <circle cx="48" cy="100" r="5" fill="#11111b"/>
        <circle cx="58" cy="97" r="4.5" fill="#1e1e2d"/>
        <circle cx="43" cy="90" r="4.8" fill="#11111b"/>
        <circle cx="53" cy="91" r="5.2" fill="#1e1e2d"/>
        <circle cx="62" cy="93" r="4.3" fill="#11111b"/>
        <circle cx="36" cy="85" r="4.6" fill="#1e1e2d"/>
        <circle cx="47" cy="82" r="5.1" fill="#11111b"/>
        <circle cx="56" cy="84" r="4.7" fill="#1e1e2d"/>
        <rect x="35" y="52" width="12" height="12" rx="2" fill="rgba(255,255,255,0.3)" transform="rotate(10 41 58)"/>
        <rect x="52" y="55" width="14" height="14" rx="2" fill="rgba(255,255,255,0.25)" transform="rotate(-15 59 62)"/>
        <path d="M 25,30 L 75,30 L 67,110 L 33,110 Z" fill="url(#glass-grad)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
        <path d="M 25,30 C 25,30 50,33 75,30" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
      </svg>
    `
  },
  {
    id: 'classic-latte',
    name: '經典拿鐵',
    price: 80,
    icon: '☕',
    svg: `
      <svg viewBox="0 0 100 120" width="80" height="96" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="coffee-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#d4a373"/>
            <stop offset="40%" stop-color="#8c583c"/>
            <stop offset="100%" stop-color="#4a2c1b"/>
          </linearGradient>
          <linearGradient id="cup-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.25)"/>
            <stop offset="100%" stop-color="rgba(255,255,255,0.03)"/>
          </linearGradient>
        </defs>
        <path d="M 70,55 C 85,55 85,85 70,85" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="5" stroke-linecap="round"/>
        <path d="M 28,48 C 28,48 50,52 72,48 L 66,95 C 66,95 50,98 34,95 Z" fill="url(#coffee-grad)"/>
        <ellipse cx="50" cy="48" rx="20" ry="6" fill="#fefae0" opacity="0.95"/>
        <path d="M 44,48 C 47,45 53,45 56,48 C 50,51 46,47 44,48 Z" fill="#d4a373"/>
        <path d="M 25,40 L 75,40 L 67,100 L 33,100 Z" fill="url(#cup-grad)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
        <ellipse cx="50" cy="40" rx="25" ry="4" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
        <path d="M 40,25 Q 43,18 40,12" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-linecap="round"/>
        <path d="M 50,22 Q 53,15 50,9" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `
  },
  {
    id: 'roasted-oolong',
    name: '炭焙烏龍',
    price: 30,
    icon: '🍵',
    svg: `
      <svg viewBox="0 0 100 120" width="80" height="96" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="tea-tea-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#e9c46a"/>
            <stop offset="100%" stop-color="#e76f51"/>
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="98" rx="20" ry="4" fill="rgba(255,255,255,0.1)"/>
        <path d="M 27,62 C 35,64 65,64 73,62 L 67,93 C 62,96 38,96 33,93 Z" fill="url(#tea-tea-grad)" opacity="0.9"/>
        <path d="M 42,70 C 40,68 43,65 45,67 C 47,69 44,72 42,70 Z" fill="#264653" opacity="0.8"/>
        <path d="M 24,55 C 24,55 50,60 76,55 L 68,95 C 60,99 40,99 32,95 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
        <ellipse cx="50" cy="55" rx="26" ry="4" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
      </svg>
    `
  },
  {
    id: 'matcha-latte',
    name: '靜岡抹茶拿鐵',
    price: 75,
    icon: '🍵',
    svg: `
      <svg viewBox="0 0 100 120" width="80" height="96" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="matcha-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#9ef01a"/>
            <stop offset="45%" stop-color="#70e000"/>
            <stop offset="55%" stop-color="#f7f7f9"/>
            <stop offset="100%" stop-color="#e2e2e9"/>
          </linearGradient>
          <linearGradient id="matcha-straw" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#cccccc"/>
          </linearGradient>
        </defs>
        <rect x="58" y="12" width="4" height="60" rx="1.5" fill="url(#matcha-straw)" transform="rotate(10 60 42)"/>
        <path d="M 28,45 L 72,45 L 66,105 L 34,105 Z" fill="url(#matcha-grad)" opacity="0.9"/>
        <path d="M 25,30 L 75,30 L 67,110 L 33,110 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
        <path d="M 25,30 C 25,30 50,33 75,30" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
      </svg>
    `
  },
  {
    id: 'passion-fruit-tea',
    name: '鮮果百香綠茶',
    price: 65,
    icon: '🍹',
    svg: `
      <svg viewBox="0 0 100 120" width="80" height="96" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="passion-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffb703"/>
            <stop offset="60%" stop-color="#fb8500"/>
            <stop offset="100%" stop-color="#ffb703"/>
          </linearGradient>
        </defs>
        <rect x="56" y="10" width="5" height="62" rx="2" fill="#52b788" transform="rotate(12 58 41)"/>
        <path d="M 28,45 L 72,45 L 66,105 L 34,105 Z" fill="url(#passion-grad)" opacity="0.9"/>
        <circle cx="42" cy="75" r="2.5" fill="#3d0c02"/>
        <circle cx="58" cy="85" r="2.5" fill="#3d0c02"/>
        <path d="M 32,52 A 12,12 0 0,1 54,58 L 43,62 Z" fill="#e9d8a6" opacity="0.85"/>
        <path d="M 25,30 L 75,30 L 67,110 L 33,110 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
        <path d="M 25,30 C 25,30 50,33 75,30" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
      </svg>
    `
  }
];

// 甜度與冰塊選項
const SWEETNESS_OPTIONS = ['無糖(0%)', '微糖(30%)', '半糖(50%)', '少糖(70%)', '正常糖'];
const ICE_OPTIONS = ['去冰', '微冰', '少冰', '正常冰', '溫熱'];

// 2. 全局應用程式狀態 (State)
let appState = {
  orders: [],          // 訂單清單：[{ id, name, price, sweetness, ice, orderer }]
  deliveryFee: 0,      // 總外送費
  currentOrderer: '',  // 當前點購人 (本機狀態)
  recentNames: []      // 曾點購姓名歷史 (本機狀態)
};

// Firebase 連線狀態
let isOnlineMode = false;
let database = null;
let roomId = '';

// 3. DOM 元素選取
const menuGridEl = document.getElementById('menu-grid');
const cartListEl = document.getElementById('cart-list');
const deliveryFeeInputEl = document.getElementById('delivery-fee');
const totalPeopleCountEl = document.getElementById('total-people-count');
const avgDeliveryFeeEl = document.getElementById('avg-delivery-fee');
const splitTableBodyEl = document.getElementById('split-table-body');
const clearCartBtnEl = document.getElementById('clear-cart-btn');

// 當前點購人設定區 DOM
const currentOrdererNameInputEl = document.getElementById('current-orderer-name');
const activeOrdererBadgeEl = document.getElementById('active-orderer-badge');
const activeNameDisplayEl = document.getElementById('active-name-display');
const quickNamesSectionEl = document.getElementById('quick-names-section');
const quickNamesListEl = document.getElementById('quick-names-list');

// Firebase 狀態顯示區 DOM
const firebaseStatusDotEl = document.getElementById('firebase-status-dot');
const firebaseStatusTextEl = document.getElementById('firebase-status-text');
const firebaseSetupBtnEl = document.getElementById('firebase-setup-btn');
const firebaseShareBtnEl = document.getElementById('firebase-share-btn');

// Firebase Modal DOM
const firebaseModalEl = document.getElementById('firebase-modal');
const fbDbUrlInputEl = document.getElementById('fb-db-url');
const fbApiKeyInputEl = document.getElementById('fb-api-key');
const fbProjectIdInputEl = document.getElementById('fb-project-id');
const fbSaveBtnEl = document.getElementById('fb-save-btn');
const fbCancelBtnEl = document.getElementById('fb-cancel-btn');
const fbDisableBtnEl = document.getElementById('fb-disable-btn');

// 4. 初始化與連線設定
function init() {
  // 4-1. 檢查並取得房間編號 (Room ID)
  checkAndGetRoomId();

  // 4-2. 載入本機狀態 (訂購人)
  const savedCurrentOrderer = localStorage.getItem('bobatime_current_orderer');
  const savedRecentNames = localStorage.getItem('bobatime_recent_names');

  if (savedCurrentOrderer) {
    appState.currentOrderer = savedCurrentOrderer.trim();
    currentOrdererNameInputEl.value = appState.currentOrderer;
  }

  if (savedRecentNames) {
    try {
      appState.recentNames = JSON.parse(savedRecentNames);
    } catch (e) {
      appState.recentNames = [];
    }
  }

  // 4-3. 嘗試連接 Firebase
  const connected = connectFirebase();

  if (connected) {
    // 線上模式：資料由 Firebase onValue 即時觸發 UI 更新
    setupFirebaseSync();
  } else {
    // 離線模式：由 LocalStorage 載入資料並初始化 UI
    loadLocalSharedState();
    updateUI();
  }

  // 4-4. 渲染飲料菜單與綁定事件
  renderMenu();
  bindEvents();

  // 4-5. 初始化表格寬度調整功能 (Col-resize)
  initResizableTable();
}

// 4-1. 獲取 Room ID (若無則自動分配)
function checkAndGetRoomId() {
  let hash = window.location.hash;
  if (!hash || hash === '#') {
    const rand = Math.random().toString(36).substring(2, 8);
    hash = `#room_${rand}`;
    window.location.hash = hash;
  }
  roomId = hash.substring(1); // 移除 '#' 符號
  return roomId;
}

// 4-3. 連接 Firebase 資料庫
function connectFirebase() {
  const savedConfig = localStorage.getItem('bobatime_firebase_config');
  if (!savedConfig) {
    isOnlineMode = false;
    updateFirebaseStatusUI(false);
    return false;
  }

  try {
    const config = JSON.parse(savedConfig);
    if (!config.databaseURL || !config.projectId) {
      isOnlineMode = false;
      updateFirebaseStatusUI(false);
      return false;
    }

    // 避免重複初始化
    if (firebase.apps.length === 0) {
      firebase.initializeApp(config);
    }
    database = firebase.database();
    isOnlineMode = true;
    updateFirebaseStatusUI(true);
    return true;
  } catch (e) {
    console.error("Firebase 初始化失敗:", e);
    isOnlineMode = false;
    updateFirebaseStatusUI(false);
    return false;
  }
}

// 更新 Firebase 狀態列 UI
function updateFirebaseStatusUI(online) {
  if (online) {
    firebaseStatusDotEl.style.backgroundColor = '#10b981'; // 綠色
    firebaseStatusTextEl.textContent = `即時同步中 (#${roomId})`;
    firebaseShareBtnEl.style.display = 'inline-block';
  } else {
    firebaseStatusDotEl.style.backgroundColor = '#9ca3af'; // 灰色
    firebaseStatusTextEl.textContent = '離線點餐模式';
    firebaseShareBtnEl.style.display = 'none';
  }
}

// 監聽 Firebase 資料庫即時變動
function setupFirebaseSync() {
  const roomRef = database.ref('rooms/' + roomId);
  roomRef.on('value', (snapshot) => {
    const data = snapshot.val();
    if (data) {
      // 處理訂單結構 (Firebase 物件轉為陣列)
      const rawOrders = data.orders;
      const tempOrders = [];
      if (rawOrders) {
        Object.keys(rawOrders).forEach(key => {
          tempOrders.push({
            id: key,
            ...rawOrders[key]
          });
        });
      }
      appState.orders = tempOrders;
      appState.deliveryFee = parseFloat(data.deliveryFee) || 0;
    } else {
      // 資料庫為空
      appState.orders = [];
      appState.deliveryFee = 0;
    }

    // 當外送費非聚焦輸入狀態時，更新輸入框的值，防止輸入時被別人同步刷掉游標
    if (document.activeElement !== deliveryFeeInputEl) {
      deliveryFeeInputEl.value = appState.deliveryFee === 0 ? '' : appState.deliveryFee;
    }

    // 觸發 UI 更新
    updateUI();
  });
}

// 離線模式下加載 LocalStorage 分享資料
function loadLocalSharedState() {
  const savedOrders = localStorage.getItem('bobatime_orders');
  const savedDeliveryFee = localStorage.getItem('bobatime_delivery_fee');

  if (savedOrders) {
    try {
      appState.orders = JSON.parse(savedOrders);
    } catch (e) {
      appState.orders = [];
    }
  }

  if (savedDeliveryFee) {
    appState.deliveryFee = Math.max(0, parseFloat(savedDeliveryFee) || 0);
    deliveryFeeInputEl.value = appState.deliveryFee === 0 ? '' : appState.deliveryFee;
  }
}

// 5. 渲染飲料菜單卡片
function renderMenu() {
  menuGridEl.innerHTML = '';
  
  DRINK_MENU.forEach(drink => {
    const defaultSweetness = '半糖(50%)';
    const defaultIce = '少冰';
    
    const card = document.createElement('div');
    card.className = 'drink-card';
    card.dataset.id = drink.id;
    
    card.innerHTML = `
      <div class="drink-img-container">
        ${drink.svg}
      </div>
      <div class="drink-info">
        <span class="drink-name">${drink.name}</span>
        <span class="drink-price">$${drink.price}</span>
      </div>
      
      <!-- 甜度選擇 -->
      <div class="option-group">
        <span class="option-label">甜度</span>
        <div class="option-selector" data-type="sweetness">
          ${SWEETNESS_OPTIONS.map(opt => `
            <button class="option-btn ${opt === defaultSweetness ? 'active' : ''}" data-value="${opt}">${opt.split('(')[0]}</button>
          `).join('')}
        </div>
      </div>
      
      <!-- 冰塊選擇 -->
      <div class="option-group">
        <span class="option-label">冰塊</span>
        <div class="option-selector" data-type="ice">
          ${ICE_OPTIONS.map(opt => `
            <button class="option-btn ${opt === defaultIce ? 'active' : ''}" data-value="${opt}">${opt}</button>
          `).join('')}
        </div>
      </div>
      
      <button class="add-btn" data-action="add-to-cart">
        <i class="fa-solid fa-plus"></i> 加入清單
      </button>
    `;
    
    // 選項切換按鈕事件
    const optionBtns = card.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const parent = btn.parentElement;
        parent.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    
    // 點擊「加入清單」
    const addBtn = card.querySelector('[data-action="add-to-cart"]');
    addBtn.addEventListener('click', () => {
      handleAddNewOrder(card, drink);
    });
    
    menuGridEl.appendChild(card);
  });
}

// 6. 點擊「加入清單」核心處理 (Firebase 寫入或 Local)
function handleAddNewOrder(cardElement, drink) {
  const currentName = appState.currentOrderer.trim();
  
  // 防呆：姓名為空時，使輸入框抖動並聚焦
  if (!currentName) {
    currentOrdererNameInputEl.classList.add('shake');
    currentOrdererNameInputEl.focus();
    
    setTimeout(() => {
      currentOrdererNameInputEl.classList.remove('shake');
    }, 500);
    return;
  }
  
  // 獲取選擇的客製化資料
  const selectedSweetness = cardElement.querySelector('.option-selector[data-type="sweetness"] .option-btn.active').dataset.value;
  const selectedIce = cardElement.querySelector('.option-selector[data-type="ice"] .option-btn.active').dataset.value;
  
  const orderData = {
    name: drink.name,
    price: drink.price,
    sweetness: selectedSweetness.split('(')[0],
    ice: selectedIce,
    orderer: currentName
  };
  
  const newOrderId = `${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

  if (isOnlineMode) {
    // 寫入 Firebase
    database.ref('rooms/' + roomId + '/orders/' + newOrderId).set(orderData);
  } else {
    // 寫入 LocalStorage
    orderData.id = newOrderId;
    appState.orders.push(orderData);
    saveToLocalStorage();
    updateUI();
  }
  
  // 紀錄歷史姓名 (本機狀態，不論是否有連線，姓名皆只在本地瀏覽器儲存)
  let updatedNames = [currentName, ...appState.recentNames.filter(n => n !== currentName)];
  if (updatedNames.length > 6) {
    updatedNames = updatedNames.slice(0, 6);
  }
  appState.recentNames = updatedNames;
  localStorage.setItem('bobatime_recent_names', JSON.stringify(appState.recentNames));
  
  // 重設卡片選項回預設值
  const sweetnessSelector = cardElement.querySelector('.option-selector[data-type="sweetness"]');
  if (sweetnessSelector) {
    sweetnessSelector.querySelectorAll('.option-btn').forEach(btn => {
      if (btn.dataset.value === '半糖(50%)') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }
  
  const iceSelector = cardElement.querySelector('.option-selector[data-type="ice"]');
  if (iceSelector) {
    iceSelector.querySelectorAll('.option-btn').forEach(btn => {
      if (btn.dataset.value === '少冰') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }
  
  // 按鈕微動畫反饋 (綠色「已加入！」樣式)
  const addBtn = cardElement.querySelector('[data-action="add-to-cart"]');
  const originalHtml = addBtn.innerHTML;
  addBtn.classList.add('success');
  addBtn.innerHTML = `<i class="fa-solid fa-check"></i> 已加入！`;
  addBtn.disabled = true;
  
  setTimeout(() => {
    addBtn.classList.remove('success');
    addBtn.innerHTML = originalHtml;
    addBtn.disabled = false;
  }, 1000);
}

// 7. 更新訂購人狀態標籤與快速選擇晶片
function updateActiveOrdererUI() {
  const currentName = appState.currentOrderer.trim();
  
  // 1. 更新正在點餐的徽章
  if (currentName) {
    activeNameDisplayEl.textContent = currentName;
    activeOrdererBadgeEl.style.display = 'flex';
  } else {
    activeOrdererBadgeEl.style.display = 'none';
  }
  
  // 2. 彙整顯示晶片
  const namesInActiveOrders = new Set(appState.orders.map(o => o.orderer.trim()));
  const allSuggestedNames = new Set([...namesInActiveOrders, ...appState.recentNames]);
  
  if (allSuggestedNames.size === 0) {
    quickNamesSectionEl.style.display = 'none';
    return;
  }
  
  quickNamesSectionEl.style.display = 'block';
  quickNamesListEl.innerHTML = '';
  
  allSuggestedNames.forEach(name => {
    const chip = document.createElement('span');
    chip.className = `quick-name-chip ${name === currentName ? 'active' : ''}`;
    chip.textContent = name;
    
    chip.addEventListener('click', () => {
      appState.currentOrderer = name;
      currentOrdererNameInputEl.value = name;
      saveToLocalStorage();
      updateActiveOrdererUI();
    });
    
    quickNamesListEl.appendChild(chip);
  });
}

// 8. 儲存本機狀態至 LocalStorage
function saveToLocalStorage() {
  localStorage.setItem('bobatime_current_orderer', appState.currentOrderer);
  localStorage.setItem('bobatime_recent_names', JSON.stringify(appState.recentNames));

  // 只有離線模式下才在本地端儲存 orders 與外送費
  if (!isOnlineMode) {
    localStorage.setItem('bobatime_orders', JSON.stringify(appState.orders));
    localStorage.setItem('bobatime_delivery_fee', appState.deliveryFee);
  }
}

// 9. 更新 UI 畫面
function updateUI() {
  renderCart();
  updateActiveOrdererUI();
  calculateAndRenderSplitTable();
}

// 渲染購物車
function renderCart() {
  cartListEl.innerHTML = '';
  
  if (appState.orders.length === 0) {
    cartListEl.innerHTML = `
      <div class="empty-cart-message">
        <div class="empty-cart-icon">🛒</div>
        <div>購物車空空如也</div>
        <div style="font-size: 0.8rem; color: var(--text-secondary);">請輸入姓名並從左方菜單點選加入</div>
      </div>
    `;
    return;
  }
  
  appState.orders.forEach(order => {
    const item = document.createElement('div');
    item.className = 'cart-item';
    item.innerHTML = `
      <div class="item-left">
        <span class="item-person">${escapeHTML(order.orderer)}</span>
        <div class="item-details">
          <span class="item-name">${order.name}</span>
          <span class="item-specs">${order.sweetness} / ${order.ice}</span>
        </div>
      </div>
      <div class="item-right">
        <span class="item-price">$${order.price}</span>
        <button class="remove-btn" data-id="${order.id}" title="移除此杯">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `;
    
    // 移除單杯
    item.querySelector('.remove-btn').addEventListener('click', (e) => {
      const orderId = e.currentTarget.dataset.id;
      if (isOnlineMode) {
        database.ref('rooms/' + roomId + '/orders/' + orderId).remove();
      } else {
        appState.orders = appState.orders.filter(o => o.id !== orderId);
        saveToLocalStorage();
        updateUI();
      }
    });
    
    cartListEl.appendChild(item);
  });
}

// 分帳核心計算與表格渲染
function calculateAndRenderSplitTable() {
  splitTableBodyEl.innerHTML = '';
  
  // 1. 取得不重複的訂購人明細
  const peopleMap = new Map();
  appState.orders.forEach(order => {
    const name = order.orderer.trim();
    if (!peopleMap.has(name)) {
      peopleMap.set(name, {
        orders: [],
        drinksTotal: 0
      });
    }
    
    const personData = peopleMap.get(name);
    personData.orders.push(order);
    personData.drinksTotal += order.price;
  });
  
  const uniquePeopleCount = peopleMap.size;
  totalPeopleCountEl.textContent = `${uniquePeopleCount} 人`;
  
  // 2. 平均平攤外送費
  let avgDeliveryFee = 0;
  if (uniquePeopleCount > 0) {
    avgDeliveryFee = appState.deliveryFee / uniquePeopleCount;
  }
  
  const displayAvgFee = avgDeliveryFee > 0 ? parseFloat(avgDeliveryFee.toFixed(1)) : 0;
  avgDeliveryFeeEl.textContent = `$${displayAvgFee}`;
  
  // 3. 渲染每人分帳列與計算總額
  let totalDrinksCost = 0;
  let totalDeliveryCost = 0;
  let totalGrandCost = 0;
  
  if (uniquePeopleCount === 0) {
    splitTableBodyEl.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; color: var(--text-secondary); padding: 2rem;">
          目前尚無訂單，請先設定訂購人並點購飲料。
        </td>
      </tr>
    `;
    return;
  }
  
  peopleMap.forEach((data, personName) => {
    const ordersList = data.orders;
    const count = ordersList.length;
    const personDrinksTotal = data.drinksTotal;
    const personDeliveryShare = avgDeliveryFee;
    const personGrandTotal = personDrinksTotal + personDeliveryShare;
    
    totalDrinksCost += personDrinksTotal;
    totalDeliveryCost += personDeliveryShare;
    totalGrandCost += personGrandTotal;
    
    // 遍歷並各自條列
    for (let i = 0; i < count; i++) {
      const order = ordersList[i];
      const row = document.createElement('tr');
      
      const drinkDetailString = `${order.name}(${order.sweetness}/${order.ice})`;
      
      if (i === 0) {
        row.innerHTML = `
          <td class="table-person" rowspan="${count}">${escapeHTML(personName)}</td>
          <td class="table-drinks" title="${escapeHTML(drinkDetailString)}">${escapeHTML(drinkDetailString)}</td>
          <td class="table-price">$${order.price}</td>
          <td class="table-price" rowspan="${count}" style="color: var(--text-secondary); font-style: italic; vertical-align: middle;">
            $${parseFloat(personDeliveryShare.toFixed(1))}
          </td>
          <td class="table-total" rowspan="${count}" style="vertical-align: middle;">
            $${parseFloat(personGrandTotal.toFixed(1))}
          </td>
        `;
      } else {
        row.innerHTML = `
          <td class="table-drinks" title="${escapeHTML(drinkDetailString)}">${escapeHTML(drinkDetailString)}</td>
          <td class="table-price">$${order.price}</td>
        `;
      }
      splitTableBodyEl.appendChild(row);
    }
  });
  
  // 4. 總計列
  const grandTotalRow = document.createElement('tr');
  grandTotalRow.className = 'grand-total-row';
  grandTotalRow.innerHTML = `
    <td colspan="2">總計 (Grand Total)</td>
    <td>$${totalDrinksCost}</td>
    <td>$${Math.round(totalDeliveryCost)}</td>
    <td style="color: var(--primary-accent); font-size: 1rem; font-weight: 800;">$${Math.round(totalGrandCost)}</td>
  `;
  splitTableBodyEl.appendChild(grandTotalRow);
}

// 安全字串處理
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

// 10. 事件監聽
function bindEvents() {
  // 訂購人姓名輸入
  currentOrdererNameInputEl.addEventListener('input', (e) => {
    appState.currentOrderer = e.target.value;
    saveToLocalStorage();
    updateActiveOrdererUI();
  });
  
  currentOrdererNameInputEl.addEventListener('blur', (e) => {
    appState.currentOrderer = e.target.value.trim();
    currentOrdererNameInputEl.value = appState.currentOrderer;
    saveToLocalStorage();
    updateActiveOrdererUI();
  });
  
  // 外送費變動
  deliveryFeeInputEl.addEventListener('input', (e) => {
    let fee = parseFloat(e.target.value);
    if (isNaN(fee) || fee < 0) {
      fee = 0;
    }
    if (isOnlineMode) {
      database.ref('rooms/' + roomId + '/deliveryFee').set(fee);
    } else {
      appState.deliveryFee = fee;
      saveToLocalStorage();
      calculateAndRenderSplitTable();
    }
  });
  
  deliveryFeeInputEl.addEventListener('blur', (e) => {
    if (e.target.value === '') {
      e.target.value = '';
      if (isOnlineMode) {
        database.ref('rooms/' + roomId + '/deliveryFee').set(0);
      } else {
        appState.deliveryFee = 0;
        saveToLocalStorage();
        calculateAndRenderSplitTable();
      }
    }
  });

  // 清除全部訂單
  clearCartBtnEl.addEventListener('click', () => {
    if (appState.orders.length === 0) return;
    
    if (confirm('確定要清除所有的訂單資料嗎？')) {
      if (isOnlineMode) {
        database.ref('rooms/' + roomId).remove();
      } else {
        appState.orders = [];
        appState.deliveryFee = 0;
        deliveryFeeInputEl.value = '';
        saveToLocalStorage();
        updateUI();
      }
    }
  });

  // 匯出 CSV 與 複製文字摘要
  document.getElementById('export-csv-btn').addEventListener('click', exportToCSV);
  document.getElementById('export-text-btn').addEventListener('click', copyTextSummary);

  // 10-1. Firebase 設定視窗控制事件
  firebaseSetupBtnEl.addEventListener('click', openFirebaseModal);
  fbCancelBtnEl.addEventListener('click', closeFirebaseModal);
  fbSaveBtnEl.addEventListener('click', handleSaveFirebaseConfig);
  fbDisableBtnEl.addEventListener('click', handleDisableFirebase);
  
  // 複製分享連結
  firebaseShareBtnEl.addEventListener('click', handleCopyShareLink);

  firebaseModalEl.addEventListener('click', (e) => {
    if (e.target === firebaseModalEl) {
      closeFirebaseModal();
    }
  });
}

// 10-2. Firebase 設定視窗邏輯
function openFirebaseModal() {
  const savedConfig = localStorage.getItem('bobatime_firebase_config');
  if (savedConfig) {
    try {
      const config = JSON.parse(savedConfig);
      fbDbUrlInputEl.value = config.databaseURL || '';
      fbApiKeyInputEl.value = config.apiKey || '';
      fbProjectIdInputEl.value = config.projectId || '';
      fbDisableBtnEl.style.display = 'inline-block';
    } catch (e) {
      fbDisableBtnEl.style.display = 'none';
    }
  } else {
    fbDbUrlInputEl.value = '';
    fbApiKeyInputEl.value = '';
    fbProjectIdInputEl.value = '';
    fbDisableBtnEl.style.display = 'none';
  }
  
  firebaseModalEl.classList.add('active');
}

function closeFirebaseModal() {
  firebaseModalEl.classList.remove('active');
}

// 儲存連線設定並重新整理網頁以連接
function handleSaveFirebaseConfig() {
  const dbUrl = fbDbUrlInputEl.value.trim();
  const apiKey = fbApiKeyInputEl.value.trim();
  const projectId = fbProjectIdInputEl.value.trim();

  if (!dbUrl || !apiKey || !projectId) {
    alert("請確實填寫所有 Firebase 連線欄位！");
    return;
  }

  const config = {
    databaseURL: dbUrl,
    apiKey: apiKey,
    projectId: projectId
  };

  localStorage.setItem('bobatime_firebase_config', JSON.stringify(config));
  closeFirebaseModal();
  
  // 重新整理以載入新的設定
  window.location.reload();
}

// 停用 Firebase 回到本機模式
function handleDisableFirebase() {
  if (confirm("確定要停用線上即時同步，並回到本機離線模式嗎？")) {
    localStorage.removeItem('bobatime_firebase_config');
    closeFirebaseModal();
    window.location.reload();
  }
}

// 複製分享連結
function handleCopyShareLink() {
  const shareUrl = window.location.href; // 包含 #room_xyz 雜湊值
  navigator.clipboard.writeText(shareUrl).then(() => {
    const originalText = firebaseShareBtnEl.innerHTML;
    firebaseShareBtnEl.innerHTML = `<i class="fa-solid fa-check"></i> 已複製房間連結！`;
    firebaseShareBtnEl.style.borderColor = 'var(--success-color)';
    firebaseShareBtnEl.style.color = 'var(--success-color)';
    
    setTimeout(() => {
      firebaseShareBtnEl.innerHTML = originalText;
      firebaseShareBtnEl.style.borderColor = '';
      firebaseShareBtnEl.style.color = '';
    }, 1500);
  }).catch(err => {
    alert("複製失敗，請手動複製網址：" + shareUrl);
  });
}

// 11. 初始化表格列寬可調整功能 (Col-resize)
function initResizableTable() {
  const table = document.querySelector('table');
  if (!table) return;
  
  const cols = table.querySelectorAll('th');
  cols.forEach(col => {
    let resizer = col.querySelector('.resizer');
    if (!resizer) {
      resizer = document.createElement('div');
      resizer.className = 'resizer';
      col.appendChild(resizer);
      col.classList.add('resizable');
    }
    
    let x = 0;
    let w = 0;
    
    const mouseDownHandler = function(e) {
      x = e.clientX;
      
      const styles = window.getComputedStyle(col);
      w = parseInt(styles.width, 10);
      
      document.addEventListener('mousemove', mouseMoveHandler);
      document.addEventListener('mouseup', mouseUpHandler);
      resizer.classList.add('resizing');
    };
    
    const mouseMoveHandler = function(e) {
      const dx = e.clientX - x;
      col.style.width = `${Math.max(50, w + dx)}px`;
    };
    
    const mouseUpHandler = function() {
      document.removeEventListener('mousemove', mouseMoveHandler);
      document.removeEventListener('mouseup', mouseUpHandler);
      resizer.classList.remove('resizing');
    };
    
    resizer.addEventListener('mousedown', mouseDownHandler);
  });
}

// 12. 匯出 CSV 檔案
function exportToCSV() {
  if (appState.orders.length === 0) {
    alert("目前無任何項目可供匯出！");
    return;
  }
  
  const peopleMap = new Map();
  appState.orders.forEach(order => {
    const name = order.orderer.trim();
    if (!peopleMap.has(name)) {
      peopleMap.set(name, { orders: [], drinksTotal: 0 });
    }
    const p = peopleMap.get(name);
    p.orders.push(order);
    p.drinksTotal += order.price;
  });
  
  const uniquePeopleCount = peopleMap.size;
  const avgDeliveryFee = uniquePeopleCount > 0 ? (appState.deliveryFee / uniquePeopleCount) : 0;
  const roundedAvgDeliveryFee = parseFloat(avgDeliveryFee.toFixed(1));
  
  let csvContent = "\uFEFF"; // UTF-8 BOM
  csvContent += "訂購人,飲料明細,單杯價格,分攤外送費(人),個人應付總計\n";
  
  peopleMap.forEach((data, personName) => {
    const orders = data.orders;
    const personGrandTotal = data.drinksTotal + avgDeliveryFee;
    
    orders.forEach((order, index) => {
      const drinkDetail = `${order.name}(${order.sweetness}/${order.ice})`;
      const rowName = index === 0 ? personName : "";
      const rowDelivery = index === 0 ? roundedAvgDeliveryFee : "";
      const rowTotal = index === 0 ? parseFloat(personGrandTotal.toFixed(1)) : "";
      
      const escapeCSV = val => `"${String(val).replace(/"/g, '""')}"`;
      csvContent += `${escapeCSV(rowName)},${escapeCSV(drinkDetail)},${order.price},${rowDelivery},${rowTotal}\n`;
    });
  });
  
  const totalDrinksCost = appState.orders.reduce((sum, o) => sum + o.price, 0);
  const totalGrand = totalDrinksCost + appState.deliveryFee;
  csvContent += `總計,,${totalDrinksCost},${Math.round(appState.deliveryFee)},${Math.round(totalGrand)}\n`;
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `下午茶分帳單_${new Date().toISOString().slice(0,10)}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// 13. 複製文字摘要
function copyTextSummary() {
  if (appState.orders.length === 0) {
    alert("目前無任何項目可進行複製！");
    return;
  }
  
  const peopleMap = new Map();
  appState.orders.forEach(order => {
    const name = order.orderer.trim();
    if (!peopleMap.has(name)) {
      peopleMap.set(name, { orders: [], drinksTotal: 0 });
    }
    const p = peopleMap.get(name);
    p.orders.push(order);
    p.drinksTotal += order.price;
  });
  
  const uniquePeopleCount = peopleMap.size;
  const avgDeliveryFee = uniquePeopleCount > 0 ? (appState.deliveryFee / uniquePeopleCount) : 0;
  const roundedAvgDeliveryFee = parseFloat(avgDeliveryFee.toFixed(1));
  
  let text = `【🧋 Bobatime 下午茶分帳統計】\n`;
  text += `外送服務費：$${appState.deliveryFee} 元，總人數：${uniquePeopleCount} 人 (每人平攤 $${roundedAvgDeliveryFee} 元)\n`;
  if (isOnlineMode) {
    text += `連線房間網址：${window.location.href}\n`;
  }
  text += `\n`;
  
  peopleMap.forEach((data, personName) => {
    text += `👤 ${personName}：\n`;
    data.orders.forEach(order => {
      text += `  - ${order.name}(${order.sweetness}/${order.ice}) $${order.price}\n`;
    });
    const personGrandTotal = data.drinksTotal + avgDeliveryFee;
    text += `  - 飲料小計：$${data.drinksTotal} + 外送：$${roundedAvgDeliveryFee}\n`;
    text += `  👉 應付總額：$${parseFloat(personGrandTotal.toFixed(1))} 元\n\n`;
  });
  
  text += `===================\n`;
  const totalDrinksCost = appState.orders.reduce((sum, o) => sum + o.price, 0);
  const totalGrand = totalDrinksCost + appState.deliveryFee;
  text += `💰 全團總計金額：$${Math.round(totalGrand)} 元 (飲料：$${totalDrinksCost}, 外送：$${Math.round(appState.deliveryFee)})\n`;
  
  navigator.clipboard.writeText(text).then(() => {
    const copyBtn = document.getElementById('export-text-btn');
    const originalHtml = copyBtn.innerHTML;
    copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> 已複製摘要！`;
    copyBtn.style.borderColor = 'var(--success-color)';
    copyBtn.style.color = 'var(--success-color)';
    
    setTimeout(() => {
      copyBtn.innerHTML = originalHtml;
      copyBtn.style.borderColor = '';
      copyBtn.style.color = '';
    }, 1500);
  }).catch(err => {
    alert("複製失敗，請手動選取複製。\n" + err);
  });
}

// 啟動程式
document.addEventListener('DOMContentLoaded', init);
