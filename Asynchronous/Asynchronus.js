// ============================================
// ASYNCHRONOUS JAVASCRIPT UNTUK REACT
// (Versi Simulasi - Bisa Jalan Offline)
// ============================================

console.log("=== MEMULAI PEMBELAJARAN ASYNC ===\n");

// ============================================
// SIMULASI DATABASE & API
// ============================================
const mockDatabase = {
  users: [
    { id: 1, name: "Budi Santoso", email: "budi@example.com", age: 25 },
    { id: 2, name: "Ani Wijaya", email: "ani@example.com", age: 28 },
    { id: 3, name: "Citra Dewi", email: "citra@example.com", age: 22 },
  ],
  posts: [
    { id: 1, userId: 1, title: "Belajar React", body: "React sangat menyenangkan!" },
    { id: 2, userId: 1, title: "Async JavaScript", body: "Async penting untuk React" },
    { id: 3, userId: 2, title: "CSS Tips", body: "Flexbox adalah game changer" },
  ],
  comments: [
    { id: 1, postId: 1, name: "User1", text: "Great post!" },
    { id: 2, postId: 1, name: "User2", text: "Thanks for sharing" },
  ],
};

// Simulasi network delay
function simulateNetworkDelay(ms = 500) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


// ============================================
// 1. SYNCHRONOUS vs ASYNCHRONOUS
// ============================================
console.log("--- 1. SYNC vs ASYNC ---");

// Synchronous (berjalan berurutan)
console.log("Step 1");
console.log("Step 2");
console.log("Step 3");

// Asynchronous (tidak blocking)
console.log("\nContoh Async:");
console.log("Mulai");
setTimeout(() => {
  console.log("Ini muncul setelah 1 detik");
}, 1000);
console.log("Selesai (tapi timeout belum)");


// ============================================
// 2. CALLBACK - Cara Lama (hindari!)
// ============================================
console.log("\n\n--- 2. CALLBACK (Cara Lama) ---");

function getUserCallback(userId, callback) {
  setTimeout(() => {
    const user = mockDatabase.users.find(u => u.id === userId);
    callback(user);
  }, 500);
}

setTimeout(() => {
  getUserCallback(1, (user) => {
    console.log("User dari callback:", user);
  });
}, 1500);


// ============================================
// 3. PROMISES - Cara Modern
// ============================================
console.log("\n--- 3. PROMISES ---");

function getUserPromise(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        const user = mockDatabase.users.find(u => u.id === userId);
        if (user) {
          resolve(user);
        } else {
          reject(`User dengan ID ${userId} tidak ditemukan`);
        }
      } else {
        reject("User ID harus positif");
      }
    }, 500);
  });
}

setTimeout(() => {
  // Promise berhasil
  getUserPromise(1)
    .then((user) => {
      console.log("✓ User berhasil diambil:", user.name);
      return user.id;
    })
    .then((userId) => {
      console.log("✓ User ID:", userId);
    })
    .catch((error) => {
      console.error("✗ Error:", error);
    });

  // Promise gagal
  getUserPromise(-1)
    .catch((error) => {
      console.log("✗ Error tertangkap:", error);
    });
}, 2000);


// ============================================
// 4. ASYNC/AWAIT - Cara Paling Modern & Clean
// ============================================
console.log("\n--- 4. ASYNC/AWAIT ---");

async function fetchUserData(userId) {
  try {
    console.log(`Mengambil data user ${userId}...`);
    await simulateNetworkDelay(500);
    
    const user = mockDatabase.users.find(u => u.id === userId);
    if (!user) throw new Error("User tidak ditemukan");
    
    console.log("✓ Data user:", user.name, `-`, user.email);
    return user;
  } catch (error) {
    console.error("✗ Error saat fetch:", error.message);
    return null;
  }
}

setTimeout(() => {
  fetchUserData(1);
  fetchUserData(2);
}, 3000);


