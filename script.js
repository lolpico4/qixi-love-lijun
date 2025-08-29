// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
    startAnimations();
    displayCurrentDate();
    createFallingPetals();
});

// 初始化页面
function initializePage() {
    // 设置爱心计数器初始值为520（表示“我爱你”）
    const loveCount = localStorage.getItem('loveCount') || 520;
    document.getElementById('love-count').textContent = loveCount;
    
    // 加载保存的情话
    loadLoveMessages();
    
    // 添加页面加载动画
    addLoadAnimation();
    
    // 初始化爱意条
    initLoveBar();
}

// 设置事件监听器
function setupEventListeners() {
    // 爱心按钮点击事件
    const loveBtn = document.getElementById('love-btn');
    const heartIcon = document.getElementById('heart-icon');
    const loveCountEl = document.getElementById('love-count');
    
    loveBtn.addEventListener('click', function() {
        // 增加爱心计数
        let currentCount = parseInt(loveCountEl.textContent) || 520;
        currentCount += 10; // 每次增加10，表示爱意更浓
        loveCountEl.textContent = currentCount;
        
        // 保存到本地存储
        localStorage.setItem('loveCount', currentCount);
        
        // 爱心动画效果
        heartIcon.style.transform = 'scale(1.8)';
        heartIcon.style.color = '#ff6b9d';
        
        setTimeout(() => {
            heartIcon.style.transform = 'scale(1)';
            heartIcon.style.color = '';
        }, 500);
        
        // 创建飞舞的爱心
        createFlyingHeart();
        createSpecialLoveEffect();
        
        // 按钮点击效果
        loveBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            loveBtn.style.transform = 'scale(1)';
        }, 200);
        
        // 特殊里程碑
        checkLoveMilestone(currentCount);
    });
    
    // 许愿按钮事件
    const makeWishBtn = document.getElementById('make-wish-btn');
    const wishInput = document.getElementById('wish-input');
    
    makeWishBtn.addEventListener('click', function() {
        const wishText = wishInput.value.trim();
        if (wishText) {
            addLoveMessage(wishText);
            wishInput.value = '';
            
            // 发送成功提示
            showLoveSuccess();
        } else {
            // 提示输入情话
            wishInput.focus();
            wishInput.placeholder = '快写下你想对丽君说的话...';
            wishInput.style.borderColor = '#ff6b9d';
            
            setTimeout(() => {
                wishInput.placeholder = '写下你想对丽君说的话...';
                wishInput.style.borderColor = '';
            }, 2000);
        }
    });
    
    // 回车键发送情话
    wishInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            makeWishBtn.click();
        }
    });
    
    // 鼠标移动星空效果
    document.addEventListener('mousemove', function(e) {
        createMouseStars(e.clientX, e.clientY);
    });
}

// 显示当前日期
function displayCurrentDate() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    };
    const dateString = now.toLocaleDateString('zh-CN', options);
    document.getElementById('current-date').textContent = dateString;
}

// 添加情话
function addLoveMessage(messageText) {
    const wishesDisplay = document.getElementById('wishes-display');
    const messageItem = document.createElement('div');
    messageItem.className = 'wish-item';
    
    const now = new Date();
    const timeString = now.toLocaleTimeString('zh-CN', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    messageItem.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <span>💕 ${messageText}</span>
            <small style="color: rgba(255,255,255,0.6);">${timeString}</small>
        </div>
    `;
    
    // 添加到显示区域顶部
    wishesDisplay.insertBefore(messageItem, wishesDisplay.firstChild);
    
    // 保存情话到本地存储
    saveLoveMessage(messageText, timeString);
    
    // 限制显示的情话数量
    const messageItems = wishesDisplay.querySelectorAll('.wish-item');
    if (messageItems.length > 8) {
        wishesDisplay.removeChild(messageItems[messageItems.length - 1]);
    }
}

// 保存情话到本地存储
function saveLoveMessage(messageText, time) {
    let messages = JSON.parse(localStorage.getItem('loveMessages') || '[]');
    messages.unshift({ text: messageText, time: time, date: new Date().toDateString() });
    
    // 只保存最近的20条情话
    if (messages.length > 20) {
        messages = messages.slice(0, 20);
    }
    
    localStorage.setItem('loveMessages', JSON.stringify(messages));
}

// 加载保存的情话
function loadLoveMessages() {
    const messages = JSON.parse(localStorage.getItem('loveMessages') || '[]');
    const wishesDisplay = document.getElementById('wishes-display');
    
    messages.slice(0, 8).forEach(message => {
        const messageItem = document.createElement('div');
        messageItem.className = 'wish-item';
        messageItem.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span>💕 ${message.text}</span>
                <small style="color: rgba(255,255,255,0.6);">${message.time}</small>
            </div>
        `;
        wishesDisplay.appendChild(messageItem);
    });
}

