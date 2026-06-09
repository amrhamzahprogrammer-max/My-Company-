document.addEventListener("DOMContentLoaded", () => {
    const heroSection = document.querySelector(".hero-section");
    const sphere = document.getElementById("sphere");
    const orbitBlue = document.querySelector(".orbit-blue");
    const orbitRed = document.querySelector(".orbit-red");
    const cyberGrid = document.getElementById("cyberGrid");

    // متغيرات لتخزين زوايا الدوران المستهدفة والحالية (لتحقيق حركة مرنة وانسيابية)
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    // معامل مرونة الحركة (كلما قل الرقم، زادت النعومة والانسيابية الفخمة)
    const easeFactor = 0.08;

    heroSection.addEventListener("mousemove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        
        // حساب موقع الماوس بالنسبة لمركز الشاشة (من -1 إلى 1)
        const mouseX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const mouseY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

        // تحديد زوايا الدوران القصوى بناءً على موقع الماوس
        targetX = mouseX * 25; // أقصى دوران أفقي 25 درجة
        targetY = mouseY * 25; // أقصى دوران عمودي 25 درجة
    });

    // دالة التحديث الحركي المستمر (Animation Loop) لضمان أداء خارق للمتصفح
    function updateAnimation() {
        // تطبيق معادلة الـ Lerp الانسيابية لسد الفجوة بين الحركة الحالية والمستهدفة
        currentX += (targetX - currentX) * easeFactor;
        currentY += (targetY - currentY) * easeFactor;

        // 1. حركة الكرة الخلفية والشعار المركزي (تحرك خفيف مع الماوس)
        sphere.style.transform = `translate3d(${currentX * 0.8}px, ${currentY * 0.8}px, 0)`;

        // 2. المدار الأزرق: يتفاعل بمرونة ويميل بمرور المؤشر
        // الأساس: rotateX(65deg) rotateY(15deg)
        orbitBlue.style.transform = `rotateX(${65 + currentY}deg) rotateY(${15 + currentX}deg) rotateZ(${currentX * 1.5}deg)`;

        // 3. المدار الأحمر: يتحرك بشكل معاكس وعميق ليصنع تباين الـ 3D المذهل مع المدار الأزرق
        // الأساس: rotateX(65deg) rotateY(-15deg)
        orbitRed.style.transform = `rotateX(${65 - currentY}deg) rotateY(${-15 + currentX}deg) rotateZ(${-currentX * 1.5}deg)`;

        // 4. تحريك خفيف لخطوط الشبكة الخلفية لزيادة عمق الـ Parallax
        cyberGrid.style.backgroundPosition = `${currentX * 0.5}px ${currentY * 0.5}px`;

        // استدعاء الدالة في الإطار التالي تلقائياً
        requestAnimationFrame(updateAnimation);
    }

    // تشغيل حلقة التحريك لأول مرة
    updateAnimation();

    // إعادة الشعار والمدارات لنقطة الصفر بشكل تدريجي عند خروج الماوس من الصفحة
    heroSection.addEventListener("mouseleave", () => {
        targetX = 0;
        targetY = 0;
    });
});