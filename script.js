// Global Variables
let currentUser = null;
let users = [];
let projects = [];
let tasks = [];
let activities = [];
let notifications = [];
let resetEmail = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadFromMemory();
    
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('forgotPasswordForm').addEventListener('submit', handleForgotPassword);
    document.getElementById('resetPasswordForm').addEventListener('submit', handleResetPassword);
    document.getElementById('projectForm').addEventListener('submit', handleCreateProject);
    document.getElementById('taskForm').addEventListener('submit', handleCreateTask);
    document.getElementById('profileForm').addEventListener('submit', handleUpdateProfile);
    document.getElementById('addUserForm').addEventListener('submit', handleAddUser);
    
    // Demo data
    if (users.length === 0) {
        createDemoData();
    }
});

// Demo Data
function createDemoData() {
    users = [
        {
            id: 1001,
            firstName: 'Ahmet',
            lastName: 'Yılmaz',
            email: 'ahmet@example.com',
            password: '123456',
            title: 'Project Manager',
            role: 'manager',
            contacts: ['ahmet@example.com', '+90 532 111 2233']
        },
        {
            id: 1002,
            firstName: 'Ayşe',
            lastName: 'Demir',
            email: 'ayse@example.com',
            password: '123456',
            title: 'Developer',
            role: 'employee',
            contacts: ['ayse@example.com', '+90 533 444 5566']
        },
        {
            id: 1003,
            firstName: 'Mehmet',
            lastName: 'Kara',
            email: 'mehmet@example.com',
            password: '123456',
            title: 'Analyst',
            role: 'employee',
            contacts: ['mehmet@example.com', '+90 534 777 8899']
        }
    ];

    projects = [
        {
            id: 2001,
            name: 'E-Ticaret Platformu',
            startDate: '2024-01-01',
            endDate: '2024-06-30',
            managerId: 1001,
            description: 'Modern e-ticaret platformu geliştirme projesi',
            createdAt: new Date('2024-01-01').toISOString()
        }
    ];

    tasks = [
        {
            id: 3001,
            projectId: 2001,
            title: 'Login sayfası tasarımı',
            type: 'Feature',
            storyPoint: 5,
            difficulty: 'Orta',
            status: 'In Progress',
            assigneeId: 1002,
            description: 'Kullanıcı giriş sayfası tasarımı ve implementasyonu',
            files: [],
            createdAt: new Date('2024-01-10').toISOString()
        },
        {
            id: 3002,
            projectId: 2001,
            title: 'API entegrasyonu',
            type: 'Bug',
            storyPoint: 8,
            difficulty: 'Zor',
            status: 'To Do',
            assigneeId: 1002,
            description: 'Backend API entegrasyon sorunu',
            files: [],
            createdAt: new Date('2024-01-15').toISOString()
        },
        {
            id: 3003,
            projectId: 2001,
            title: 'Veritabanı optimizasyonu',
            type: 'Improvement',
            storyPoint: 13,
            difficulty: 'Zor',
            status: 'Done',
            assigneeId: 1003,
            description: 'Sorgu hızlarını artırmak için veritabanı şemasının optimize edilmesi.',
            files: [],
            createdAt: new Date('2024-01-05').toISOString()
        }
    ];

    activities = [
        {
            id: 4001,
            taskId: 3001,
            userId: 1002,
            type: 'Status Change',
            description: 'Görev durumu "To Do" → "In Progress" olarak güncellendi (Login sayfası tasarımı)',
            timestamp: new Date('2024-01-11').toISOString()
        },
        {
            id: 4002,
            taskId: 3003,
            userId: 1003,
            type: 'Task Done',
            description: 'Görev "Veritabanı optimizasyonu" tamamlandı',
            timestamp: new Date('2024-01-20').toISOString()
        }
    ];

    notifications = [
        {
            id: 5001,
            userId: 1002,
            title: 'Yeni görev atandı',
            message: 'Size "Login sayfası tasarımı" görevi atandı',
            priority: 'High',
            status: 'Unread',
            timestamp: new Date('2024-01-10').toISOString()
        }
    ];

    saveToMemory();
}

// Memory Storage
function saveToMemory() {
    // Data is already in memory, no action needed
}

function loadFromMemory() {
    // Data is already in memory, no action needed
}

