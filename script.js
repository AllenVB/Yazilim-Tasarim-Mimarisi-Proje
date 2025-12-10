      // Global Variables
        let currentUser = null;
        let users = [];
        let projects = [];
        let tasks = [];
        let activities = [];
        let notifications = [];

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            loadFromMemory();
            
            document.getElementById('loginForm').addEventListener('submit', handleLogin);
            document.getElementById('registerForm').addEventListener('submit', handleRegister);
            document.getElementById('projectForm').addEventListener('submit', handleCreateProject);
            document.getElementById('taskForm').addEventListener('submit', handleCreateTask);
            
            // Demo data
            if (users.length === 0) {
                createDemoData();
            }
        });

        // Demo Data
        function createDemoData() {
            users = [
                {
                    id: 1,
                    firstName: 'Ahmet',
                    lastName: 'Yılmaz',
                    email: 'ahmet@example.com',
                    password: '123456',
                    title: 'Project Manager',
                    contacts: ['ahmet@example.com', '+90 532 111 2233']
                },
                {
                    id: 2,
                    firstName: 'Ayşe',
                    lastName: 'Demir',
                    email: 'ayse@example.com',
                    password: '123456',
                    title: 'Developer',
                    contacts: ['ayse@example.com', '+90 533 444 5566']
                },
                {
                    id: 3,
                    firstName: 'Mehmet',
                    lastName: 'Kara',
                    email: 'mehmet@example.com',
                    password: '123456',
                    title: 'Analyst',
                    contacts: ['mehmet@example.com']
                }
            ];

            projects = [
                {
                    id: 1,
                    name: 'E-Ticaret Platformu',
                    startDate: '2024-01-01',
                    endDate: '2024-06-30',
                    managerId: 1,
                    description: 'Modern e-ticaret platformu geliştirme projesi',
                    createdAt: new Date().toISOString()
                }
            ];

            tasks = [
                {
                    id: 1,
                    projectId: 1,
                    title: 'Login sayfası tasarımı',
                    type: 'Feature',
                    storyPoint: 5,
                    status: 'In Progress',
                    assigneeId: 2,
                    description: 'Kullanıcı giriş sayfası tasarımı ve implementasyonu',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 2,
                    projectId: 1,
                    title: 'API entegrasyonu',
                    type: 'Bug',
                    storyPoint: 8,
                    status: 'To Do',
                    assigneeId: 2,
                    description: 'Backend API entegrasyon sorunu',
                    createdAt: new Date().toISOString()
                }
            ];

            activities = [
                {
                    id: 1,
                    taskId: 1,
                    userId: 2,
                    type: 'Status Change',
                    description: 'Görev durumu "To Do" olarak güncellendi',
                    timestamp: new Date().toISOString()
                }
            ];

            notifications = [
                {
                    id: 1,
                    userId: 2,
                    title: 'Yeni görev atandı',
                    message: 'Size "Login sayfası tasarımı" görevi atandı',
                    priority: 'High',
                    status: 'Unread',
                    timestamp: new Date().toISOString()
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

        // Auth Functions
        function handleLogin(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;
            
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                currentUser = user;
                showDashboard();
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
            
            const newUser = {
                id: Date.now(),
                firstName: document.getElementById('registerFirstName').value.trim(),
                lastName: document.getElementById('registerLastName').value.trim(),
                email: email,
                password: document.getElementById('registerPassword').value,
                title: document.getElementById('registerTitle').value,
                contacts: [
                    email,
                    document.getElementById('registerPhone').value
                ].filter(Boolean)
            };
            
            users.push(newUser);
            saveToMemory();
            
            alert('Kayıt başarılı! Giriş yapabilirsiniz.');
            showLoginForm();
        }

        function logout() {
            currentUser = null;
            document.getElementById('mainDashboard').style.display = 'none';
            document.getElementById('loginScreen').style.display = 'block';
            document.getElementById('notificationPanel').classList.remove('open');
        }

        function showLoginForm() {
            document.getElementById('registerScreen').style.display = 'none';
            document.getElementById('loginScreen').style.display = 'block';
        }

        function showRegisterForm() {
            document.getElementById('loginScreen').style.display = 'none';
            document.getElementById('registerScreen').style.display = 'block';
        }

        function showDashboard() {
            document.getElementById('loginScreen').style.display = 'none';
            document.getElementById('registerScreen').style.display = 'none';
            document.getElementById('mainDashboard').style.display = 'block';
            
            document.getElementById('userWelcome').textContent = 
                `Hoşgeldiniz, ${currentUser.firstName} ${currentUser.lastName} - ${currentUser.title}`;
            
            updateDashboard();
        }

        // Navigation
        function showSection(sectionId) {
            document.querySelectorAll('.menu-item').forEach(item => {
                item.classList.remove('active');
            });
            event.target.closest('.menu-item').classList.add('active');
            
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            document.getElementById(sectionId).classList.add('active');
            
            if (sectionId === 'projects') displayProjects();
            else if (sectionId === 'tasks') displayTasks();
            else if (sectionId === 'activities') displayActivities();
            else if (sectionId === 'users') displayUsers();
            else if (sectionId === 'dashboard') updateDashboard();
        }

        // Update Dashboard
        function updateDashboard() {
            document.getElementById('statProjects').textContent = projects.length;
            document.getElementById('statTasks').textContent = tasks.length;
            document.getElementById('statUsers').textContent = users.length;
            document.getElementById('statActivities').textContent = activities.length;
            
            displayRecentActivities();
            updateNotifications();
        }

        function displayRecentActivities() {
            const container = document.getElementById('recentActivities');
            const recent = activities.slice(-10).reverse();
            
            if (recent.length === 0) {
                container.innerHTML = '<p style="color: #999;">Henüz aktivite yok.</p>';
                return;
            }
            
            container.innerHTML = recent.map(activity => {
                const user = users.find(u => u.id === activity.userId);
                const task = tasks.find(t => t.id === activity.taskId);
                const time = new Date(activity.timestamp).toLocaleString('tr-TR');
                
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
            const select = document.getElementById('projectManager');
            select.innerHTML = '<option value="">Seçiniz...</option>' +
                users.map(u => `<option value="${u.id}">${u.firstName} ${u.lastName}</option>`).join('');
            
            document.getElementById('projectModal').classList.add('open');
        }

        function closeProjectModal() {
            document.getElementById('projectModal').classList.remove('open');
            document.getElementById('projectForm').reset();
        }

        function handleCreateProject(e) {
            e.preventDefault();
            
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
                description: `"${project.name}" projesi oluşturuldu`
            });
            
            closeProjectModal();
            displayProjects();
            updateDashboard();
            alert('Proje başarıyla oluşturuldu!');
        }

        function displayProjects() {
            const container = document.getElementById('projectsList');
            
            if (projects.length === 0) {
                container.innerHTML = '<p style="text-align: center; color: #999;">Henüz proje yok.</p>';
                return;
            }
            
            container.innerHTML = projects.map(project => {
                const manager = users.find(u => u.id === project.managerId);
                const projectTasks = tasks.filter(t => t.projectId === project.id);
                const completedTasks = projectTasks.filter(t => t.status === 'Done').length;
                const progress = projectTasks.length > 0 ? Math.round((completedTasks / projectTasks.length) * 100) : 0;
                
                return `
                    <div class="card">
                        <button class="delete-btn" onclick="deleteProject(${project.id})">×</button>
                        <div class="card-header">
                            <div class="card-title">📁 ${project.name}</div>
                        </div>
                        <div class="card-content">${project.description || 'Açıklama yok'}</div>
                        <div class="card-info">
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

        function deleteProject(projectId) {
            if (confirm('Bu projeyi silmek istediğinizden emin misiniz?')) {
                projects = projects.filter(p => p.id !== projectId);
                tasks = tasks.filter(t => t.projectId !== projectId);
                saveToMemory();
                displayProjects();
                updateDashboard();
            }
        }

        // Tasks
        function openTaskModal() {
            const projectSelect = document.getElementById('taskProject');
            projectSelect.innerHTML = '<option value="">Seçiniz...</option>' +
                projects.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
            
            const assigneeSelect = document.getElementById('taskAssignee');
            assigneeSelect.innerHTML = '<option value="">Seçiniz...</option>' +
                users.map(u => `<option value="${u.id}">${u.firstName} ${u.lastName}</option>`).join('');
            
            document.getElementById('taskModal').classList.add('open');
        }

        function closeTaskModal() {
            document.getElementById('taskModal').classList.remove('open');
            document.getElementById('taskForm').reset();
        }

        function handleCreateTask(e) {
            e.preventDefault();
            
            const task = {
                id: Date.now(),
                projectId: parseInt(document.getElementById('taskProject').value),
                title: document.getElementById('taskTitle').value,
                type: document.getElementById('taskType').value,
                storyPoint: parseInt(document.getElementById('taskStoryPoint').value),
                status: 'To Do',
                assigneeId: parseInt(document.getElementById('taskAssignee').value),
                description: document.getElementById('taskDescription').value,
                createdAt: new Date().toISOString()
            };
            
            tasks.push(task);
            saveToMemory();
            
            createActivity({
                taskId: task.id,
                userId: currentUser.id,
                type: 'Task Created',
                description: `"${task.title}" görevi oluşturuldu`
            });
            
            createNotification({
                userId: task.assigneeId,
                title: 'Yeni görev atandı',
                message: `Size "${task.title}" görevi atandı`,
                priority: 'High'
            });
            
            closeTaskModal();
            displayTasks();
            updateDashboard();
            alert('Görev başarıyla oluşturuldu!');
        }

        function displayTasks() {
            const container = document.getElementById('tasksList');
            
            if (tasks.length === 0) {
                container.innerHTML = '<p style="text-align: center; color: #999;">Henüz görev yok.</p>';
                return;
            }
            
            container.innerHTML = tasks.map(task => {
                const project = projects.find(p => p.id === task.projectId);
                const assignee = users.find(u => u.id === task.assigneeId);
                
                return `
                    <div class="card">
                        <button class="delete-btn" onclick="deleteTask(${task.id})">×</button>
                        <div class="card-header">
                            <div class="card-title">✅ ${task.title}</div>
                            <span class="badge badge-type">${task.type}</span>
                        </div>
                        <div class="card-content">${task.description || 'Açıklama yok'}</div>
                        <div class="card-info">
                            <div class="card-info-item">
                                <span>📁</span>
                                <span><strong>Proje:</strong> ${project ? project.name : 'Belirtilmemiş'}</span>
                            </div>
                            <div class="card-info-item">
                                <span>👤</span>
                                <span><strong>Atanan:</strong> ${assignee ? assignee.firstName + ' ' + assignee.lastName : 'Belirtilmemiş'}</span>
                            </div>
                            <div class="card-info-item">
                                <span>📊</span>
                                <span><strong>Story Point:</strong> ${task.storyPoint}</span>
                            </div>
                            <div class="card-info-item">
                                <span>⏱️</span>
                                <span><strong>Durum:</strong> ${task.status}</span>
                            </div>
                        </div>
                        <div class="status-buttons">
                            <button class="status-btn ${task.status === 'To Do' ? 'active' : ''}" 
                                onclick="updateTaskStatus(${task.id}, 'To Do')">To Do</button>
                            <button class="status-btn ${task.status === 'In Progress' ? 'active' : ''}" 
                                onclick="updateTaskStatus(${task.id}, 'In Progress')">In Progress</button>
                            <button class="status-btn ${task.status === 'Code Review' ? 'active' : ''}" 
                                onclick="updateTaskStatus(${task.id}, 'Code Review')">Review</button>
                            <button class="status-btn ${task.status === 'Done' ? 'active' : ''}" 
                                onclick="updateTaskStatus(${task.id}, 'Done')">Done</button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function updateTaskStatus(taskId, newStatus) {
            const task = tasks.find(t => t.id === taskId);
            if (task && task.status !== newStatus) {
                const oldStatus = task.status;
                task.status = newStatus;
                saveToMemory();
                
                createActivity({
                    taskId: task.id,
                    userId: currentUser.id,
                    type: 'Status Change',
                    description: `Görev durumu "${oldStatus}" → "${newStatus}" olarak güncellendi`
                });
                
                if (newStatus === 'Done') {
                    createNotification({
                        userId: task.assigneeId,
                        title: 'Görev tamamlandı',
                        message: `"${task.title}" görevi tamamlandı olarak işaretlendi`,
                        priority: 'Medium'
                    });
                }
                
                displayTasks();
                updateDashboard();
            }
        }

        function deleteTask(taskId) {
            if (confirm('Bu görevi silmek istediğinizden emin misiniz?')) {
                tasks = tasks.filter(t => t.id !== taskId);
                activities = activities.filter(a => a.taskId !== taskId);
                saveToMemory();
                displayTasks();
                updateDashboard();
            }
        }

        // Activities
        function createActivity(data) {
            const activity = {
                id: Date.now(),
                taskId: data.taskId,
                userId: data.userId,
                type: data.type,
                description: data.description,
                timestamp: new Date().toISOString()
            };
            
            activities.push(activity);
            saveToMemory();
        }

        function displayActivities() {
            const container = document.getElementById('activitiesList');
            
            if (activities.length === 0) {
                container.innerHTML = '<p style="color: #999;">Henüz aktivite yok.</p>';
                return;
            }
            
            const sortedActivities = [...activities].reverse();
            
            container.innerHTML = sortedActivities.map(activity => {
                const user = users.find(u => u.id === activity.userId);
                const task = tasks.find(t => t.id === activity.taskId);
                const time = new Date(activity.timestamp).toLocaleString('tr-TR');
                
                return `
                    <div class="timeline-item">
                        <div class="timeline-content">
                            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 5px;">
                                <strong>${user ? user.firstName + ' ' + user.lastName : 'Kullanıcı'}</strong>
                                <span class="badge badge-type">${activity.type}</span>
                            </div>
                            <p>${activity.description}</p>
                            ${task ? `<span class="badge badge-status">${task.title}</span>` : ''}
                            <div class="timeline-time">${time}</div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        // Notifications
        function createNotification(data) {
            const notification = {
                id: Date.now(),
                userId: data.userId,
                title: data.title,
                message: data.message,
                priority: data.priority || 'Medium',
                status: 'Unread',
                timestamp: new Date().toISOString()
            };
            
            notifications.push(notification);
            saveToMemory();
            updateNotifications();
        }

        function updateNotifications() {
            const userNotifications = notifications.filter(n => n.userId === currentUser.id);
            const unreadCount = userNotifications.filter(n => n.status === 'Unread').length;
            
            document.getElementById('unreadCount').textContent = unreadCount;
            
            const container = document.getElementById('notificationList');
            
            if (userNotifications.length === 0) {
                container.innerHTML = '<p style="padding: 20px; text-align: center; color: #999;">Bildirim yok</p>';
                return;
            }
            
            container.innerHTML = userNotifications.reverse().map(notif => `
                <div class="notification-item ${notif.status === 'Unread' ? 'unread' : ''}" 
                     onclick="markNotificationAsRead(${notif.id})">
                    <h4>${notif.title}</h4>
                    <p>${notif.message}</p>
                    <small>
                        <span class="badge ${notif.priority === 'High' ? 'badge-priority-high' : notif.priority === 'Medium' ? 'badge-priority-medium' : 'badge-priority-low'}">
                            ${notif.priority}
                        </span>
                        ${new Date(notif.timestamp).toLocaleString('tr-TR')}
                    </small>
                </div>
            `).join('');
        }

        function toggleNotificationPanel() {
            document.getElementById('notificationPanel').classList.toggle('open');
        }

        function markNotificationAsRead(notifId) {
            const notif = notifications.find(n => n.id === notifId);
            if (notif && notif.status === 'Unread') {
                notif.status = 'Read';
                saveToMemory();
                updateNotifications();
            }
        }

        // Users
        function displayUsers() {
            const container = document.getElementById('usersList');
            
            container.innerHTML = users.map(user => {
                const userTasks = tasks.filter(t => t.assigneeId === user.id);
                const completedTasks = userTasks.filter(t => t.status === 'Done').length;
                
                return `
                    <div class="user-card">
                        <div class="user-avatar">${user.firstName.charAt(0)}${user.lastName.charAt(0)}</div>
                        <div style="flex: 1;">
                            <div class="user-info">
                                <h3>${user.firstName} ${user.lastName}</h3>
                                <p>${user.title}</p>
                            </div>
                            <div class="contact-list">
                                ${user.contacts.map(c => `<div class="contact-item">📧 ${c}</div>`).join('')}
                            </div>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-size: 24px; font-weight: bold; color: #667eea;">${userTasks.length}</div>
                            <div style="font-size: 12px; color: #666;">Görev</div>
                            <div style="font-size: 12px; color: #28a745; margin-top: 5px;">✅ ${completedTasks} Tamamlandı</div>
                        </div>
                    </div>
                `;
            }).join('');
        }
