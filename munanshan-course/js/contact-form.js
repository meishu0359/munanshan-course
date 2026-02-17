// 联系表单处理脚本

document.addEventListener('DOMContentLoaded', function() {
    const enrollmentForm = document.getElementById('enrollment-form');
    
    if (!enrollmentForm) return;
    
    // 表单提交处理
    enrollmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 收集表单数据
        const formData = {
            name: document.getElementById('name').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            wechat: document.getElementById('wechat').value.trim(),
            email: document.getElementById('email').value.trim(),
            company: document.getElementById('company').value.trim(),
            position: document.getElementById('position').value.trim(),
            courseType: document.getElementById('course-type').value,
            schedule: document.getElementById('schedule').value,
            experience: document.getElementById('experience').value.trim(),
            goal: document.getElementById('goal').value.trim(),
            source: document.getElementById('source').value,
            questions: document.getElementById('questions').value.trim(),
            submitTime: new Date().toISOString()
        };
        
        // 验证表单
        if (!validateForm(formData)) {
            return;
        }
        
        // 显示加载状态
        const submitButton = enrollmentForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 提交中...';
        submitButton.disabled = true;
        
        // 模拟表单提交（实际项目中应该发送到服务器）
        setTimeout(() => {
            // 在实际项目中，这里应该是AJAX请求
            // fetch('/api/enrollment', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(formData)
            // })
            
            // 模拟成功响应
            showSuccessMessage(formData);
            
            // 重置按钮状态
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            
            // 重置表单
            enrollmentForm.reset();
            
            // 记录到控制台（实际项目中不需要）
            console.log('表单提交成功:', formData);
            
            // 发送邮件通知（实际项目中由后端处理）
            sendEmailNotification(formData);
            
        }, 1500);
    });
    
    // 表单验证
    function validateForm(data) {
        let isValid = true;
        
        // 清除之前的错误信息
        clearErrorMessages();
        
        // 验证姓名
        if (!data.name) {
            showError('name', '请输入姓名');
            isValid = false;
        } else if (data.name.length < 2) {
            showError('name', '姓名至少2个字符');
            isValid = false;
        }
        
        // 验证手机号
        if (!data.phone) {
            showError('phone', '请输入手机号码');
            isValid = false;
        } else if (!isValidPhone(data.phone)) {
            showError('phone', '请输入有效的手机号码');
            isValid = false;
        }
        
        // 验证邮箱
        if (!data.email) {
            showError('email', '请输入电子邮箱');
            isValid = false;
        } else if (!isValidEmail(data.email)) {
            showError('email', '请输入有效的电子邮箱');
            isValid = false;
        }
        
        // 验证课程类型
        if (!data.courseType) {
            showError('course-type', '请选择感兴趣的课程类型');
            isValid = false;
        }
        
        // 验证上课时间
        if (!data.schedule) {
            showError('schedule', '请选择期望的上课时间');
            isValid = false;
        }
        
        // 验证学习目标
        if (!data.goal) {
            showError('goal', '请输入学习目标');
            isValid = false;
        } else if (data.goal.length < 10) {
            showError('goal', '学习目标至少10个字符');
            isValid = false;
        }
        
        return isValid;
    }
    
    // 显示错误信息
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const formGroup = field.closest('.form-group');
        
        // 添加错误样式
        field.style.borderColor = '#ef4444';
        
        // 创建错误消息元素
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = '#ef4444';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        
        formGroup.appendChild(errorDiv);
    }
    
    // 清除错误信息
    function clearErrorMessages() {
        // 移除错误消息元素
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        
        // 重置边框颜色
        document.querySelectorAll('.form-control').forEach(el => {
            el.style.borderColor = '';
        });
    }
    
    // 显示成功消息
    function showSuccessMessage(formData) {
        // 创建成功消息框
        const successModal = document.createElement('div');
        successModal.style.position = 'fixed';
        successModal.style.top = '0';
        successModal.style.left = '0';
        successModal.style.right = '0';
        successModal.style.bottom = '0';
        successModal.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
        successModal.style.display = 'flex';
        successModal.style.alignItems = 'center';
        successModal.style.justifyContent = 'center';
        successModal.style.zIndex = '2000';
        
        const modalContent = document.createElement('div');
        modalContent.style.background = 'white';
        modalContent.style.padding = '2rem';
        modalContent.style.borderRadius = '10px';
        modalContent.style.maxWidth = '500px';
        modalContent.style.width = '90%';
        modalContent.style.textAlign = 'center';
        
        modalContent.innerHTML = `
            <div style="font-size: 4rem; color: #10b981; margin-bottom: 1rem;">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2 style="color: var(--primary-dark); margin-bottom: 1rem;">报名成功！</h2>
            <p style="margin-bottom: 1.5rem;">感谢您提交报名申请，我们的课程顾问将在24小时内与您联系确认。</p>
            <div style="background: #f0f9ff; padding: 1rem; border-radius: 5px; margin-bottom: 1.5rem; text-align: left;">
                <p><strong>您的联系方式：</strong></p>
                <p>姓名：${formData.name}</p>
                <p>电话：${formatPhoneNumber(formData.phone)}</p>
                ${formData.wechat ? `<p>微信：${formData.wechat}</p>` : ''}
            </div>
            <p style="margin-bottom: 1.5rem;">如需紧急联系，请拨打：<strong>400-888-9999</strong> 或添加微信：<strong>mss0359</strong></p>
            <button id="close-modal" class="cta-button" style="border: none; cursor: pointer; padding: 0.75rem 2rem;">
                确定
            </button>
        `;
        
        successModal.appendChild(modalContent);
        document.body.appendChild(successModal);
        
        // 关闭模态框
        document.getElementById('close-modal').addEventListener('click', function() {
            document.body.removeChild(successModal);
        });
        
        // 点击背景关闭
        successModal.addEventListener('click', function(e) {
            if (e.target === successModal) {
                document.body.removeChild(successModal);
            }
        });
    }
    
    // 发送邮件通知（模拟）
    function sendEmailNotification(formData) {
        // 在实际项目中，这里应该是发送到后端API
        // 例如：
        // fetch('/api/send-notification', {
        //     method: 'POST',
        //     body: JSON.stringify({
        //         to: 'course@munanshan.com',
        //         subject: '新课程报名申请',
        //         data: formData
        //     })
        // });
        
        console.log('发送邮件通知:', {
            to: 'course@munanshan.com',
            subject: `新课程报名申请 - ${formData.name}`, 
            data: formData
        });
    }
    
    // 从主JS文件导入的函数
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function isValidPhone(phone) {
        const phoneRegex = /^1[3-9]\d{9}$/;
        return phoneRegex.test(phone);
    }
    
    function formatPhoneNumber(phone) {
        return phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3');
    }
});