// Helper Functions
function findUser(id) {
    return users.find(u => u.id === id);
}

function findProject(id) {
    return projects.find(p => p.id === id);
}

function findTask(id) {
    return tasks.find(t => t.id === id);
}

// Date formatter
function formatTime(isoString) {
    return new Date(isoString).toLocaleString('tr-TR');
}

// Activity & Notification Functions
function createActivity(activityDetails) {
    const newActivity = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...activityDetails
    };
    activities.push(newActivity);
    saveToMemory();
    if (currentUser) {
        if (document.getElementById('dashboard').classList.contains('active')) {
            displayRecentActivities();
        }
        if (document.getElementById('activities').classList.contains('active')) {
            displayActivities();
        }
    }
}

function createNotification(notificationDetails) {
    const newNotification = {
        id: Date.now(),
        status: 'Unread',
        priority: 'Medium',
        timestamp: new Date().toISOString(),
        ...notificationDetails
    };
    notifications.push(newNotification);
    saveToMemory();
    updateNotifications();
}

function updateNotifications() {
    const relevantNotifications = notifications.filter(n => n.userId === currentUser.id);
    const unreadCount = relevantNotifications.filter(n => n.status === 'Unread').length;
    
    document.getElementById('unreadCount').textContent = unreadCount;
    document.getElementById('unreadCount').style.display = unreadCount > 0 ? 'flex' : 'none';
    
    const list = document.getElementById('notificationList');
    list.innerHTML = relevantNotifications.reverse().map(n => `
        <div class="notification-item ${n.status.toLowerCase()}" onclick="markNotificationAsRead(${n.id})">
            <h4>${n.title} ${n.status === 'Unread' ? ' •' : ''}</h4>
            <p>${n.message}</p>
            <small>${formatTime(n.timestamp)}</small>
        </div>
    `).join('');
}

function markNotificationAsRead(id) {
    const notification = notifications.find(n => n.id === id);
    if (notification && notification.status === 'Unread') {
        notification.status = 'Read';
        saveToMemory();
        updateNotifications();
    }
}

function toggleNotificationPanel() {
    document.getElementById('notificationPanel').classList.toggle('open');
}


// Auth Functions
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        showDashboard();
        createActivity({
            taskId: null,
            userId: currentUser.id,
            type: 'User Login',
            description: `${user.firstName} ${user.lastName} sisteme giriş yaptı`
        });
    } else {
        alert('Email veya şifre hatalı!');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const email = document.getElementById('registerEmail').value.trim();
    const existingUser = users.find(u => u.email === email);
    
    if (existingUser) {
        alert('Bu email zaten kayıtlı!');
        return;
    }
    
    // Yeni mantık: Seçilen unvanı al ve role ata
    const selectedTitle = document.getElementById('registerTitle').value;
    const userRole = (selectedTitle === 'Project Manager') ? 'manager' : 'employee';
    
    const newUser = {
        id: Date.now(),
        firstName: document.getElementById('registerFirstName').value.trim(),
        lastName: document.getElementById('registerLastName').value.trim(),
        email: email,
        password: document.getElementById('registerPassword').value,
        title: selectedTitle, // Güncellenmiş unvanı kullan
        role: userRole,   // Düzeltilen kısım: Dinamik rol ataması
        contacts: [
            email,
            document.getElementById('registerPhone').value
        ].filter(Boolean)
    };
    
    users.push(newUser);
    saveToMemory();
    
    createActivity({
        taskId: null,
        userId: newUser.id,
        type: 'User Registration',
        description: `Yeni kullanıcı kaydı: ${newUser.firstName} ${newUser.lastName}`
    });
    
    alert('Kayıt başarılı! Giriş yapabilirsiniz.');
    showLoginForm();
}

function handleForgotPassword(e) {
    e.preventDefault();
    const email = document.getElementById('forgotEmail').value.trim();
    const user = users.find(u => u.email === email);
    
    if (user) {
        resetEmail = email;
        document.getElementById('forgotPasswordScreen').style.display = 'none';
        document.getElementById('resetPasswordScreen').style.display = 'block';
        alert('Yeni şifre belirleyebilirsiniz.');
    } else {
        alert('Bu email adresi sistemde kayıtlı değil!');
    }
}

