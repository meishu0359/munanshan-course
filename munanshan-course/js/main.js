// 穆南杉老师课程网站 - 主JavaScript文件

document.addEventListener('DOMContentLoaded', function() {
    // 导航栏滚动效果
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(26, 54, 93, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '';
            header.style.backdropFilter = '';
        }
    });
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // 更新URL（不刷新页面）
                history.pushState(null, null, targetId);
            }
        });
    });
    
    // 卡片悬停效果
    const cards = document.querySelectorAll('.feature-card, .contact-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 20px 25px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
    
    // 模块卡片数字动画
    const moduleCards = document.querySelectorAll('.module-card');
    moduleCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // 复制微信号功能
    const wechatIdElement = document.querySelector('.wechat-id');
    if (wechatIdElement) {
        wechatIdElement.addEventListener('click', function() {
            const wechatId = this.textContent;
            
            // 复制到剪贴板
            navigator.clipboard.writeText(wechatId).then(() => {
                const originalText = this.textContent;
                this.textContent = '已复制！';
                this.style.backgroundColor = '#10b981';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.backgroundColor = '';
                }, 2000);
            }).catch(err => {
                console.error('复制失败:', err);
                alert('请手动复制微信号：' + wechatId);
            });
        });
        
        wechatIdElement.style.cursor = 'pointer';
        wechatIdElement.title = '点击复制微信号';
    }
    
    // 页面加载动画
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-card, .teacher-profile, .module-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // 初始设置元素透明度
    const animatedElements = document.querySelectorAll('.feature-card, .teacher-profile, .module-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // 监听滚动事件
    window.addEventListener('scroll', animateOnScroll);
    
    // 初始触发一次
    animateOnScroll();
    
    // 移动端菜单切换（如果需要的话）
    const createMobileMenu = () => {
        const navMenu = document.querySelector('.nav-menu');
        if (!navMenu) return;
        
        const menuToggle = document.createElement('button');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.style.background = 'none';
        menuToggle.style.border = 'none';
        menuToggle.style.color = 'white';
        menuToggle.style.fontSize = '1.5rem';
        menuToggle.style.cursor = 'pointer';
        
        const headerContainer = document.querySelector('.header .container');
        headerContainer.appendChild(menuToggle);
        
        menuToggle.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });
        
        // 初始化隐藏（移动端）
        if (window.innerWidth <= 768) {
            navMenu.style.display = 'none';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'var(--primary-dark)';
            navMenu.style.padding = '1rem';
            navMenu.style.gap = '1rem';
        }
    };
    
    // 检查屏幕大小，决定是否创建移动菜单
    if (window.innerWidth <= 768) {
        createMobileMenu();
    }
    
    // 窗口大小改变时重新检查
    window.addEventListener('resize', function() {
        const navMenu = document.querySelector('.nav-menu');
        if (window.innerWidth > 768 && navMenu) {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'row';
            navMenu.style.position = 'static';
            navMenu.style.background = 'none';
            navMenu.style.padding = '0';
        } else if (window.innerWidth <= 768 && navMenu) {
            if (!document.querySelector('.menu-toggle')) {
                createMobileMenu();
            }
        }
    });
});

// 工具函数：格式化电话号码
function formatPhoneNumber(phone) {
    return phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3');
}

// 工具函数：验证邮箱
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 工具函数：验证手机号
function isValidPhone(phone) {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
}

// 工具函数：防抖
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}