// ============================================
// 5. SIMULASI FETCH API - GET Request
// ============================================
console.log("\n--- 5. FETCH API (GET) ---");

async function fetchPosts() {
  try {
    console.log("\nMengambil posts dari API...");
    await simulateNetworkDelay(800);
    
    const posts = mockDatabase.posts;
    
    console.log(`✓ ${posts.length} posts berhasil diambil:`);
    posts.forEach((post) => {
      console.log(`  ${post.id}. ${post.title}`);
    });
    
    return posts;
  } catch (error) {
    console.error("✗ Error fetching posts:", error.message);
    return [];
  }
}

setTimeout(() => {
  fetchPosts();
}, 4000);


// ============================================
// 6. SIMULASI POST REQUEST (Create Data)
// ============================================
console.log("\n--- 6. POST REQUEST (Create) ---");

async function createPost(newPost) {
  try {
    console.log("\nMembuat post baru...");
    await simulateNetworkDelay(600);
    
    const post = {
      id: mockDatabase.posts.length + 1,
      ...newPost,
      createdAt: new Date().toISOString(),
    };
    
    mockDatabase.posts.push(post);
    
    console.log("✓ Post baru berhasil dibuat:");
    console.log(`  ID: ${post.id}`);
    console.log(`  Title: ${post.title}`);
    
    return post;
  } catch (error) {
    console.error("✗ Error creating post:", error.message);
    return null;
  }
}

setTimeout(() => {
  createPost({
    userId: 1,
    title: "Belajar Async/Await",
    body: "Async/await sangat penting untuk React!",
  });
}, 5000);


// ============================================
// 7. SIMULASI PUT/PATCH REQUEST (Update Data)
// ============================================
console.log("\n--- 7. PUT/PATCH REQUEST (Update) ---");

