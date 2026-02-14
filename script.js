function toggleLetter() {
    const wrapper = document.getElementById('env');
    
    // สำคัญ: ปิดการรับคำสั่งคลิกชั่วคราวขณะ Animation กำลังเล่น (ป้องกันการกดเบิ้ลรัวๆ จนอนิเมชั่นพัง)
    wrapper.style.pointerEvents = 'none';
    setTimeout(() => wrapper.style.pointerEvents = 'auto', 1200);

    if (wrapper.classList.contains('open')) {
        // ถ้าเปิดอยู่ ให้เอาคลาส open ออก และใส่ close เพื่อเล่นอนิเมชั่นพับเก็บ
        wrapper.classList.remove('open');
        wrapper.classList.add('close');
    } else {
        // ถ้าปิดอยู่ ให้เอาคลาส close ออก และใส่ open เพื่อดึงกระดาษออกมา
        wrapper.classList.remove('close');
        wrapper.classList.add('open');
        
        // ปล่อยเอฟเฟกต์ตอนที่กระดาษถูกดึงขึ้นสุดและกำลังจะหย่อนลงมาพอดี (ประมาณ 800ms)
        setTimeout(createParticles, 800);
    }
}

function createParticles() {
    const symbols = ['❤️', '🌸', '✨', '💖', '🌹', '🤍'];
    const wrapper = document.getElementById('env');
    const rect = wrapper.getBoundingClientRect();

    for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        
        let startX, startY;
        const side = Math.floor(Math.random() * 4);

        if (side === 0) { // ขอบบน
            startX = rect.left + Math.random() * rect.width; startY = rect.top;
        } else if (side === 1) { // ขอบขวา
            startX = rect.right; startY = rect.top + Math.random() * rect.height;
        } else if (side === 2) { // ขอบล่าง
            startX = rect.left + Math.random() * rect.width; startY = rect.bottom;
        } else { // ขอบซ้าย
            startX = rect.left; startY = rect.top + Math.random() * rect.height;
        }

        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';
        particle.style.fontSize = (Math.random() * 25 + 15) + 'px';
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 300 + 150; 
        
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        const rot = Math.random() * 360;

        particle.style.setProperty('--x', `${tx}px`);
        particle.style.setProperty('--y', `${ty}px`);
        particle.style.setProperty('--r', `${rot}deg`);

        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 2500);
    }
}