function handleResetPassword(e) {
    e.preventDefault();
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (newPassword !== confirmPassword) {
        alert('Şifreler eşleşmiyor!');
        return;
    }
    
    const user = users.find(u => u.email === resetEmail);
    if (user) {
        user.password = newPassword;
        saveToMemory();
        
        createActivity({
            taskId: null,
            userId: user.id,
            type: 'Password Reset',
            description: `${user.firstName} ${user.lastName} şifresini sıfırladı`
        });
        
        alert('Şifreniz başarıyla güncellendi! Giriş yapabilirsiniz.');
        resetEmail = null;
        showLoginForm();
        document.getElementById('resetPasswordForm').reset();
    }
}

function handleUpdateProfile(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('profileCurrentPassword').value;
    const newPassword = document.getElementById('profileNewPassword').value;
    
    if (currentPassword && currentPassword !== currentUser.password) {
        alert('Mevcut şifreniz hatalı!');
        return;
    }
    
    currentUser.firstName = document.getElementById('profileFirstName').value.trim();
    currentUser.lastName = document.getElementById('profileLastName').value.trim();
    
    const phoneIndex = currentUser.contacts.findIndex(c => c.startsWith('+90'));
    const phone = document.getElementById('profilePhone').value;
    if (phoneIndex >= 0) {
        currentUser.contacts[phoneIndex] = phone;
    } else {
        currentUser.contacts.push(phone);
    }
    
    if (newPassword) {
        currentUser.password = newPassword;
    }
    
    saveToMemory();
    
    createActivity({
        taskId: null,
        userId: currentUser.id,
        type: 'Profile Update',
        description: `${currentUser.firstName} ${currentUser.lastName} profilini güncelledi`
    });
    
    alert('Profiliniz başarıyla güncellendi!');
    document.getElementById('userWelcome').textContent = 
        `Hoşgeldiniz, ${currentUser.firstName} ${currentUser.lastName} - ${currentUser.title}`;
    document.getElementById('profileForm').reset();
    loadProfileData();
}

function logout() {
    createActivity({
        taskId: null,
        userId: currentUser.id,
        type: 'User Logout',
        description: `${currentUser.firstName} ${currentUser.lastName} sistemden çıkış yaptı`
    });
    
    currentUser = null;
    document.getElementById('mainDashboard').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'block';
    document.getElementById('notificationPanel').classList.remove('open');
}

function showLoginForm() {
    document.getElementById('registerScreen').style.display = 'none';
    document.getElementById('forgotPasswordScreen').style.display = 'none';
    document.getElementById('resetPasswordScreen').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'block';
}

function showRegisterForm() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('forgotPasswordScreen').style.display = 'none';
    document.getElementById('resetPasswordScreen').style.display = 'none';
    document.getElementById('registerScreen').style.display = 'block';
}

function showForgotPasswordForm() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('registerScreen').style.display = 'none';
    document.getElementById('resetPasswordScreen').style.display = 'none';
    document.getElementById('forgotPasswordScreen').style.display = 'block';
}

function showDashboard() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('registerScreen').style.display = 'none';
    document.getElementById('forgotPasswordScreen').style.display = 'none';
    document.getElementById('resetPasswordScreen').style.display = 'none';
    document.getElementById('mainDashboard').style.display = 'block';
    
    document.getElementById('userWelcome').textContent = 
        `Hoşgeldiniz, ${currentUser.firstName} ${currentUser.lastName} - ${currentUser.title}`;
    
    // Hide/show UI elements based on role
    if (currentUser.role === 'manager') {
        document.getElementById('newProjectBtn').style.display = 'inline-block';
        document.getElementById('newTaskBtn').style.display = 'inline-block';
        document.getElementById('usersMenuItem').style.display = 'flex';
    } else {
        document.getElementById('newProjectBtn').style.display = 'none';
        document.getElementById('newTaskBtn').style.display = 'none';
        document.getElementById('usersMenuItem').style.display = 'none';
    }
    
    updateDashboard();
    loadProfileData();
    updateNotifications();
}

function loadProfileData() {
    document.getElementById('profileFirstName').value = currentUser.firstName;
    document.getElementById('profileLastName').value = currentUser.lastName;
    document.getElementById('profileEmail').value = currentUser.email;
    document.getElementById('profileTitle').value = currentUser.title;
    const phone = currentUser.contacts.find(c => c.startsWith('+90'));
    document.getElementById('profilePhone').value = phone || '';
}