async function updatePost(postId, updates) {
  try {
    console.log(`\nMengupdate post ${postId}...`);
    await simulateNetworkDelay(500);
    
    const postIndex = mockDatabase.posts.findIndex(p => p.id === postId);
    if (postIndex === -1) throw new Error("Post tidak ditemukan");
    
    mockDatabase.posts[postIndex] = {
      ...mockDatabase.posts[postIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    console.log("✓ Post berhasil diupdate:");
    console.log(`  Title: ${mockDatabase.posts[postIndex].title}`);
    
    return mockDatabase.posts[postIndex];
  } catch (error) {
    console.error("✗ Error updating post:", error.message);
    return null;
  }
}

setTimeout(() => {
  updatePost(1, { title: "React JS - Updated Title" });
}, 6000);


// ============================================
// 8. SIMULASI DELETE REQUEST
// ============================================
console.log("\n--- 8. DELETE REQUEST ---");

async function deletePost(postId) {
  try {
    console.log(`\nMenghapus post ${postId}...`);
    await simulateNetworkDelay(400);
    
    const postIndex = mockDatabase.posts.findIndex(p => p.id === postId);
    if (postIndex === -1) throw new Error("Post tidak ditemukan");
    
    const deletedPost = mockDatabase.posts.splice(postIndex, 1)[0];
    
    console.log(`✓ Post "${deletedPost.title}" berhasil dihapus`);
    return true;
  } catch (error) {
    console.error("✗ Error deleting post:", error.message);
    return false;
  }
}

setTimeout(() => {
  deletePost(3);
}, 7000);


// ============================================
// 9. PROMISE.ALL - Multiple Requests Bersamaan
// ============================================
console.log("\n--- 9. PROMISE.ALL (Parallel Requests) ---");

async function fetchAllUsers() {
  await simulateNetworkDelay(500);
  return mockDatabase.users;
}

async function fetchAllPosts() {
  await simulateNetworkDelay(700);
  return mockDatabase.posts;
}

async function fetchAllComments() {
  await simulateNetworkDelay(600);
  return mockDatabase.comments;
}

async function fetchMultipleData() {
  try {
    console.log("\nMengambil multiple data secara parallel...");
    const startTime = Date.now();
    
    // Jalankan semua request bersamaan (lebih cepat!)
    const [users, posts, comments] = await Promise.all([
      fetchAllUsers(),
      fetchAllPosts(),
      fetchAllComments(),
    ]);
    
    const endTime = Date.now();
    
    console.log("✓ Semua data berhasil diambil!");
    console.log(`  Users: ${users.length}`);
    console.log(`  Posts: ${posts.length}`);
    console.log(`  Comments: ${comments.length}`);
    console.log(`  Waktu: ${endTime - startTime}ms (parallel)`);
    console.log(`  (Sequential akan ~1800ms, parallel ~700ms)`);
    
    return { users, posts, comments };
  } catch (error) {
    console.error("✗ Error:", error.message);
    return null;
  }
}

setTimeout(() => {
  fetchMultipleData();
}, 8000);


// ============================================
// 10. ERROR HANDLING - Try/Catch Pattern
// ============================================
console.log("\n--- 10. ERROR HANDLING ---");

async function fetchWithErrorHandling(userId) {
  try {
    console.log(`\nMencoba fetch user ${userId}...`);
    await simulateNetworkDelay(400);
    
    const user = mockDatabase.users.find(u => u.id === userId);
    
    if (!user) {
      throw new Error(`User dengan ID ${userId} tidak ditemukan`);
    }
    
    console.log(`✓ User ditemukan: ${user.name}`);
    return user;
  } catch (error) {
    console.error(`✗ Error: ${error.message}`);
    return null;
  } finally {
    console.log("  (Cleanup completed)");
  }
}

setTimeout(() => {
  fetchWithErrorHandling(1); // Berhasil
  fetchWithErrorHandling(999); // Gagal
}, 9000);


// ============================================
// 11. LOADING STATE PATTERN (untuk React)
// ============================================
console.log("\n--- 11. LOADING STATE PATTERN ---");

async function fetchWithLoadingState(userId) {
  const state = {
    loading: false,
    error: null,
    data: null,
  };
  
  try {
    state.loading = true;
    console.log("\nStatus: loading = true");
    
    await simulateNetworkDelay(800);
    const user = mockDatabase.users.find(u => u.id === userId);
    
    if (!user) throw new Error("User tidak ditemukan");
    
    state.data = user;
    state.loading = false;
    
    console.log("Status: loading = false");
    console.log(`✓ Data: ${user.name}`);
  } catch (error) {
    state.error = error.message;
    state.loading = false;
    
    console.log("Status: loading = false");
    console.error(`✗ Error: ${error.message}`);
  }
  
  return state;
}

setTimeout(() => {
  fetchWithLoadingState(2);
}, 10000);


// ============================================
// 12. DEBOUNCING - Delay Execution
// ============================================
console.log("\n--- 12. DEBOUNCING ---");

function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

async function searchUsers(query) {
  console.log(`\n🔍 Searching for: "${query}"`);
  await simulateNetworkDelay(300);
  
  const results = mockDatabase.users.filter(user =>
    user.name.toLowerCase().includes(query.toLowerCase())
  );
  
  console.log(`✓ Found ${results.length} users:`, results.map(u => u.name));
}

const debouncedSearch = debounce(searchUsers, 500);

setTimeout(() => {
  console.log("\nSimulasi user mengetik...");
  debouncedSearch("B");    // Diabaikan
  debouncedSearch("Bu");   // Diabaikan
  debouncedSearch("Bud");  // Hanya ini yang execute
}, 11000);


// ============================================
// 13. SEQUENTIAL vs PARALLEL COMPARISON
// ============================================
console.log("\n--- 13. SEQUENTIAL vs PARALLEL ---");

async function fetchSequential() {
  console.log("\nSequential (satu per satu):");
  const start = Date.now();
  
  const users = await fetchAllUsers();
  const posts = await fetchAllPosts();
  const comments = await fetchAllComments();
  
  const end = Date.now();
  console.log(`✓ Selesai dalam ${end - start}ms`);
  
  return { users, posts, comments };
}

async function fetchParallel() {
  console.log("\nParallel (bersamaan):");
  const start = Date.now();
  
  const [users, posts, comments] = await Promise.all([
    fetchAllUsers(),
    fetchAllPosts(),
    fetchAllComments(),
  ]);
  
  const end = Date.now();
  console.log(`✓ Selesai dalam ${end - start}ms (LEBIH CEPAT!)`);
  
  return { users, posts, comments };
}

setTimeout(() => {
  fetchSequential();
}, 12000);

setTimeout(() => {
  fetchParallel();
}, 14000);


// ============================================
// 14. ABORT CONTROLLER - Cancel Request
// ============================================
console.log("\n--- 14. ABORT CONTROLLER ---");

async function fetchWithAbort() {
  const controller = new AbortController();
  const signal = controller.signal;
  
  // Cancel setelah 200ms
  setTimeout(() => {
    controller.abort();
    console.log("\n✗ Request dibatalkan (aborted)!");
  }, 200);
  
  try {
    console.log("\nMemulai request...");
    
    // Simulasi long request
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        if (!signal.aborted) {
          resolve(mockDatabase.users);
        }
      }, 1000);
      
      signal.addEventListener("abort", () => {
        clearTimeout(timeout);
        reject(new Error("Request aborted"));
      });
    });
    
    console.log("✓ Request selesai");
  } catch (error) {
    if (error.message === "Request aborted") {
      console.log("  (Berguna untuk cleanup di React useEffect)");
    }
  }
}