// 创建飞舞的爱心
function createFlyingHeart() {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = Math.random() * window.innerHeight + 'px';
    heart.style.fontSize = '2rem';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1000';
    heart.style.animation = 'flyAway 2s ease-out forwards';
    
    document.body.appendChild(heart);
    
    // 2秒后移除元素
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 2000);
}

// 添加飞舞动画的CSS
const flyAwayStyle = document.createElement('style');
flyAwayStyle.textContent = `
    @keyframes flyAway {
        0% {
            transform: scale(1) translateY(0);
            opacity: 1;
        }
        100% {
            transform: scale(0) translateY(-100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(flyAwayStyle);

// 发送成功提示
function showLoveSuccess() {
    const messages = [
        '丽君，你的微笑是我最美的风景✨',
        '我的心意已经发送给你了💕',
        '丽君，你是我的星辰和月亮🌙',
        '每一句话都包含了我对你的爱❤️'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    const successMsg = document.createElement('div');
    successMsg.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 2rem; margin-bottom: 10px;">💕</div>
            <div>${randomMessage}</div>
        </div>
    `;
    successMsg.style.position = 'fixed';
    successMsg.style.top = '50%';
    successMsg.style.left = '50%';
    successMsg.style.transform = 'translate(-50%, -50%)';
    successMsg.style.background = 'linear-gradient(45deg, rgba(255, 107, 157, 0.95), rgba(255, 159, 243, 0.95))';
    successMsg.style.color = 'white';
    successMsg.style.padding = '25px 35px';
    successMsg.style.borderRadius = '25px';
    successMsg.style.fontSize = '1.2rem';
    successMsg.style.zIndex = '1000';
    successMsg.style.animation = 'loveMessageAppear 4s ease-in-out forwards';
    successMsg.style.boxShadow = '0 10px 30px rgba(255, 107, 157, 0.4)';
    successMsg.style.border = '2px solid rgba(255, 255, 255, 0.3)';
    
    document.body.appendChild(successMsg);
    
    setTimeout(() => {
        if (successMsg.parentNode) {
            successMsg.parentNode.removeChild(successMsg);
        }
    }, 4000);
}

// 添加爱意消息动画
const loveMessageStyle = document.createElement('style');
loveMessageStyle.textContent = `
    @keyframes loveMessageAppear {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5) rotate(-10deg); }
        20% { opacity: 1; transform: translate(-50%, -50%) scale(1.1) rotate(5deg); }
        80% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8) rotate(10deg); }
    }
`;
document.head.appendChild(loveMessageStyle);

// 创建飘落的花瓣
function createFallingPetals() {
    const petalsContainer = document.getElementById('petals-container');
    const petals = ['🌸', '🌺', '🌹', '💐', '🌷'];
    
    setInterval(() => {
        if (Math.random() < 0.3) { // 30%的概率创建花瓣
            const petal = document.createElement('div');
            petal.className = 'petal';
            petal.textContent = petals[Math.floor(Math.random() * petals.length)];
            petal.style.left = Math.random() * 100 + '%';
            petal.style.animationDuration = (Math.random() * 5 + 3) + 's';
            petal.style.fontSize = (Math.random() * 10 + 15) + 'px';
            
            petalsContainer.appendChild(petal);
            
            // 动画结束后移除元素
            petal.addEventListener('animationend', () => {
                if (petal.parentNode) {
                    petal.parentNode.removeChild(petal);
                }
            });
        }
    }, 500);
}

// 鼠标移动星星效果
function createMouseStars(x, y) {
    if (Math.random() < 0.1) { // 10%的概率创建星星
        const star = document.createElement('div');
        star.textContent = '✨';
        star.style.position = 'fixed';
        star.style.left = (x - 10) + 'px';
        star.style.top = (y - 10) + 'px';
        star.style.pointerEvents = 'none';
        star.style.fontSize = '20px';
        star.style.zIndex = '999';
        star.style.animation = 'starTwinkle 1s ease-out forwards';
        
        document.body.appendChild(star);
        
        setTimeout(() => {
            if (star.parentNode) {
                star.parentNode.removeChild(star);
            }
        }, 1000);
    }
}