// Navigation
function showSection(sectionId) {
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    // Find the target menu item using the sectionId and add 'active' class
    const targetMenuItem = document.querySelector(`.menu-item[onclick="showSection('${sectionId}')"]`);
    if(targetMenuItem) {
        targetMenuItem.classList.add('active');
    }
    
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.getElementById(sectionId).classList.add('active');
    
    if (sectionId === 'projects') displayProjects();
    else if (sectionId === 'tasks') displayTasks();
    else if (sectionId === 'activities') displayActivities();
    else if (sectionId === 'users') displayUsers();
    else if (sectionId === 'dashboard') updateDashboard();
    else if (sectionId === 'profile') loadProfileData();
}

// Update Dashboard
function updateDashboard() {
    let userProjects = projects;
    let userTasks = tasks;
    
    if (currentUser.role === 'employee') {
        userProjects = projects.filter(p => 
            tasks.some(t => t.projectId === p.id && t.assigneeId === currentUser.id)
        );
        userTasks = tasks.filter(t => t.assigneeId === currentUser.id);
    }
    
    document.getElementById('statProjects').textContent = userProjects.length;
    document.getElementById('statTasks').textContent = userTasks.length;
    document.getElementById('statUsers').textContent = users.length;
    document.getElementById('statActivities').textContent = activities.length;
    
    displayRecentActivities();
    updateNotifications();
}

// Activities
function displayActivities() {
    const container = document.getElementById('activitiesList');
    
    let relevantActivities = activities;
    
    if (currentUser.role === 'employee') {
        relevantActivities = activities.filter(a => {
            const task = tasks.find(t => t.id === a.taskId);
            return !task || task.assigneeId === currentUser.id || a.userId === currentUser.id;
        });
    }
    
    const sortedActivities = relevantActivities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    if (sortedActivities.length === 0) {
        container.innerHTML = '<p style="color: #999;">Henüz aktivite yok.</p>';
        return;
    }
    
    container.innerHTML = sortedActivities.map(activity => {
        const user = findUser(activity.userId);
        const task = findTask(activity.taskId);
        const time = formatTime(activity.timestamp);
        
        return `
            <div class="timeline-item">
                <div class="timeline-content">
                    <strong>${user ? user.firstName + ' ' + user.lastName : 'Kullanıcı'}</strong>
                    <p>${activity.description}</p>
                    ${task ? `<span class="badge badge-type">${task.title}</span>` : ''}
                    <div class="timeline-time">${time}</div>
                </div>
            </div>
        `;
    }).join('');
}

function displayRecentActivities() {
    const container = document.getElementById('recentActivities');
    let relevantActivities = activities;
    
    if (currentUser.role === 'employee') {
        relevantActivities = activities.filter(a => {
            const task = tasks.find(t => t.id === a.taskId);
            return !task || task.assigneeId === currentUser.id || a.userId === currentUser.id;
        });
    }
    
    const recent = relevantActivities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 5); 
    
    if (recent.length === 0) {
        container.innerHTML = '<p style="color: #999;">Henüz aktivite yok.</p>';
        return;
    }
    
    container.innerHTML = recent.map(activity => {
        const user = findUser(activity.userId);
        const task = findTask(activity.taskId);
        const time = formatTime(activity.timestamp);
        
        return `
            <div class="timeline-item">
                <div class="timeline-content">
                    <strong>${user ? user.firstName + ' ' + user.lastName : 'Kullanıcı'}</strong>
                    <p>${activity.description}</p>
                    ${task ? `<span class="badge badge-type">${task.title}</span>` : ''}
                    <div class="timeline-time">${time}</div>
                </div>
            </div>
        `;
    }).join('');
}


// Projects
function openProjectModal() {
    if (currentUser.role !== 'manager') {
        alert('Sadece yöneticiler proje oluşturabilir!');
        return;
    }
    
    const select = document.getElementById('projectManager');
    select.innerHTML = '<option value="">Seçiniz...</option>' +
        users.filter(u => u.role === 'manager').map(u => 
            `<option value="${u.id}">${u.firstName} ${u.lastName}</option>`
        ).join('');
    
    document.getElementById('projectModal').classList.add('open');
}

