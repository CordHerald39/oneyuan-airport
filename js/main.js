// 一元机场官网 - 主JavaScript文件

// 移动端导航菜单切换
document.addEventListener('DOMContentLoaded', function() {
    // 创建移动端菜单按钮（如果不存在）
    const navbar = document.querySelector('.navbar .container');
    if (navbar && !document.querySelector('.nav-toggle')) {
        const navToggle = document.createElement('button');
        navToggle.className = 'nav-toggle';
        navToggle.innerHTML = '☰';
        navToggle.setAttribute('aria-label', '菜单');
        navbar.insertBefore(navToggle, navbar.querySelector('.nav-menu'));

        // 菜单切换功能
        navToggle.addEventListener('click', function() {
            const navMenu = document.querySelector('.nav-menu');
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 教程页面平台切换功能
    const platformBtns = document.querySelectorAll('.platform-btn');
    if (platformBtns.length > 0) {
        platformBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // 移除所有active类
                platformBtns.forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.platform-tutorial').forEach(t => t.classList.remove('active'));

                // 添加active类到当前按钮和对应内容
                this.classList.add('active');
                const platform = this.getAttribute('data-platform');
                document.getElementById(platform).classList.add('active');
            });
        });
    }

    // 价格套餐卡片悬停效果增强
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // 联系表单验证和提交
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // 获取表单数据
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            // 简单验证
            if (!formData.name || !formData.email || !formData.message) {
                alert('请填写所有必填项');
                return;
            }

            // 验证邮箱格式
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                alert('请输入有效的邮箱地址');
                return;
            }

            // 实际项目中，这里应该发送到后端API
            console.log('表单提交:', formData);
            alert('感谢您的留言！我们会尽快回复您。');
            contactForm.reset();
        });
    }

    // FAQ手风琴效果
    const faqItems = document.querySelectorAll('.faq-item h3');
    faqItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isActive = content.style.display === 'block';

            // 关闭所有FAQ
            document.querySelectorAll('.faq-item p, .faq-item ul').forEach(p => {
                p.style.display = 'none';
            });

            // 切换当前FAQ
            if (!isActive) {
                content.style.display = 'block';
            }
        });
    });

    // 返回顶部按钮
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '↑';
    backToTop.setAttribute('aria-label', '返回顶部');
    backToTop.style.display = 'none';
    document.body.appendChild(backToTop);

    // 滚动时显示/隐藏返回顶部按钮
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });

    // 返回顶部功能
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 节点延迟测试模拟（教程页面）
    const testLatencyBtn = document.getElementById('test-latency');
    if (testLatencyBtn) {
        testLatencyBtn.addEventListener('click', function() {
            this.textContent = '测试中...';
            this.disabled = true;

            // 模拟延迟测试
            setTimeout(() => {
                const latencies = [
                    { node: '香港节点1', latency: Math.floor(Math.random() * 50) + 10 },
                    { node: '日本节点1', latency: Math.floor(Math.random() * 80) + 30 },
                    { node: '新加坡节点1', latency: Math.floor(Math.random() * 70) + 25 },
                    { node: '美国节点1', latency: Math.floor(Math.random() * 150) + 100 }
                ];

                let resultHTML = '<h4>延迟测试结果：</h4><ul>';
                latencies.forEach(item => {
                    resultHTML += `<li>${item.node}: ${item.latency}ms</li>`;
                });
                resultHTML += '</ul>';

                const resultDiv = document.getElementById('latency-result') || document.createElement('div');
                resultDiv.id = 'latency-result';
                resultDiv.innerHTML = resultHTML;
                resultDiv.style.marginTop = '20px';
                resultDiv.style.padding = '15px';
                resultDiv.style.background = '#f0f9ff';
                resultDiv.style.borderRadius = '8px';
                resultDiv.style.border = '1px solid #0ea5e9';

                this.parentElement.appendChild(resultDiv);
                this.textContent = '重新测试';
                this.disabled = false;
            }, 2000);
        });
    }

    // 图片懒加载
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // 添加页面加载动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.3s';
        document.body.style.opacity = '1';
    }, 100);
});

// 复制到剪贴板功能（用于订阅链接等）
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('已复制到剪贴板');
        }).catch(err => {
            console.error('复制失败:', err);
        });
    } else {
        // 兼容旧浏览器
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showNotification('已复制到剪贴板');
        } catch (err) {
            console.error('复制失败:', err);
        }
        document.body.removeChild(textArea);
    }
}

// 显示通知消息
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .back-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        transition: all 0.3s;
        z-index: 1000;
    }

    .back-to-top:hover {
        transform: translateY(-5px);
        box-shadow: 0 6px 12px rgba(0,0,0,0.15);
    }

    .nav-toggle {
        display: none;
        background: none;
        border: none;
        font-size: 24px;
        color: white;
        cursor: pointer;
        padding: 5px 10px;
    }

    @media (max-width: 768px) {
        .nav-toggle {
            display: block;
        }

        .nav-menu {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(102, 126, 234, 0.98);
            flex-direction: column;
            padding: 20px;
        }

        .nav-menu.active {
            display: flex;
        }

        .nav-menu li {
            margin: 10px 0;
        }
    }
`;
document.head.appendChild(style);


// 弹窗广告功能 - 每次访问都显示
(function() {
    // 创建弹窗HTML
    function createPopup() {
        const popupHTML = `
            <div class="popup-overlay" id="promotionPopup">
                <div class="popup-content" role="document">
                    <button class="popup-close" type="button" aria-label="关闭广告">×</button>
                    <span class="popup-ad-label">广告</span>
                    <div class="popup-stack">
                        <a class="popup-link" href="https://189.24.66.76/register?aff=DjVQGjJK" target="_blank" rel="sponsored noopener noreferrer">
                            <p class="popup-title" id="popup-title">Clash 机场推荐</p>
                            <img class="popup-image" src="https://free.picui.cn/free/2026/06/05/6a229370bf0c1.png" alt="Clash 机场推荐广告" loading="lazy" referrerpolicy="no-referrer">
                        </a>
                        <div class="popup-shop-wrap">
                            <a class="popup-shop-btn" href="https://189.24.66.76/register?aff=DjVQGjJK" target="_blank" rel="sponsored noopener noreferrer" aria-label="打开加速器下载页面">加速器下载</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', popupHTML);
    }

    // 显示弹窗
    function showPopup() {
        const popup = document.getElementById('promotionPopup');
        if (popup) {
            popup.classList.add('active');
        }
    }

    // 关闭弹窗
    function closePopup() {
        const popup = document.getElementById('promotionPopup');
        if (popup) {
            popup.classList.remove('active');
        }
    }

    // 初始化弹窗
    function initPopup() {
        // 创建弹窗
        createPopup();

        // 页面加载1秒后显示弹窗
        setTimeout(() => {
            showPopup();
        }, 1000);

        // 绑定关闭按钮
        const closeBtn = document.querySelector('#promotionPopup .popup-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', closePopup);
        }

        // 点击遮罩层关闭
        const overlay = document.getElementById('promotionPopup');
        if (overlay) {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    closePopup();
                }
            });
        }

        // ESC键关闭
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closePopup();
            }
        });
    }

    // 页面加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPopup);
    } else {
        initPopup();
    }
})();