// 添加星星闪烁动画
const starTwinkleStyle = document.createElement('style');
starTwinkleStyle.textContent = `
    @keyframes starTwinkle {
        0% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.5; transform: scale(1.2); }
        100% { opacity: 0; transform: scale(0.8); }
    }
`;
document.head.appendChild(starTwinkleStyle);

// 启动动画效果
function startAnimations() {
    // 为元素添加延迟动画
    const animatedElements = document.querySelectorAll('.slide-up');
    animatedElements.forEach((element, index) => {
        element.style.animationDelay = (index * 0.2) + 's';
    });
}

// 页面加载动画
function addLoadAnimation() {
    const body = document.body;
    body.style.opacity = '0';
    body.style.transition = 'opacity 1s ease-in-out';
    
    setTimeout(() => {
        body.style.opacity = '1';
    }, 100);
}

// 添加节日特效
function addFestivalEffects() {
    // 每隔一段时间创建特效
    setInterval(() => {
        if (Math.random() < 0.2) {
            createRandomEffect();
        }
    }, 2000);
}

// 创建随机特效
function createRandomEffect() {
    const effects = ['💫', '⭐', '🌟', '✨', '💖'];
    const effect = document.createElement('div');
    effect.textContent = effects[Math.floor(Math.random() * effects.length)];
    effect.style.position = 'fixed';
    effect.style.left = Math.random() * window.innerWidth + 'px';
    effect.style.top = Math.random() * window.innerHeight + 'px';
    effect.style.fontSize = '2rem';
    effect.style.pointerEvents = 'none';
    effect.style.zIndex = '1000';
    effect.style.animation = 'effectPulse 2s ease-in-out forwards';
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        if (effect.parentNode) {
            effect.parentNode.removeChild(effect);
        }
    }, 2000);
}

// 添加特效动画
const effectPulseStyle = document.createElement('style');
effectPulseStyle.textContent = `
    @keyframes effectPulse {
        0% { opacity: 0; transform: scale(0); }
        50% { opacity: 1; transform: scale(1.2); }
        100% { opacity: 0; transform: scale(0); }
    }
    
    @keyframes specialLoveEffect {
        0% { opacity: 1; transform: scale(1) rotate(0deg); }
        50% { opacity: 0.8; transform: scale(1.5) rotate(180deg); }
        100% { opacity: 0; transform: scale(0.5) rotate(360deg); }
    }
`;
document.head.appendChild(effectPulseStyle);

// 创建特殊爱意特效
function createSpecialLoveEffect() {
    const effects = ['💕', '💖', '💗', '💘', '💙', '💚', '💛', '💜', '💝'];
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const effect = document.createElement('div');
            effect.textContent = effects[Math.floor(Math.random() * effects.length)];
            effect.style.position = 'fixed';
            effect.style.left = Math.random() * window.innerWidth + 'px';
            effect.style.top = Math.random() * window.innerHeight + 'px';
            effect.style.fontSize = '2.5rem';
            effect.style.pointerEvents = 'none';
            effect.style.zIndex = '1000';
            effect.style.animation = 'specialLoveEffect 3s ease-out forwards';
            
            document.body.appendChild(effect);
            
            setTimeout(() => {
                if (effect.parentNode) {
                    effect.parentNode.removeChild(effect);
                }
            }, 3000);
        }, i * 100);
    }
}

// 启动节日特效
setTimeout(addFestivalEffects, 3000);

// 添加平滑滚动效果
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 检查爱意里程碑
function checkLoveMilestone(count) {
    const milestones = {
        1314: '一生一世，我爱丽君！ 💕',
        999: '长久久久，永远在一起！ 💖',
        888: '发发发，爱意越来越浓！ ✨',
        777: '七夕特别纪念！ 🎆'
    };
    
    if (milestones[count]) {
        setTimeout(() => {
            showSpecialMilestone(milestones[count]);
        }, 500);
    }
}