function closeProjectModal() {
    document.getElementById('projectModal').classList.remove('open');
    document.getElementById('projectForm').reset();
}

function handleCreateProject(e) {
    e.preventDefault();
    
    if (currentUser.role !== 'manager') {
        alert('Sadece yöneticiler proje oluşturabilir!');
        return;
    }
    
    const project = {
        id: Date.now(),
        name: document.getElementById('projectName').value,
        startDate: document.getElementById('projectStartDate').value,
        endDate: document.getElementById('projectEndDate').value,
        managerId: parseInt(document.getElementById('projectManager').value),
        description: document.getElementById('projectDescription').value,
        createdAt: new Date().toISOString()
    };
    
    projects.push(project);
    saveToMemory();
    
    createActivity({
        taskId: null,
        userId: currentUser.id,
        type: 'Project Created',
        description: `"${project.name}" projesi oluşturuldu (ID: ${project.id})`
    });
    
    closeProjectModal();
    displayProjects();
    updateDashboard();
    alert('Proje başarıyla oluşturuldu!');
}

function deleteProject(projectId) {
    if (currentUser.role !== 'manager') {
        alert('Sadece yöneticiler proje silebilir!');
        return;
    }
    
    if (confirm('Bu projeyi silmek istediğinizden emin misiniz?')) {
        const projectIndex = projects.findIndex(p => p.id === projectId);
        if (projectIndex > -1) {
            const projectName = projects[projectIndex].name;
            projects.splice(projectIndex, 1);
            
            // Delete associated tasks
            tasks = tasks.filter(t => t.projectId !== projectId);
            
            saveToMemory();
            
            createActivity({
                taskId: null,
                userId: currentUser.id,
                type: 'Project Deleted',
                description: `"${projectName}" projesi silindi`
            });
            
            displayProjects();
            updateDashboard();
            alert('Proje başarıyla silindi.');
        }
    }
}

function displayProjects() {
    const container = document.getElementById('projectsList');
    
    let displayProjects = projects;
    if (currentUser.role === 'employee') {
        displayProjects = projects.filter(p => 
            tasks.some(t => t.projectId === p.id && t.assigneeId === currentUser.id)
        );
    }
    
    if (displayProjects.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">Henüz proje yok.</p>';
        return;
    }
    
    container.innerHTML = displayProjects.map(project => {
        const manager = users.find(u => u.id === project.managerId);
        const projectTasks = tasks.filter(t => t.projectId === project.id);
        const completedTasks = projectTasks.filter(t => t.status === 'Done').length;
        const progress = projectTasks.length > 0 ? Math.round((completedTasks / projectTasks.length) * 100) : 0;
        
        const deleteBtn = currentUser.role === 'manager' ? 
            `<button class="delete-btn" onclick="deleteProject(${project.id})">×</button>` : '';
        
        return `
            <div class="card">
                ${deleteBtn}
                <div class="card-header">
                    <div class="card-title">📁 ${project.name}</div>
                </div>
                <div class="card-content">${project.description || 'Açıklama yok'}</div>
                <div class="card-info">
                    <div class="card-info-item">
                        <span>🆔</span>
                        <span><strong>ID:</strong> ${project.id}</span>
                    </div>
                    <div class="card-info-item">
                        <span>👨‍💼</span>
                        <span><strong>Yönetici:</strong> ${manager ? manager.firstName + ' ' + manager.lastName : 'Belirtilmemiş'}</span>
                    </div>
                    <div class="card-info-item">
                        <span>📅</span>
                        <span><strong>Tarih:</strong> ${new Date(project.startDate).toLocaleDateString('tr-TR')} - ${new Date(project.endDate).toLocaleDateString('tr-TR')}</span>
                    </div>
                    <div class="card-info-item">
                        <span>✅</span>
                        <span><strong>Görevler:</strong> ${completedTasks}/${projectTasks.length}</span>
                    </div>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width: ${progress}%"></div>
                </div>
                <div style="text-align: right; margin-top: 5px; font-size: 12px; color: #666;">
                    ${progress}% Tamamlandı
                </div>
            </div>
        `;
    }).join('');
}