setTimeout(() => {
  fetchWithAbort();
}, 15000);


// ============================================
// 15. REAL-WORLD API SERVICE CLASS
// ============================================
console.log("\n--- 15. API SERVICE CLASS ---");

class UserService {
  constructor() {
    this.users = mockDatabase.users;
  }
  
  // GET all users
  async getAll() {
    await simulateNetworkDelay(400);
    return this.users;
  }
  
  // GET user by ID
  async getById(id) {
    await simulateNetworkDelay(300);
    const user = this.users.find(u => u.id === id);
    if (!user) throw new Error(`User ${id} not found`);
    return user;
  }
  
  // POST create user
  async create(userData) {
    await simulateNetworkDelay(500);
    const newUser = {
      id: this.users.length + 1,
      ...userData,
    };
    this.users.push(newUser);
    return newUser;
  }
  
  // PUT update user
  async update(id, updates) {
    await simulateNetworkDelay(400);
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new Error(`User ${id} not found`);
    
    this.users[index] = { ...this.users[index], ...updates };
    return this.users[index];
  }
  
  // DELETE user
  async delete(id) {
    await simulateNetworkDelay(300);
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new Error(`User ${id} not found`);
    
    this.users.splice(index, 1);
    return true;
  }
}

async function demoUserService() {
  const userService = new UserService();
  
  try {
    console.log("\n=== DEMO USER SERVICE (CRUD) ===");
    
    // CREATE
    console.log("\n1. CREATE - Membuat user baru...");
    const newUser = await userService.create({
      name: "Doni Pratama",
      email: "doni@example.com",
      age: 30,
    });
    console.log(`✓ User dibuat: ${newUser.name} (ID: ${newUser.id})`);
    
    // READ ALL
    console.log("\n2. READ ALL - Mengambil semua users...");
    const allUsers = await userService.getAll();
    console.log(`✓ Total users: ${allUsers.length}`);
    allUsers.forEach(u => console.log(`  - ${u.name}`));
    
    // READ ONE
    console.log("\n3. READ ONE - Mengambil user ID 1...");
    const user = await userService.getById(1);
    console.log(`✓ User: ${user.name} (${user.email})`);
    
    // UPDATE
    console.log("\n4. UPDATE - Mengupdate user...");
    const updated = await userService.update(1, { age: 26 });
    console.log(`✓ User updated: ${updated.name}, age: ${updated.age}`);
    
    // DELETE
    console.log("\n5. DELETE - Menghapus user...");
    await userService.delete(4);
    console.log("✓ User berhasil dihapus");
    
    console.log("\n✓ CRUD operations selesai!");
    
  } catch (error) {
    console.error("✗ Error:", error.message);
  }
}