// 显示特殊里程碑
function showSpecialMilestone(message) {
    const milestone = document.createElement('div');
    milestone.innerHTML = `
        <div style="text-align: center;">
            <h3 style="color: #feca57; margin-bottom: 15px;">🎉 特殊时刻 🎉</h3>
            <p style="font-size: 1.3rem; color: white;">${message}</p>
        </div>
    `;
    milestone.style.position = 'fixed';
    milestone.style.top = '50%';
    milestone.style.left = '50%';
    milestone.style.transform = 'translate(-50%, -50%)';
    milestone.style.background = 'linear-gradient(45deg, rgba(255, 107, 157, 0.95), rgba(254, 202, 87, 0.95))';
    milestone.style.padding = '30px';
    milestone.style.borderRadius = '20px';
    milestone.style.zIndex = '1001';
    milestone.style.animation = 'milestoneAppear 5s ease-in-out forwards';
    milestone.style.boxShadow = '0 15px 40px rgba(255, 107, 157, 0.5)';
    milestone.style.border = '3px solid #feca57';
    
    document.body.appendChild(milestone);
    
    // 点击关闭
    milestone.addEventListener('click', () => {
        milestone.style.animation = 'milestoneDisappear 0.5s ease-in-out forwards';
        setTimeout(() => {
            if (milestone.parentNode) {
                milestone.parentNode.removeChild(milestone);
            }
        }, 500);
    });
    
    // 自动关闭
    setTimeout(() => {
        if (milestone.parentNode) {
            milestone.style.animation = 'milestoneDisappear 0.5s ease-in-out forwards';
            setTimeout(() => {
                if (milestone.parentNode) {
                    milestone.parentNode.removeChild(milestone);
                }
            }, 500);
        }
    }, 6000);
}

// 初始化爱意条
function initLoveBar() {
    const loveBar = document.getElementById('love-bar');
    if (loveBar) {
        loveBar.style.width = '100%';
    }
}
function checkQixiFestival() {
    const now = new Date();
    const year = now.getFullYear();
    
    // 简单检查是否接近七夕（农历七月初七大约在公历8月）
    const month = now.getMonth() + 1; // JavaScript月份从0开始
    const day = now.getDate();
    
    if (month === 8 && day >= 1 && day <= 31) {
        // 显示特殊祝福
        setTimeout(() => {
            showSpecialBlessing();
        }, 5000);
    }
}

// 显示特殊祝福
function showSpecialBlessing() {
    const blessing = document.createElement('div');
    blessing.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h3 style="color: #feca57; margin-bottom: 15px;">🌟 七夕特别祝福 🌟</h3>
            <p style="color: white; line-height: 1.6;">
                愿天下有情人终成眷属<br>
                愿你们的爱情如牛郎织女般永恒<br>
                七夕快乐！💕
            </p>
        </div>
    `;
    blessing.style.position = 'fixed';
    blessing.style.top = '50%';
    blessing.style.left = '50%';
    blessing.style.transform = 'translate(-50%, -50%)';
    blessing.style.background = 'rgba(0, 0, 0, 0.8)';
    blessing.style.borderRadius = '20px';
    blessing.style.padding = '30px';
    blessing.style.zIndex = '1001';
    blessing.style.animation = 'blessingAppear 5s ease-in-out forwards';
    blessing.style.maxWidth = '400px';
    blessing.style.border = '2px solid #feca57';
    
    document.body.appendChild(blessing);
    
    // 点击关闭
    blessing.addEventListener('click', () => {
        blessing.style.animation = 'blessingDisappear 0.5s ease-in-out forwards';
        setTimeout(() => {
            if (blessing.parentNode) {
                blessing.parentNode.removeChild(blessing);
            }
        }, 500);
    });
    
    // 自动关闭
    setTimeout(() => {
        if (blessing.parentNode) {
            blessing.style.animation = 'blessingDisappear 0.5s ease-in-out forwards';
            setTimeout(() => {
                if (blessing.parentNode) {
                    blessing.parentNode.removeChild(blessing);
                }
            }, 500);
        }
    }, 8000);
}

// 添加祝福动画
const blessingStyle = document.createElement('style');
blessingStyle.textContent = `
    @keyframes blessingAppear {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
        20% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
        100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    }
    
    @keyframes blessingDisappear {
        0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
    }
`;
document.head.appendChild(blessingStyle);

// 添加特殊动画样式
const milestoneStyle = document.createElement('style');
milestoneStyle.textContent = `
    @keyframes milestoneAppear {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3) rotate(-180deg); }
        30% { opacity: 1; transform: translate(-50%, -50%) scale(1.2) rotate(10deg); }
        100% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
    }
    
    @keyframes milestoneDisappear {
        0% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.3) rotate(180deg); }
    }
`;
document.head.appendChild(milestoneStyle);