// Tasks
function openTaskModal() {
    if (currentUser.role !== 'manager') {
        alert('Sadece yöneticiler görev oluşturabilir!');
        return;
    }
    
    // Populate Project Select
    const projectSelect = document.getElementById('taskProject');
    projectSelect.innerHTML = '<option value="">Proje Seçiniz...</option>' +
        projects.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
    
    // Populate Assignee Select
    const assigneeSelect = document.getElementById('taskAssignee');
    assigneeSelect.innerHTML = '<option value="">Kişi Seçiniz...</option>' +
        users.map(u => `<option value="${u.id}">${u.firstName} ${u.lastName} (${u.title})</option>`).join('');
    
    document.getElementById('taskModal').classList.add('open');
}

function closeTaskModal() {
    document.getElementById('taskModal').classList.remove('open');
    document.getElementById('taskForm').reset();
}

function handleCreateTask(e) {
    e.preventDefault();
    
    if (currentUser.role !== 'manager') {
        alert('Sadece yöneticiler görev oluşturabilir!');
        return;
    }
    
    const taskId = Date.now();
    const assigneeId = parseInt(document.getElementById('taskAssignee').value);
    const taskTitle = document.getElementById('taskTitle').value;
    
    const newTask = {
        id: taskId,
        projectId: parseInt(document.getElementById('taskProject').value),
        title: taskTitle,
        type: document.getElementById('taskType').value,
        storyPoint: parseInt(document.getElementById('taskStoryPoint').value),
        difficulty: 'Orta', 
        status: 'To Do',
        assigneeId: assigneeId,
        description: document.getElementById('taskDescription').value,
        files: [],
        createdAt: new Date().toISOString()
    };
    
    tasks.push(newTask);
    saveToMemory();
    
    const assignee = findUser(assigneeId);
    
    createActivity({
        taskId: newTask.id,
        userId: currentUser.id,
        type: 'Task Created',
        description: `Yeni görev oluşturuldu: "${newTask.title}" ve ${assignee.firstName} ${assignee.lastName} kişisine atandı`
    });
    
    createNotification({
        userId: assigneeId,
        title: 'Yeni görev atandı',
        message: `Size "${taskTitle}" görevi atandı`,
        priority: 'High'
    });
    
    closeTaskModal();
    displayTasks();
    updateDashboard();
    alert('Görev başarıyla oluşturuldu!');
}

function displayTasks() {
    const container = document.getElementById('tasksList');
    
    let displayTasks = tasks;
    if (currentUser.role === 'employee') {
        displayTasks = tasks.filter(t => t.assigneeId === currentUser.id);
    }
    
    if (displayTasks.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">Size atanmış veya oluşturulmuş görev yok.</p>';
        return;
    }
    
    container.innerHTML = displayTasks.map(task => {
        const project = findProject(task.projectId);
        const assignee = findUser(task.assigneeId);
        
        let statusBadgeClass = 'badge-status';
        if (task.status === 'Done') statusBadgeClass = 'badge-priority-low';
        else if (task.status === 'In Progress') statusBadgeClass = 'badge-priority-medium';
        else if (task.status === 'To Do') statusBadgeClass = 'badge-priority-high';
        
        const deleteBtn = currentUser.role === 'manager' ? 
            `<button class="delete-btn" onclick="deleteTask(${task.id})">×</button>` : '';

        return `
            <div class="card" onclick="openTaskDetailModal(${task.id})" style="cursor: pointer;">
                ${deleteBtn}
                <div class="card-header">
                    <div class="card-title">✅ ${task.title}</div>
                    <span class="badge ${statusBadgeClass}">${task.status}</span>
                </div>
                <div class="card-content">${task.description.substring(0, 100)}...</div>
                <div class="card-info">
                    <div class="card-info-item"><span>📁</span><span><strong>Proje:</strong> ${project ? project.name : 'N/A'}</span></div>
                    <div class="card-info-item"><span>👤</span><span><strong>Atanan:</strong> ${assignee ? assignee.firstName + ' ' + assignee.lastName : 'N/A'}</span></div>
                    <div class="card-info-item"><span>🔢</span><span><strong>SP:</strong> ${task.storyPoint}</span></div>
                    <div class="card-info-item"><span>🏷️</span><span class="badge badge-type">${task.type}</span></div>
                </div>
            </div>
        `;
    }).join('');
}