setTimeout(() => {
  demoUserService();
}, 16000);


// ============================================
// 16. CUSTOM HOOK PATTERN (React Pattern)
// ============================================
console.log("\n--- 16. CUSTOM HOOK PATTERN ---");

// Simulasi custom hook yang akan kamu buat di React
function useFetch(resourceName, id) {
  const state = {
    data: null,
    loading: true,
    error: null,
  };
  
  const fetchData = async () => {
    try {
      console.log(`\n[useFetch] Fetching ${resourceName} ${id}...`);
      state.loading = true;
      
      await simulateNetworkDelay(500);
      
      let data;
      if (resourceName === "users") {
        data = mockDatabase.users.find(u => u.id === id);
      } else if (resourceName === "posts") {
        data = mockDatabase.posts.find(p => p.id === id);
      }
      
      if (!data) throw new Error(`${resourceName} not found`);
      
      state.data = data;
      state.loading = false;
      
      console.log(`[useFetch] ✓ Success:`, {
        resource: resourceName,
        loading: state.loading,
        hasData: !!state.data,
      });
    } catch (error) {
      state.error = error.message;
      state.loading = false;
      console.error(`[useFetch] ✗ Error:`, error.message);
    }
  };
  
  fetchData();
  return state;
}

setTimeout(() => {
  console.log("\nSimulasi custom hook:");
  useFetch("users", 1);
  useFetch("posts", 2);
}, 19000);


// ============================================
// TIPS & BEST PRACTICES
// ============================================
setTimeout(() => {
  console.log("\n\n╔════════════════════════════════════════════════════════╗");
  console.log("║         TIPS & BEST PRACTICES                        ║");
  console.log("╚════════════════════════════════════════════════════════╝");
  
  console.log(`
✓ SELALU gunakan try/catch untuk async operations
✓ Handle 3 states: loading, error, success
✓ Gunakan async/await (lebih readable dari .then)
✓ Validasi data sebelum digunakan
✓ Gunakan Promise.all() untuk parallel requests
✓ Debounce search inputs (kurangi API calls)
✓ Cleanup dengan AbortController di React
✓ Buat reusable API service classes
✓ Consider caching untuk data statis
✓ Use loading indicators untuk UX yang baik

═══════════════════════════════════════════════════════════
KONEKSI KE REACT
═══════════════════════════════════════════════════════════

Di React, kamu akan gunakan async dalam:

1. useEffect() - Fetch data saat component mount
2. Event handlers - User actions (submit form, dll)
3. Custom hooks - Reusable fetch logic

Contoh Pattern di React:
────────────────────────────────────────────────────────────
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    // Async function di dalam useEffect
    async function fetchUser() {
      try {
        setLoading(true);
        const response = await fetch(\`/api/users/\${userId}\`);
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    
    fetchUser();
    
    // Cleanup function (penting!)
    return () => {
      // Cancel request atau cleanup
    };
  }, [userId]); // Dependency array
  
  // Render based on state
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>Hello, {user.name}!</div>;
}
────────────────────────────────────────────────────────────

Libraries yang Membantu:
• React Query (TanStack Query) - Data fetching & caching
• SWR - Stale-while-revalidate pattern
• Axios - Better than fetch
• useSWR, useQuery - Custom hooks
  `);
  
  console.log("\n═══════════════════════════════════════════════════════════");
  console.log("✓ PEMBELAJARAN ASYNC SELESAI!");
  console.log("═══════════════════════════════════════════════════════════");
  console.log("\nSekarang kamu siap handle data fetching di React! 🚀");
  console.log("Practice makes perfect - coba buat API service sendiri!\n");
}, 20000);