function deleteTask(taskId) {
    if (currentUser.role !== 'manager') {
        alert('Sadece yöneticiler görev silebilir!');
        return;
    }
    
    if (confirm('Bu görevi silmek istediğinizden emin misiniz?')) {
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        if (taskIndex > -1) {
            const taskTitle = tasks[taskIndex].title;
            tasks.splice(taskIndex, 1);
            
            saveToMemory();
            
            createActivity({
                taskId: taskId,
                userId: currentUser.id,
                type: 'Task Deleted',
                description: `"${taskTitle}" görevi silindi`
            });
            
            displayTasks();
            updateDashboard();
            alert('Görev başarıyla silindi.');
            closeTaskDetailModal();
        }
    }
}

function openTaskDetailModal(taskId) {
    const task = findTask(taskId);
    if (!task) {
        alert('Görev bulunamadı!');
        return;
    }

    const project = findProject(task.projectId);
    const assignee = findUser(task.assigneeId);

    let statusButtonsHtml = '';
    const statuses = ['To Do', 'In Progress', 'Done'];

    // Only allow changing status if task is assigned to current user OR current user is manager
    const canChangeStatus = (currentUser.id === task.assigneeId || currentUser.role === 'manager');
    
    statuses.forEach(status => {
        statusButtonsHtml += `
            <button class="status-btn ${task.status === status ? 'active' : ''}" 
                    onclick="changeTaskStatus(${task.id}, '${status}')"
                    ${canChangeStatus ? '' : 'disabled'}>
                ${status}
            </button>
        `;
    });

    const content = document.getElementById('taskDetailContent');
    content.innerHTML = `
        <h3>${task.title} <span class="badge badge-type">${task.type}</span></h3>
        <p style="color: #666; margin-bottom: 20px;">ID: ${task.id}</p>
        
        <div class="form-group">
            <label><strong>Proje:</strong></label>
            <p>${project ? project.name : 'N/A'}</p>
        </div>
        
        <div class="form-group">
            <label><strong>Atanan Kişi:</strong></label>
            <p>${assignee ? assignee.firstName + ' ' + assignee.lastName : 'N/A'}</p>
        </div>
        
        <div class="form-group">
            <label><strong>Açıklama:</strong></label>
            <textarea readonly style="min-height: 100px; background: #f8f9fa;">${task.description}</textarea>
        </div>
        
        <div class="form-group">
            <label><strong>Story Point:</strong></label>
            <p>${task.storyPoint}</p>
        </div>

        <div class="form-group">
            <label><strong>Durum Güncelleme:</strong></label>
            <div class="status-buttons">${statusButtonsHtml}</div>
        </div>
        
        <div class="action-buttons">
            <button class="btn-danger" onclick="deleteTask(${task.id})">Görevi Sil (Yönetici)</button>
        </div>
    `;

    document.getElementById('taskDetailModal').classList.add('open');
}

function closeTaskDetailModal() {
    document.getElementById('taskDetailModal').classList.remove('open');
    displayTasks(); 
}

function changeTaskStatus(taskId, newStatus) {
    const task = findTask(taskId);
    if (!task) return;

    if (task.status === newStatus) return; 

    // Role check: Only assigned user or manager can change status
    if (currentUser.id !== task.assigneeId && currentUser.role !== 'manager') {
        alert('Bu görevin durumunu sadece atanan kişi veya yönetici değiştirebilir.');
        return;
    }

    const oldStatus = task.status;
    task.status = newStatus;
    saveToMemory();

    createActivity({
        taskId: taskId,
        userId: currentUser.id,
        type: 'Status Change',
        description: `Görev durumu "${task.title}" (ID: ${taskId}) için "${oldStatus}" → "${newStatus}" olarak güncellendi`
    });

    // Notify the other party (Manager or Assignee)
    let notifyUserId = task.assigneeId;
    if (currentUser.id === task.assigneeId) {
        const project = findProject(task.projectId);
        if (project && project.managerId) {
            notifyUserId = project.managerId; // Notify manager if employee updates
        } else {
            notifyUserId = null; // No manager to notify
        }
    }
    
    if(notifyUserId) {
        createNotification({
            userId: notifyUserId, 
            title: `Görev Durumu Güncellendi: ${task.title}`,
            message: `Durum "${oldStatus}" → "${newStatus}" olarak değiştirildi.`,
            priority: newStatus === 'Done' ? 'High' : 'Medium'
        });
    }

    // Re-open modal to show new status
    openTaskDetailModal(taskId);
    updateDashboard();
}


// Users
function openAddUserModal() {
    if (currentUser.role !== 'manager') {
        alert('Sadece yöneticiler kullanıcı ekleyebilir!');
        return;
    }
    document.getElementById('addUserModal').classList.add('open');
}

function closeAddUserModal() {
    document.getElementById('addUserModal').classList.remove('open');
    document.getElementById('addUserForm').reset();
}

function handleAddUser(e) {
    e.preventDefault();
    
    if (currentUser.role !== 'manager') {
        alert('Sadece yöneticiler kullanıcı ekleyebilir!');
        return;
    }

    const email = document.getElementById('addUserEmail').value.trim();
    const existingUser = users.find(u => u.email === email);
    
    if (existingUser) {
        alert('Bu email zaten kayıtlı!');
        return;
    }
    
    const title = document.getElementById('addUserTitle').value;
    const role = title === 'Project Manager' ? 'manager' : 'employee';
    
    const newUser = {
        id: Date.now(),
        firstName: document.getElementById('addUserFirstName').value.trim(),
        lastName: document.getElementById('addUserLastName').value.trim(),
        email: email,
        password: document.getElementById('addUserPassword').value,
        title: title,
        role: role,
        contacts: [
            email,
            document.getElementById('addUserPhone').value
        ].filter(Boolean)
    };
    
    users.push(newUser);
    saveToMemory();
    
    createActivity({
        taskId: null,
        userId: currentUser.id,
        type: 'User Added',
        description: `Yeni kullanıcı eklendi: ${newUser.firstName} ${newUser.lastName} (${role})`
    });
    
    closeAddUserModal();
    displayUsers();
    updateDashboard();
    alert(`Kullanıcı başarıyla eklendi! Şifre: ${newUser.password}`);
}

function displayUsers() {
    if (currentUser.role !== 'manager') {
        document.getElementById('usersList').innerHTML = '<p style="text-align: center; color: #999;">Bu bölümü görüntüleme yetkiniz yok.</p>';
        return;
    }
    
    const container = document.getElementById('usersList');
    
    if (users.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">Sistemde henüz kullanıcı yok.</p>';
        return;
    }
    
    container.innerHTML = users.map(user => {
        const initial = user.firstName.charAt(0) + user.lastName.charAt(0);
        
        return `
            <div class="user-card">
                <div class="user-avatar">${initial}</div>
                <div class="user-info">
                    <h3>${user.firstName} ${user.lastName}</h3>
                    <p>${user.title}</p>
                </div>
                <div style="margin-left: auto; display: flex; align-items: center; gap: 10px;">
                    <span class="badge badge-role">${user.role}</span>
                    <button class="delete-btn" onclick="deleteUser(${user.id})" ${user.id === currentUser.id ? 'disabled' : ''}>×</button>
                </div>
            </div>
        `;
    }).join('');
}

function deleteUser(userId) {
    if (currentUser.role !== 'manager') {
        alert('Sadece yöneticiler kullanıcı silebilir!');
        return;
    }
    
    if (userId === currentUser.id) {
        alert('Kendi hesabınızı silemezsiniz!');
        return;
    }

    if (confirm('Bu kullanıcıyı silmek istediğinizden emin misiniz? Kullanıcının tüm görevleri atanmamış olarak işaretlenecektir.')) {
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex > -1) {
            const userName = users[userIndex].firstName + ' ' + users[userIndex].lastName;
            users.splice(userIndex, 1);
            
            // Unassign tasks
            tasks.forEach(t => {
                if (t.assigneeId === userId) {
                    t.assigneeId = null; 
                }
            });
            
            saveToMemory();
            
            createActivity({
                taskId: null,
                userId: currentUser.id,
                type: 'User Deleted',
                description: `Kullanıcı silindi: ${userName}`
            });
            
            displayUsers();
            displayTasks();
            updateDashboard();
            alert('Kullanıcı başarıyla silindi.');
        }
    }
}